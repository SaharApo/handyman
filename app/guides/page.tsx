import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { business } from "@/lib/business";
import { guides, guideUrl } from "@/lib/guides";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, CtaBand } from "@/components/ui-blocks";

export const metadata = pageMetadata({
  title: `מדריכים להזמנת עבודות בית | ${business.name}`,
  description: `מדריכים קצרים לפני שמזמינים: החלפת אסלה, תליית טלוויזיה, הרכבת ארון, ברז מטפטף, תריס תקוע ובדיקת דירה שכורה.`,
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "בית", path: "/" }, { name: "מדריכים", path: "/guides" }])} />
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "מדריכים" }]} />
        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">מדריכים לפני שמזמינים עבודה</h1>
        <p className="mt-4 max-w-3xl text-lg text-ink-soft">
          תשובות קצרות לשאלות שאני שומע הכי הרבה: מה לבדוק, מה לקנות ומה לשלוח לי בוואטסאפ כדי לקבל הצעה מדויקת.
        </p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={guideUrl(g.slug)} className="glass lift block h-full rounded-3xl p-6">
                <h2 className="text-xl font-extrabold">{g.title}</h2>
                <p className="mt-2 text-ink-soft">{g.intro}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-bold text-brand">
                  לקריאה <ArrowLeft className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
