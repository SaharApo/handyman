/**
 * יצירת איורים באמצעות Gemini API.
 *
 * שימוש:
 *   1. צרו קובץ .env.local בשורש הפרויקט עם השורה:  GEMINI_API_KEY=המפתח_שלכם
 *      (הקובץ מוחרג מ-git, והמפתח לא עולה לגיטהאב)
 *   2. npm run images                 # יוצר רק מה שחסר
 *      npm run images -- --only hero  # תמונה אחת לפי מזהה
 *      npm run images -- --force      # יוצר מחדש הכול
 *      npm run images -- --list-models  # מציג אילו מודלי תמונה זמינים למפתח
 *
 * אפשר לשנות מודל עם GEMINI_IMAGE_MODEL ב-.env.local.
 * התוצאות נשמרות ב-public/images/generated כקובצי webp.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { prompts, STYLE } from "./image-prompts";

const root = path.resolve(__dirname, "..");

function loadEnv() {
  const f = path.join(root, ".env.local");
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnv();

const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
const base = "https://generativelanguage.googleapis.com/v1beta";
const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyIdx = args.indexOf("--only");
const only = onlyIdx >= 0 ? args[onlyIdx + 1] : null;

if (!key) {
  console.error("חסר GEMINI_API_KEY. הוסיפו אותו לקובץ .env.local (ראו הערות בראש הקובץ).");
  process.exit(1);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function listModels() {
  const r = await fetch(`${base}/models?pageSize=200`, { headers: { "x-goog-api-key": key! } });
  const j = (await r.json()) as { models?: { name: string; supportedGenerationMethods?: string[] }[]; error?: { message: string } };
  if (!r.ok) throw new Error(j.error?.message ?? String(r.status));
  for (const m of j.models ?? []) if (/image/i.test(m.name)) console.log(m.name);
}

async function generate(prompt: string, aspect: string): Promise<Buffer> {
  const body = (withAspect: boolean) => ({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      ...(withAspect ? { imageConfig: { aspectRatio: aspect } } : {}),
    },
  });
  for (const withAspect of [true, false]) {
    const r = await fetch(`${base}/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key! },
      body: JSON.stringify(body(withAspect)),
    });
    const j = (await r.json()) as {
      candidates?: { content?: { parts?: { inlineData?: { data: string } }[] } }[];
      error?: { message: string };
    };
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error(`מפתח לא תקין או ללא הרשאה: ${j.error?.message}`), { fatal: true });
    if (r.status === 429) throw Object.assign(new Error(`חריגה ממכסה: ${j.error?.message}`), { fatal: true });
    if (!r.ok) {
      if (withAspect && r.status === 400) continue; // ננסה בלי הגדרת יחס
      throw new Error(`${r.status}: ${j.error?.message}`);
    }
    const data = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
    if (!data) throw new Error("התשובה לא כללה תמונה (ייתכן שנחסמה). נסו לשנות את הפרומפט.");
    return Buffer.from(data, "base64");
  }
  throw new Error("נכשל");
}

async function main() {
  if (args.includes("--list-models")) return listModels();
  let done = 0;
  let failed = 0;
  for (const p of prompts) {
    if (only && p.id !== only) continue;
    const out = path.join(root, "public/images/generated", p.group, `${p.id}.webp`);
    if (fs.existsSync(out) && !force) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    process.stdout.write(`${p.group}/${p.id} ... `);
    try {
      const png = await generate(STYLE + p.subject, p.aspect);
      const width = p.aspect === "16:9" ? 1400 : 1100;
      await sharp(png).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
      console.log("ok");
      done++;
    } catch (e) {
      console.log("נכשל:", (e as Error).message);
      failed++;
      if ((e as { fatal?: boolean }).fatal) break;
    }
    await sleep(1500);
  }
  console.log(`נוצרו ${done}, נכשלו ${failed}`);
}
main();
