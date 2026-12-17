import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "הצהרת נגישות";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: business.name, title: "הצהרת נגישות", subtitle: "הנדימן ${business.areaPhrase}" });
}
