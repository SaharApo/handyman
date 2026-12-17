import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "מדיניות פרטיות";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: business.name, title: "מדיניות פרטיות", subtitle: "הנדימן ${business.areaPhrase}" });
}
