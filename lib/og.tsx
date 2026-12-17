import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { business } from "./business";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

async function font(weight: 700 | 800) {
  const file = path.join(
    process.cwd(),
    "node_modules/@fontsource/heebo/files",
    `heebo-hebrew-${weight}-normal.woff`,
  );
  return readFile(file);
}

/** satori אינו מטפל ב-RTL, לכן שוברים שורות ידנית והופכים כל שורה לתצוגה ויזואלית */
function visual(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (cur && (cur + " " + w).length > maxChars) { lines.push(cur); cur = w; }
    else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines.map((l) =>
    [...l].reverse().join("").replace(/[A-Za-z0-9]+(?:[-.][A-Za-z0-9]+)*/g, (m) => [...m].reverse().join("")),
  );
}

function Lines({ text, max, size, weight, color, full = true }: { text: string; max: number; size: number; weight: number; color?: string; full?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", width: full ? "100%" : "auto" }}>
      {visual(text, max).map((l, i) => (
        <div key={i} style={{ display: "flex", fontSize: size, fontWeight: weight, lineHeight: 1.15, color }}>{l}</div>
      ))}
    </div>
  );
}

export async function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const [bold, extra] = await Promise.all([font(700), font(800)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fbf6ec",
          padding: 64,
          direction: "ltr",
          fontFamily: "Heebo",
          color: "#1b2430",
          borderBottom: "24px solid #a93f16",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, flexDirection: "row-reverse" }}>
          <div style={{ display: "flex", width: 64, height: 64, borderRadius: 14, background: "#1b2430" }} />
          <Lines text={business.name} max={30} size={40} weight={800} full={false} />
          <div style={{ display: "flex", marginRight: 16 }}><Lines text={eyebrow} max={30} size={30} weight={700} color="#a93f16" full={false} /></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <Lines text={title} max={20} size={84} weight={800} />
          <Lines text={subtitle} max={42} size={38} weight={700} color="#444e5c" />
        </div>
        <Lines text={`הצעת מחיר בוואטסאפ: ${business.phone}`} max={60} size={34} weight={700} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Heebo", data: bold, weight: 700, style: "normal" },
        { name: "Heebo", data: extra, weight: 800, style: "normal" },
      ],
    },
  );
}
