import { business } from "@/lib/business";
import { generalFaqs } from "@/lib/faq";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, CtaBand, DontDo, FaqList, Section } from "@/components/ui-blocks";

export const metadata = pageMetadata({
  title: `שאלות נפוצות: הצעות מחיר, תשלום וזמני תגובה | ${business.name}`,
  description: `תשובות קצרות על הצעות מחיר של הנדימן ${business.areaPhrase}, אמצעי תשלום, זמן תגובה ומה אני לא עושה (עבודות חשמל, גז ואינסטלציה מורכבת).`,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(generalFaqs),
          breadcrumbJsonLd([{ name: "בית", path: "/" }, { name: "שאלות נפוצות", path: "/faq" }]),
        ]}
      />
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "שאלות נפוצות" }]} />
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">שאלות נפוצות</h1>
          <p className="mt-4 max-w-3xl text-lg text-ink-soft">
            הצעות מחיר, תשלום, זמן תגובה ומה אני לא עושה. לא מצאתם תשובה? שלחו הודעה בוואטסאפ.
          </p>
        </div>
      </div>
      <Section>
        <div className="max-w-3xl">
          <FaqList faqs={generalFaqs} />
        </div>
      </Section>
      <Section tone="sand">
        <DontDo />
      </Section>
      <CtaBand />
    </>
  );
}
