import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "שירותי הנדימן";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: "שירותים", title: `שירותי הנדימן ${business.areaPhrase}`, subtitle: "30 סוגי עבודות. הצעת מחיר בוואטסאפ לפי תמונה." });
}
