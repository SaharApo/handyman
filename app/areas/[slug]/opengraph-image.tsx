import { business } from "@/lib/business";
import { areas, getArea } from "@/lib/areas";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `הנדימן ${business.areaPhrase}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArea(slug)!;
  return renderOg({ eyebrow: "אזורי שירות", title: `הנדימן ${a.inName}`, subtitle: "הרכבות, תיקונים והתקנות בבית. הצעת מחיר בוואטסאפ." });
}
