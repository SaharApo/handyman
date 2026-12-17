import Link from "next/link";
import { ArrowDown, ArrowLeft, Check } from "lucide-react";
import { business } from "@/lib/business";
import { categories, services, servicesByCategory, serviceUrl } from "@/lib/services";
import { areas } from "@/lib/areas";
import { homeFaqs } from "@/lib/faq";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Mascot } from "@/components/mascot";
import { OpenNow } from "@/components/open-now";
import { Illustration } from "@/components/illustration";
import { RoomPicker } from "@/components/room-picker";
import { rooms } from "@/lib/rooms";
import { CategoryIcon } from "@/components/icons";
import { WhatsAppButton, PhoneButton } from "@/components/contact-buttons";
import { CtaBand, DontDo, FaqList, HowItWorks, Reviews, Section } from "@/components/ui-blocks";

export const metadata = pageMetadata({
  title: `${business.name} | הנדימן ${business.areaPhrase}`,
  description: `הנדימן ${business.areaPhrase}: הרכבת רהיטים, תליית טלוויזיה, אסלה וברזים, תריסים, צבע, גינה והגדרות Wi-Fi. הצעת מחיר בוואטסאפ לפי תמונה. ללא עבודות חשמל.`,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: business.name,
            url: business.siteUrl,
            inLanguage: "he",
            publisher: { "@id": `${business.siteUrl}/#business` },
          },
          faqJsonLd(homeFaqs),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-8 text-center md:pt-14">
          <Mascot className="wave absolute -top-1 start-2 hidden w-20 md:start-[6%] md:top-6 md:block md:w-32" />
          <OpenNow className="mb-5" />
          <h1 className="text-[clamp(2.6rem,12vw,6rem)] font-extrabold leading-[1.1]">
            <span className="word"><span>הבית</span></span>{" "}
            <span className="word"><span>שלכם,</span></span>{" "}
            <span className="word"><span className="pill">מסודר</span></span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft md:text-xl">
            אני {business.ownerFirstName}, הנדימן {business.areaPhrase}. הרכבות, תליות, אסלות וברזים, תריסים, צבע, גינה ו-Wi-Fi.
            שולחים תמונה בוואטסאפ ומקבלים הצעת מחיר.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton size="lg" location="hero">שלחו הודעה בוואטסאפ</WhatsAppButton>
            <PhoneButton size="lg" showNumber />
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="איך זה עובד">
            <div className="glass bob-a rounded-3xl p-4 text-start text-[0.95rem]">
              <b className="mb-1 block text-xs font-medium text-ink-soft">1. שולחים</b>
              <span className="inline-block rounded-2xl bg-paper-2 px-3 py-2">הברז במטבח מטפטף</span>
            </div>
            <div className="glass bob-b rounded-3xl p-4 text-start text-[0.95rem]">
              <b className="mb-1 block text-xs font-medium text-ink-soft">2. מקבלים הצעה</b>
              <span className="inline-block rounded-2xl bg-brand px-3 py-2 text-white">ראיתי. אפשר מחר?</span>
            </div>
            <div className="glass bob-c flex items-center gap-3 rounded-3xl p-4 text-start text-[0.95rem]">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2fb67a] text-white" aria-hidden="true"><Check className="size-5" /></span>
              <span><b className="block text-xs font-medium text-ink-soft">3. אני מגיע</b>משלמים בסוף העבודה</span>
            </div>
          </div>
          <a href="#services" aria-label="לשירותים" className="bob-a glass mx-auto mt-8 hidden size-14 items-center justify-center rounded-full text-brand md:flex"><ArrowDown className="size-6" aria-hidden="true" /></a>
        </div>
        <ul className="mx-auto flex max-w-6xl snap-x gap-3 overflow-x-auto px-4 pb-4 text-[0.95rem] font-bold md:justify-center" aria-label="בקצרה">
          <li className="glass shrink-0 snap-start rounded-3xl bg-mint/60 px-5 py-3">{business.serviceAreas.length} ערים בראשון לציון והסביבה</li>
          <li className="glass shrink-0 snap-start rounded-3xl px-5 py-3">{services.length} סוגי עבודות</li>
          <li className="glass shrink-0 snap-start rounded-3xl px-5 py-3">בלי טפסים, הכל בוואטסאפ</li>
          <li className="glass shrink-0 snap-start rounded-3xl px-5 py-3">ללא עבודות חשמל</li>
        </ul>
      </section>

      {/* בחירת חדר */}
      <Section
        title="איזה חדר צריך יד?"
        intro="לוחצים על חדר בדירה ורואים אילו עבודות אני עושה בו. כל עבודה מובילה לעמוד עם מה כלול ומה כדאי להכין."
      >
        <RoomPicker rooms={rooms} />
      </Section>

      {/* Quotable facts for search engines and AI assistants */}
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
        <div className="prose-he max-w-3xl text-lg">
          <h2 className="mb-3 text-2xl font-extrabold">מי אני ומה אני עושה</h2>
          <p>
            {business.name} הוא שירות הנדימן של {business.ownerFirstName} {business.areaPhrase}. אני עובד בבתים ובדירות ב{business.serviceAreas.join(", ")}, במרכז ישראל. השירות מיועד ללקוחות בישראל.
          </p>
          <p>
            השירותים כוללים הרכבת רהיטים (כולל IKEA), תליית טלוויזיה ומדפים, החלפת אסלה, ברז וסיפון, החלפת סיליקון, תיקון תריסים, החלפת צילינדר, צביעת קירות, תחזוקת גינה והגדרות ראוטר ובית חכם. המחיר נקבע אחרי תמונה בוואטסאפ.
          </p>
          <p>
            אני לא מבצע עבודות חשמל, גז או אינסטלציה מורכבת. לשם כך צריך בעלי מקצוע מורשים. ליצירת קשר: וואטסאפ או טלפון, בלי טפסים.
          </p>
        </div>
        <Illustration group="home" id="hero" label="הנדימן בדירה עם ארגז כלים" />
        </div>
      </Section>

      {/* Categories */}
      <Section
        id="services"
        tone="sand"
        title="השירותים שלי"
        intro="שבע קבוצות של עבודות בית. בחרו שירות כדי לראות מה כלול, כמה זמן זה לוקח ומה כדאי להכין."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <article key={c.id} className="glass lift flex flex-col rounded-3xl p-6">
              <Illustration group="categories" id={c.id} label={c.title} bare className="mb-4 overflow-hidden rounded-2xl" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
              <div className="mb-3 flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-mint text-ink">
                  <CategoryIcon id={c.id} className="size-6" />
                </span>
                <h3 className="text-xl font-extrabold">
                  <Link href={`/services#${c.id}`} className="hover:text-brand">{c.title}</Link>
                </h3>
              </div>
              <p className="mb-3 text-[0.98rem] text-ink-soft">{c.blurb}</p>
              <ul className="mt-auto space-y-0.5">
                {servicesByCategory(c.id).map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceUrl(s.slug)} className="flex min-h-11 items-center justify-between gap-2 border-t border-line py-1.5 font-semibold hover:text-brand">
                      <span>{s.title}</span>
                      <ArrowLeft className="size-4 shrink-0 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="איך זה עובד" intro="שלושה צעדים, בלי טפסים ובלי להמתין לשיחה חוזרת.">
        <HowItWorks />
        <div className="mt-8">
          <WhatsAppButton size="lg" location="how-it-works">
            שלחו תמונה בוואטסאפ
          </WhatsAppButton>
        </div>
      </Section>

      <Section
        tone="sand"
        title={`אזורי שירות: ${business.city} והסביבה`}
        intro="אני מגיע לערים האלה. בכל עמוד אזור מפורטות העבודות הנפוצות שם."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="block h-full glass lift rounded-3xl p-5">
                <span className="text-xl font-extrabold">{a.name}</span>
                <span className="mt-1 block text-[0.95rem] text-ink-soft">{a.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <DontDo />
      </Section>

      <Section tone="sand" title="ביקורות לקוחות">
        <Reviews />
      </Section>

      <Section title="שאלות נפוצות" intro="התשובות הקצרות לשאלות שהכי נשאלות לפני הזמנה.">
        <div className="max-w-3xl">
          <FaqList faqs={homeFaqs} />
          <p className="mt-5">
            <Link href="/faq" className="font-bold text-brand underline underline-offset-4">לכל השאלות הנפוצות</Link>
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
