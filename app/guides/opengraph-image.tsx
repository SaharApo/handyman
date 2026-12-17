import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "מדריכים";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: "מדריכים", title: "מדריכים לפני שמזמינים עבודה", subtitle: "מה לבדוק ומה לשלוח בוואטסאפ." });
}
