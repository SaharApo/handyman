import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "אזורי שירות";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: "אזורי שירות", title: `הנדימן ${business.areaPhrase}`, subtitle: "ראשון לציון, נס ציונה, רחובות, חולון, בת ים, יבנה ובאר יעקב." });
}
