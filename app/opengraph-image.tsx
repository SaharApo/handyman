import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${business.name}: הנדימן ${business.areaPhrase}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: business.city,
    title: `הנדימן ${business.areaPhrase}`,
    subtitle: "הרכבות, תיקונים והתקנות בבית. ללא עבודות חשמל.",
  });
}
