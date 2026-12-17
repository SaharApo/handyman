import { business } from "@/lib/business";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "אודות";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: "אודות", title: `${business.ownerFirstName}, הנדימן ${business.city}`, subtitle: "איך אני עובד ומה אני לא עושה." });
}
