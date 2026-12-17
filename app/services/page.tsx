import { business } from "@/lib/business";
import { categories, servicesByCategory, serviceUrl, services } from "@/lib/services";
import { abs, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, CtaBand, ServiceCard, Section, DontDo } from "@/components/ui-blocks";
import { CategoryIcon } from "@/components/icons";

export const metadata = pageMetadata({
  title: `שירותי הנדימן ${business.areaPhrase} | ${business.name}`,
  description: `כל שירותי ההנדימן ${business.areaPhrase}: ${services.length} שירותים בשבע קבוצות. לכל שירות: מה כלול וכמה זמן זה לוקח. ללא עבודות חשמל.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "בית", path: "/" },
            { name: "שירותים", path: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `שירותי ${business.name}`,
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.title,
              url: abs(serviceUrl(s.slug)),
            })),
          },
        ]}
      />
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "שירותים" }]} />
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">שירותי הנדימן {business.areaPhrase}</h1>
          <p className="mt-4 max-w-3xl text-lg text-ink-soft">
            {services.length} שירותים בשבע קבוצות: ריהוט והתקנות, אינסטלציה בסיסית, דלתות ותריסים, צבע, גינה, טכנולוגיה ותחזוקה שוטפת. לכל שירות יש עמוד עם מה כלול, משך עבודה ושאלות נפוצות. עבודות חשמל אינן נכללות.
          </p>
          <nav aria-label="קבוצות שירותים" className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="glass rounded-full px-4 py-2 font-semibold hover:bg-brand hover:text-white">
                {c.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {categories.map((c, i) => (
        <Section key={c.id} id={c.id} tone={i % 2 ? "sand" : "plain"}>
          <div className="mb-6 flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-mint text-ink">
              <CategoryIcon id={c.id} className="size-6" />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold md:text-3xl">{c.title}</h2>
              <p className="text-ink-soft">{c.blurb}</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesByCategory(c.id).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Section>
      ))}

      <Section>
        <DontDo />
      </Section>
      <CtaBand />
    </>
  );
}
