import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronDown, Camera, ImagePlus, Ban, ReceiptText, Truck } from "lucide-react";
import { business } from "@/lib/business";
import type { Faq, Service } from "@/lib/types";
import { serviceUrl, serviceWaMessage } from "@/lib/services";
import { notOffered, notOfferedReason } from "@/lib/faq";
import { CategoryIcon } from "./icons";
import { WhatsAppButton, PhoneButton } from "./contact-buttons";
import { cn } from "@/lib/utils";

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="פירורי לחם" className="text-sm text-ink-soft">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {it.href ? (
              <Link href={it.href} className="underline-offset-4 hover:underline">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-ink">
                {it.name}
              </span>
            )}
            {i < items.length - 1 && <ChevronLeft className="size-3.5" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
  className,
  tone = "plain",
}: {
  id?: string;
  title?: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  tone?: "plain" | "sand";
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-12 md:py-16", tone === "sand" && "bg-white/45", className)}
    >
      <div className="mx-auto max-w-6xl px-4">
        {title && (
          <div className="mb-8 max-w-3xl">
            <h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2>
            {intro && <p className="mt-3 text-lg text-ink-soft">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** שאלות ותשובות: <details> רגיל. התשובות נשארות ב-HTML, ללא JavaScript */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-brand/10 overflow-hidden glass rounded-3xl">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-lg font-bold hover:bg-white/60">
            <h3 className="text-lg font-bold">{f.q}</h3>
            <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="px-5 pb-5 text-[1.05rem] leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="glass lift flex flex-col rounded-3xl p-5">
      <div className="mb-3 flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-ink">
          <CategoryIcon id={service.category} className="size-5" />
        </span>
        <h3 className="text-xl font-extrabold leading-snug">
          <Link href={serviceUrl(service.slug)} className="hover:text-brand">
            {service.title}
          </Link>
        </h3>
      </div>
      <p className="flex-1 text-[0.98rem] text-ink-soft">{service.short}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <WhatsAppButton
          message={serviceWaMessage(service)}
          className="min-h-11 flex-1 px-3 text-[0.95rem]"
          location={`card-${service.slug}`}
        >
          הצעת מחיר
        </WhatsAppButton>
        <Link
          href={serviceUrl(service.slug)}
          className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink px-4 text-[0.95rem] font-bold hover:bg-ink hover:text-paper"
        >
          פרטים
        </Link>
      </div>
    </article>
  );
}

export function CtaBand({
  title = "שולחים תמונה, מקבלים מחיר",
  text = "צלמו את מה שצריך לתקן או להתקין, שלחו בוואטסאפ, ואחזיר לכם הצעת מחיר. ללא טפסים וללא התחייבות.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-[2rem] bg-ink p-8 text-paper md:flex md:items-center md:justify-between md:gap-10 md:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-paper/85">{text}</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-0 md:shrink-0">
            <WhatsAppButton size="lg" message={message} location="cta-band">
              שלחו הודעה בוואטסאפ
            </WhatsAppButton>
            <PhoneButton size="lg" className="border-paper bg-transparent text-paper hover:bg-paper hover:text-ink" />
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { icon: Camera, title: "שולחים תמונה בוואטסאפ", text: "מצלמים את מה שצריך, מוסיפים כתובת או אזור, ושולחים." },
  { icon: ReceiptText, title: "מקבלים מחיר", text: "אני עונה עם מחיר או טווח, וקובעים יחד יום ושעה." },
  { icon: Truck, title: "אני מגיע ומסיים", text: "מגיע עם הציוד, עובד ומסיים, ומשלמים בסוף העבודה." },
];

export function HowItWorks() {
  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="glass lift relative rounded-3xl p-6">
          <span className="absolute -top-4 start-5 flex size-9 items-center justify-center rounded-full bg-sun text-lg font-extrabold text-ink">
            {i + 1}
          </span>
          <s.icon className="mb-3 size-8 text-brand" aria-hidden="true" />
          <h3 className="text-xl font-extrabold">{s.title}</h3>
          <p className="mt-2 text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function DontDo() {
  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <div className="mb-4 flex items-center gap-3">
        <Ban className="size-7 text-brand" aria-hidden="true" />
        <h2 className="text-2xl font-extrabold">מה אני לא עושה</h2>
      </div>
      <p className="mb-4 max-w-3xl text-lg font-semibold">
        אני לא מבצע עבודות חשמל. עבודות חשמל דורשות חשמלאי מורשה.
      </p>
      <ul className="list-disc space-y-2 ps-6 text-ink-soft marker:text-brand">
        {notOffered.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className="mt-5 text-ink-soft">{notOfferedReason}</p>
    </div>
  );
}

export function Reviews() {
  const reviews = business.reviews;
  return (
    <div>
      {reviews.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <li key={i} className="glass rounded-3xl p-6">
              <blockquote className="text-[1.05rem]">“{r.text}”</blockquote>
              <p className="mt-4 text-sm font-bold">
                {r.name}
                {r.area ? `, ${r.area}` : ""}
              </p>
              {r.date && <p className="text-sm text-ink-soft">{r.date}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-3xl border-2 border-dashed border-brand/30 bg-white/60 p-8 text-center">
          <p className="text-lg font-bold">ביקורות של לקוחות יתווספו כאן</p>
          <p className="mx-auto mt-2 max-w-xl text-ink-soft">
            אני מפרסם באתר רק ביקורות אמיתיות מלקוחות שאישרו זאת. עד אז אפשר לשלוח הודעה ולבקש הצעת מחיר ללא התחייבות.
          </p>
          {business.links.googleReviews && (
            <a href={business.links.googleReviews} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-bold text-brand underline underline-offset-4">
              לקריאת הביקורות בגוגל
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function BeforeAfter({ slug, title }: { slug: string; title: string }) {
  const photos = business.beforeAfter[slug] ?? [];
  if (photos.length > 0) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {photos.map((p, i) => (
          <figure key={i} className="grid grid-cols-2 gap-2">
            {[
              { src: p.before, label: "לפני" },
              { src: p.after, label: "אחרי" },
            ].map((im) => (
              <div key={im.label} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={im.src} alt={`${im.label}: ${p.alt}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                <span className="absolute start-2 top-2 rounded bg-ink px-2 py-0.5 text-sm font-bold text-paper">{im.label}</span>
              </div>
            ))}
          </figure>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3">
      {["לפני", "אחרי"].map((l) => (
        <div
          key={l}
          role="img"
          aria-label={`מקום שמור לתמונת ${l} של ${title}`}
          className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand/30 bg-white/50 text-ink-soft"
        >
          <ImagePlus className="size-8" aria-hidden="true" />
          <span className="font-bold">{l}</span>
        </div>
      ))}
      <p className="col-span-2 text-sm text-ink-soft">תמונות אמיתיות מעבודות יתווספו כאן.</p>
    </div>
  );
}

export function AreaChips({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {business.serviceAreas.map((a) => (
        <li key={a} className="glass rounded-full px-4 py-1.5 font-semibold">
          {a}
        </li>
      ))}
    </ul>
  );
}

