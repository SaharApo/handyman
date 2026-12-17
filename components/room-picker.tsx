"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { WhatsAppButton } from "./contact-buttons";
import { Mascot } from "./mascot";

export type RoomData = {
  key: string;
  name: string;
  note: string;
  jobs: { title: string; href: string }[];
  message: string;
};

const stroke = "#17142b";

/**
 * חתך של דירה: לוחצים על חדר ורואים את העבודות שלו.
 * כל הפאנלים נמצאים ב-HTML (המוסתרים עם hidden), כך שהקישורים לעמודי השירות נראים גם לגוגל ובלי JavaScript.
 */
export function RoomPicker({ rooms }: { rooms: RoomData[] }) {
  const [active, setActive] = useState(rooms[0].key);
  const pick = (k: string) => () => setActive(k);
  const key = (k: string) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(k);
    }
  };
  const room = (k: string, label: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": label,
    "aria-pressed": active === k,
    onClick: pick(k),
    onKeyDown: key(k),
    className: `cursor-pointer outline-none [&:focus-visible_.bg]:stroke-[5] ${active === k ? "on" : ""}`,
  });
  const fill = (k: string, base: string) => (active === k ? "#d9ccff" : base);

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1.35fr_1fr]">
      <div className="relative">
        <svg
          viewBox="0 0 400 330"
          className="h-auto w-full drop-shadow-[0_22px_24px_rgba(80,60,160,0.22)]"
          role="group"
          aria-label="חתך של דירה. לחצו על חדר כדי לראות את העבודות שלו"
        >
          <rect x="0" y="292" width="400" height="38" rx="10" fill="#bfeedd" />
          <path d="M50 96L200 24l150 72z" fill="#ffd9c7" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <rect x="276" y="30" width="22" height="40" fill="#ffc4ab" stroke={stroke} strokeWidth="4" />
          <rect x="50" y="96" width="300" height="196" fill="#fffdf8" stroke={stroke} strokeWidth="4" />
          <path d="M50 194h300M200 96v196" stroke={stroke} strokeWidth="4" />

          <g {...room("wifi", "בית חכם ו-Wi-Fi")}>
            <rect className="bg" x="168" y="40" width="64" height="46" rx="12" fill={fill("wifi", "#6a52e3")} stroke="transparent" />
            <g stroke={active === "wifi" ? "#6a52e3" : "#fff"} strokeWidth="4" fill="none" strokeLinecap="round">
              <path d="M180 64a28 28 0 0 1 40 0" />
              <path d="M188 71a17 17 0 0 1 24 0" />
            </g>
            <circle cx="200" cy="78" r="3.5" fill={active === "wifi" ? "#6a52e3" : "#fff"} />
          </g>

          <g {...room("bed", "חדר שינה")}>
            <rect className="bg" x="52" y="98" width="146" height="94" fill={fill("bed", "#ebe6ff")} stroke="transparent" />
            <rect x="70" y="150" width="86" height="26" rx="6" fill="#8fb6ff" stroke={stroke} strokeWidth="3" />
            <rect x="62" y="136" width="18" height="40" rx="5" fill="#fff" stroke={stroke} strokeWidth="3" />
            <rect x="120" y="112" width="34" height="26" rx="3" fill="#ffd9c7" stroke={stroke} strokeWidth="3" />
          </g>

          <g {...room("bath", "חדר רחצה")}>
            <rect className="bg" x="202" y="98" width="146" height="94" fill={fill("bath", "#dff6ee")} stroke="transparent" />
            <rect x="226" y="154" width="22" height="26" rx="6" fill="#fff" stroke={stroke} strokeWidth="3" />
            <rect x="224" y="144" width="26" height="12" rx="4" fill="#fff" stroke={stroke} strokeWidth="3" />
            <rect x="274" y="162" width="62" height="20" rx="10" fill="#fff" stroke={stroke} strokeWidth="3" />
            <circle cx="316" cy="120" r="7" fill="none" stroke={stroke} strokeWidth="3" />
          </g>

          <g {...room("living", "סלון")}>
            <rect className="bg" x="52" y="196" width="146" height="94" fill={fill("living", "#ffe9dd")} stroke="transparent" />
            <rect x="66" y="222" width="52" height="30" rx="6" fill="#ff9aa8" stroke={stroke} strokeWidth="3" />
            <rect x="64" y="246" width="56" height="26" rx="8" fill="#ff7a8c" stroke={stroke} strokeWidth="3" />
            <rect x="132" y="214" width="48" height="30" rx="3" fill={stroke} />
            <rect x="144" y="246" width="26" height="4" fill={stroke} />
          </g>

          <g {...room("kitchen", "מטבח")}>
            <rect className="bg" x="202" y="196" width="146" height="94" fill={fill("kitchen", "#e4efff")} stroke="transparent" />
            <rect x="214" y="238" width="122" height="40" rx="4" fill="#fff" stroke={stroke} strokeWidth="3" />
            <rect x="214" y="206" width="122" height="14" rx="3" fill="#bfeedd" stroke={stroke} strokeWidth="3" />
            <path d="M260 238v-10h16v10" fill="none" stroke={stroke} strokeWidth="4" />
            <circle cx="276" cy="246" r="3" fill="#4b6bff">
              <animate attributeName="cy" values="240;262" dur="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0" dur="1.2s" repeatCount="indefinite" />
            </circle>
          </g>

          <g {...room("door", "דלתות ותריסים")}>
            <rect className="bg" x="10" y="222" width="40" height="70" rx="6" fill={fill("door", "#ffdbe6")} stroke="transparent" />
            <rect x="16" y="228" width="30" height="62" rx="4" fill="#ff7a59" stroke={stroke} strokeWidth="3" />
            <circle cx="40" cy="262" r="3" fill="#ffd95a" />
          </g>

          <g {...room("garden", "גינה ומרפסת")}>
            <rect className="bg" x="352" y="224" width="46" height="68" rx="6" fill={fill("garden", "transparent")} stroke="transparent" />
            <circle cx="374" cy="262" r="20" fill="#5cc27a" stroke={stroke} strokeWidth="3" />
            <rect x="371" y="276" width="6" height="16" fill="#8a5a3b" />
          </g>

          {/* נקודות רמז */}
          {[
            ["bed", 180, 116],
            ["bath", 332, 114],
            ["living", 180, 274],
            ["kitchen", 332, 216],
            ["door", 31, 214],
            ["garden", 374, 232],
            ["wifi", 226, 48],
          ].map(([k, x, y]) => (
            <g key={k as string} pointerEvents="none">
              {active !== k && (
                <circle
                  cx={x as number}
                  cy={y as number}
                  r="6"
                  fill="#ff7a59"
                  className="motion-safe:animate-ping [transform-box:fill-box] [transform-origin:center]"
                />
              )}
              <circle cx={x as number} cy={y as number} r="6" fill={active === k ? "#17142b" : "#ff7a59"} stroke="#fff" strokeWidth="2" />
            </g>
          ))}
        </svg>
        <p className="mt-2 text-center text-sm text-ink-soft">לחצו על נקודה כדי לבחור חדר</p>
      </div>

      <div className="glass relative rounded-[2rem] p-6 md:sticky md:top-24">
        <Mascot className="wave absolute -top-14 end-5 h-20 w-16" />
        {rooms.map((r) => (
          <div key={r.key} hidden={r.key !== active} aria-live="polite">
            <h3 className="text-2xl font-extrabold">{r.name}</h3>
            <p className="mt-1 text-ink-soft">{r.note}</p>
            <ul className="mt-4 grid gap-2">
              {r.jobs.map((j) => (
                <li key={j.href}>
                  <Link
                    href={j.href}
                    className="flex min-h-12 items-center justify-between gap-2 rounded-2xl bg-white/70 px-4 font-semibold transition hover:bg-brand hover:text-white"
                  >
                    {j.title}
                    <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <WhatsAppButton message={r.message} className="mt-4 w-full" location={`room-${r.key}`}>
              שלחו תמונה בוואטסאפ
            </WhatsAppButton>
          </div>
        ))}
      </div>
    </div>
  );
}
