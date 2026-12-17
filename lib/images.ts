import fs from "node:fs";
import path from "node:path";

export type ImageGroup = "home" | "categories" | "services" | "guides";

/**
 * איורים שנוצרו בסקריפט scripts/generate-images.ts.
 * מחזיר נתיב רק אם הקובץ קיים, כך שהאתר נראה תקין גם לפני יצירת התמונות.
 */
export function generatedImage(group: ImageGroup, id: string): string | null {
  const rel = `/images/generated/${group}/${id}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", rel)) ? rel : null;
}
