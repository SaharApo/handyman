import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { areas, getArea } from "@/lib/areas";
import { getService, serviceUrl } from "@/lib/services";
import { areaServiceJsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton, PhoneButton } from "@/components/contact-buttons";
import { Breadcrumbs, CtaBand, FaqList, Section, ServiceCard } from "@/components/ui-blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return pageMetadata({
    title: `הנדימן ${a.inName}: הרכבות, תיקונים והתקנות | ${business.name}`,
    description: (() => {
      const full = `הנדימן ${a.inName}. ${a.short} הצעת מחיר בוואטסאפ לפי תמונה. ללא עבודות חשמל.`;
      return full.length <= 160 ? full : `הנדימן ${a.inName}. ${a.short} הצעת מחיר בוואטסאפ לפי תמונה.`;
    })(),
    path: `/areas/${a.slug}`,
  });
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const top = a.topServices.map((s) => getService(s)).filter((x): x is NonNullable<typeof x> => !!x);
  const nearby = a.nearby.map((n) => getArea(n)).filter((x): x is NonNullable<typeof x> => !!x);
  const message = `היי, אני ${a.inName} ואשמח להצעת מחיר`;

  return (
    <>
      <JsonLd
        data={[
          areaServiceJsonLd(a),
          faqJsonLd(a.faqs),
          breadcrumbJsonLd([
            { name: "בית", path: "/" },
            { name: "אזורי שירות", path: "/areas" },
            { name: a.name, path: `/areas/${a.slug}` },
          ]),
        ]}
      />
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "אזורי שירות", href: "/areas" }, { name: a.name }]} />
          <p className="mt-4 flex items-center gap-2 font-bold text-brand-dark">
            <MapPin className="size-5" aria-hidden="true" /> {a.name}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">הנדימן {a.inName}: הרכבות, תיקונים והתקנות בבית</h1>
          <div className="prose-he mt-5 max-w-3xl text-lg text-ink-soft">
            {a.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton size="lg" message={message} location={`area-${a.slug}-hero`}>
              שלחו הודעה בוואטסאפ
            </WhatsAppButton>
            <PhoneButton size="lg" />
          </div>
        </div>
      </div>

      <Section title={`מה נפוץ ${a.inName}`} intro="העבודות שאני מבצע הכי הרבה באזור הזה:">
        <ul className="grid max-w-4xl gap-3 md:grid-cols-2">
          {a.localNeeds.map((t) => (
            <li key={t} className="glass rounded-2xl p-4 text-[1.05rem]">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand" title={`השירותים הכי רלוונטיים ${a.inName}`}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {top.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <p className="mt-6">
          <Link href="/services" className="font-bold text-brand underline underline-offset-4">
            לכל {`השירותים`}
          </Link>
        </p>
      </Section>

      <Section title={`שאלות נפוצות: הנדימן ${a.inName}`}>
        <div className="max-w-3xl">
          <FaqList faqs={a.faqs} />
        </div>
      </Section>

      <Section tone="sand" title="עובד גם באזורים הסמוכים">
        <ul className="flex flex-wrap gap-3">
          {nearby.map((n) => (
            <li key={n.slug}>
              <Link href={`/areas/${n.slug}`} className="inline-flex min-h-11 items-center glass rounded-full px-5 font-bold hover:bg-brand hover:text-white">
                הנדימן {n.inName}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-soft">
          שירותים אפשר לראות גם לפי נושא: {top.slice(0, 3).map((s, i) => (
            <span key={s.slug}>
              {i > 0 && ", "}
              <Link href={serviceUrl(s.slug)} className="underline underline-offset-4">{s.title}</Link>
            </span>
          ))}.
        </p>
      </Section>

      <CtaBand title={`צריכים הנדימן ${a.inName}?`} message={message} />
    </>
  );
}
