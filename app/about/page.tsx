import Image from "next/image";
import { UserRound } from "lucide-react";
import { business, hoursSummary } from "@/lib/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, CtaBand, DontDo, Section } from "@/components/ui-blocks";

export const metadata = pageMetadata({
  title: `אודות: ${business.ownerFirstName}, הנדימן ${business.areaPhrase} | ${business.name}`,
  description: `${business.ownerFirstName} מ${business.name}: הנדימן מקומי ${business.areaPhrase}. איך אני עובד, מה אני עושה, מה אני לא עושה ואיך יוצרים קשר.`,
  path: "/about",
});

export default function AboutPage() {
  const story = business.ownerStory;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "בית", path: "/" }, { name: "אודות", path: "/about" }])} />
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "אודות" }]} />
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
            אני {business.ownerFirstName}, הנדימן {business.areaPhrase}
          </h1>
        </div>
      </div>

      <Section>
        <div className="grid max-w-5xl gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            {business.ownerPhoto ? (
              <Image
                src={business.ownerPhoto}
                alt={`${business.ownerFirstName}, הנדימן ${business.areaPhrase}`}
                width={480}
                height={600}
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-glass"
                priority
              />
            ) : (
              <div
                role="img"
                aria-label="מקום שמור לתמונת הבעלים"
                className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-brand/30 bg-white/50 text-ink-soft"
              >
                <UserRound className="size-16" aria-hidden="true" />
                <span className="font-bold">תמונה שלי תופיע כאן</span>
              </div>
            )}
          </div>
          <div className="prose-he text-[1.1rem]">
            {story.length > 0 ? (
              story.map((p, i) => <p key={i}>{p}</p>)
            ) : (
              <p className="rounded-3xl border-2 border-dashed border-brand/30 bg-white/50 p-5 text-ink-soft">
                כאן יופיע הסיפור האישי שלי: מי אני, איך התחלתי לעבוד בתחום ולמה אני אוהב אותו.
              </p>
            )}
            <h2 className="!mt-8 mb-2 text-2xl font-extrabold">איך אני עובד</h2>
            <p>
              מי ששולח הודעה מדבר איתי ישירות. שולחים תמונה בוואטסאפ, אני עונה עם מחיר או טווח, ובמועד שנקבע אני מגיע עם הציוד. אחרי העבודה אני מראה לכם את התוצאה, ומשלמים בסיום.
            </p>
            <p>
              אם אני לא בטוח שהעבודה מתאימה לי, אני אומר את זה ואומר למי כדאי לפנות. אני לא מבצע עבודות חשמל, גז ואינסטלציה מורכבת.
            </p>
            <h2 className="!mt-8 mb-2 text-2xl font-extrabold">פרטים בקצרה</h2>
            <ul className="list-disc space-y-1 ps-6 marker:text-brand">
              <li>שם העסק: {business.name}</li>
              <li>אזור פעילות: {business.serviceAreas.join(", ")}</li>
              <li>שעות פעילות: {hoursSummary()}</li>
              <li>יצירת קשר: וואטסאפ או טלפון</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <DontDo />
      </Section>
      <CtaBand />
    </>
  );
}
