import { getGuide, guides } from "@/lib/guides";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "מדריך";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug)!;
  return renderOg({ eyebrow: "מדריך", title: g.title, subtitle: "מה לבדוק ומה לשלוח בוואטסאפ" });
}
