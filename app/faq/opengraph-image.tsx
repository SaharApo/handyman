import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "שאלות נפוצות";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: "שאלות נפוצות", title: "שאלות ותשובות על שירות ההנדימן", subtitle: "הצעות מחיר, תשלום וזמני תגובה." });
}
