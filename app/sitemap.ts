import type { MetadataRoute } from "next";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (p: string) => `${business.siteUrl}${p === "/" ? "" : p}`;
  return [
    { url: u("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: u("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: u("/areas"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...areas.map((a) => ({ url: u(`/areas/${a.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: u("/guides"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: u(`/guides/${g.slug}`), lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: u("/faq"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: u("/accessibility"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: u("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: u("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];
}
