import { notFound } from "next/navigation";
import Link from "next/link";
import { Camera } from "lucide-react";
import { business } from "@/lib/business";
import { GUIDES_DATE, getGuide, guides, guideUrl } from "@/lib/guides";
import { getService, serviceUrl } from "@/lib/services";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Illustration } from "@/components/illustration";
import { Breadcrumbs, CtaBand, Section } from "@/components/ui-blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({ title: g.title, description: g.description, path: guideUrl(g.slug) });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const related = g.related.map((r) => getService(r)).filter((s) => !!s);
  const message = `היי, אשמח להצעת מחיר על ${g.waTopic}`;
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({ title: g.title, description: g.description, path: guideUrl(g.slug), date: GUIDES_DATE }),
          breadcrumbJsonLd([
            { name: "בית", path: "/" },
            { name: "מדריכים", path: "/guides" },
            { name: g.title, path: guideUrl(g.slug) },
          ]),
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 pb-6 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "מדריכים", href: "/guides" }, { name: g.title }]} />
        <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{g.title}</h1>
        <p className="mt-4 text-lg text-ink-soft md:text-xl">{g.intro}</p>
        <Illustration group="guides" id={g.slug} label={g.title} aspect="16/9" priority className="mt-6" sizes="(min-width: 768px) 768px, 100vw" />
        <p className="mt-3 text-sm text-ink-soft">
          נכתב על ידי {business.ownerFirstName}, {business.name}
        </p>

        {g.sections.map((s) => (
          <section key={s.heading} className="mt-9">
            <h2 className="text-2xl font-extrabold">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-3 text-[1.08rem] leading-relaxed">{p}</p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 ps-6 text-[1.08rem] marker:text-brand">
                {s.list.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <aside className="glass mt-10 rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <Camera className="size-6 text-brand" aria-hidden="true" />
            מה לשלוח בוואטסאפ
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 ps-6 marker:text-brand">
            {g.send.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </aside>
      </article>

      <Section title="עמודי שירות קשורים">
        <ul className="grid gap-3 sm:grid-cols-2">
          {related.map((s) => (
            <li key={s!.slug}>
              <Link href={serviceUrl(s!.slug)} className="glass lift block rounded-2xl px-5 py-4 font-bold">
                {s!.title} {business.areaPhrase}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand message={message} />
    </>
  );
}
