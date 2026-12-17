import Link from "next/link";
import { business } from "@/lib/business";
import { areas } from "@/lib/areas";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, CtaBand, Section } from "@/components/ui-blocks";

export const metadata = pageMetadata({
  title: `אזורי שירות: ${business.serviceAreas.slice(0, 3).join(", ")} ועוד`,
  description: `הנדימן ${business.areaPhrase}: ${business.serviceAreas.join(", ")}. בחרו עיר כדי לראות את העבודות הנפוצות באזור ואת השירותים הרלוונטיים.`,
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "בית", path: "/" }, { name: "אזורי שירות", path: "/areas" }])} />
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "אזורי שירות" }]} />
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">אזורי שירות: {business.city} והסביבה</h1>
          <p className="mt-4 max-w-3xl text-lg text-ink-soft">
            {business.name} עובד ב{business.serviceAreas.join(", ")}. אם אתם ביישוב קרוב שלא ברשימה, שלחו הודעה בוואטסאפ ואבדוק אם אפשר להגיע.
          </p>
        </div>
      </div>
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="block h-full glass lift rounded-3xl p-6">
                <h2 className="text-2xl font-extrabold">הנדימן {a.inName}</h2>
                <p className="mt-2 text-ink-soft">{a.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
