import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Clock, ClipboardList, Ban } from "lucide-react";
import { business } from "@/lib/business";
import {
  getCategory,
  getService,
  serviceH1,
  serviceMetaDescription,
  serviceUrl,
  serviceWaMessage,
  services,
} from "@/lib/services";
import { areas } from "@/lib/areas";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Illustration } from "@/components/illustration";
import { WhatsAppButton, PhoneButton } from "@/components/contact-buttons";
import { BeforeAfter, Breadcrumbs, CtaBand, FaqList, Section, ServiceCard } from "@/components/ui-blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: `${serviceH1(s)} | ${business.name}`.length <= 68 ? `${serviceH1(s)} | ${business.name}` : serviceH1(s),
    description: serviceMetaDescription(s),
    path: serviceUrl(s.slug),
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const cat = getCategory(s.category);
  const related = s.related.map((r) => getService(r)).filter((x): x is NonNullable<typeof x> => !!x);
  const message = serviceWaMessage(s);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(s),
          faqJsonLd(s.faqs),
          breadcrumbJsonLd([
            { name: "בית", path: "/" },
            { name: "שירותים", path: "/services" },
            { name: s.title, path: serviceUrl(s.slug) },
          ]),
        ]}
      />

      <div className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.5fr_1fr] md:py-14">
          <div>
            <Breadcrumbs
              items={[
                { name: "בית", href: "/" },
                { name: "שירותים", href: "/services" },
                { name: cat.title, href: `/services#${cat.id}` },
                { name: s.title },
              ]}
            />
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{serviceH1(s)}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft md:text-xl">{s.short}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton size="lg" message={message} location={`service-${s.slug}-hero`}>
                הצעת מחיר בוואטסאפ
              </WhatsAppButton>
              <PhoneButton size="lg" />
            </div>
          </div>
          <div className="space-y-4 self-start">
            <Illustration group="services" id={s.slug} label={s.title} priority sizes="(min-width: 768px) 33vw, 100vw" />
          <aside className="glass rounded-3xl p-6">
            <p className="text-sm font-bold text-ink-soft">מחיר</p>
            <p className="text-2xl font-extrabold text-brand-dark">הצעת מחיר בוואטסאפ</p>
            <p className="mt-2 text-sm text-ink-soft">המחיר נקבע אחרי תמונה בוואטסאפ, ללא התחייבות.</p>
            <dl className="mt-5 space-y-3 border-t-2 border-ink/15 pt-4 text-[0.98rem]">
              <div className="flex gap-2">
                <Clock className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <dt className="font-bold">משך עבודה</dt>
                  <dd className="text-ink-soft">{s.duration}</dd>
                </div>
              </div>
            </dl>
          </aside>
          </div>
        </div>
      </div>

      <Section>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            <div className="prose-he max-w-3xl text-[1.1rem]">
              {s.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-extrabold">מה כלול ב{s.title}</h2>
              <ul className="space-y-3">
                {s.included.map((t) => (
                  <li key={t} className="flex gap-3 text-[1.05rem]">
                    <Check className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              {s.limits && s.limits.length > 0 && (
                <div className="mt-6 rounded-3xl border-2 border-dashed border-brand/30 bg-white/50 p-5">
                  <h3 className="mb-2 flex items-center gap-2 font-extrabold">
                    <Ban className="size-5 text-brand" aria-hidden="true" />
                    מה לא נכלל
                  </h3>
                  <ul className="list-disc space-y-1.5 ps-5 text-ink-soft marker:text-brand">
                    {s.limits.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-extrabold">
                <ClipboardList className="size-6 text-brand" aria-hidden="true" />
                מה כדאי להכין לפני ההגעה
              </h2>
              <ul className="list-disc space-y-2 ps-6 text-[1.05rem] marker:text-brand">
                {s.prepare.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-extrabold">תמונות לפני ואחרי</h2>
              <BeforeAfter slug={s.slug} title={s.title} />
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="glass rounded-3xl p-6">
              <h2 className="text-xl font-extrabold">איפה אני עובד</h2>
              <p className="mt-2 text-ink-soft">{s.title} {business.areaPhrase}:</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="inline-flex min-h-10 items-center glass rounded-full px-3 font-semibold hover:bg-brand hover:text-white">
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-paper">
              <h2 className="text-xl font-extrabold">רוצים מחיר?</h2>
              <p className="mt-2 text-paper/85">שלחו תמונה בוואטסאפ ואחזור עם הצעת מחיר.</p>
              <WhatsAppButton message={message} className="mt-4 w-full" location={`service-${s.slug}-side`}>
                שלחו הודעה בוואטסאפ
              </WhatsAppButton>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="sand" title={`שאלות נפוצות על ${s.title}`}>
        <div className="max-w-3xl">
          <FaqList faqs={s.faqs} />
        </div>
      </Section>

      {related.length > 0 && (
        <Section title="שירותים קשורים">
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <ServiceCard key={r.slug} service={r} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        title={`צריכים ${s.title}?`}
        text="שלחו תמונה בוואטסאפ ותקבלו הצעת מחיר. אין התחייבות ואין טפסים."
        message={message}
      />
    </>
  );
}
