import { business } from "@/lib/business";
import { getService, serviceH1, services } from "@/lib/services";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `שירותי הנדימן ${business.areaPhrase}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug)!;
  return renderOg({ eyebrow: "שירותים", title: serviceH1(s), subtitle: "הצעת מחיר בוואטסאפ לפי תמונה" });
}
