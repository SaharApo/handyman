import { business, contact } from "@/lib/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/ui-blocks";
import { PhoneButton, WhatsAppButton } from "@/components/contact-buttons";

export const metadata = pageMetadata({
  title: `הצהרת נגישות | ${business.name}`,
  description: `הצהרת הנגישות של האתר של ${business.name}: מה נעשה כדי שהאתר יהיה נגיש, מגבלות ידועות ואיך פונים לאחראי הנגישות.`,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  const c = business.accessibilityContact;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "בית", path: "/" }, { name: "הצהרת נגישות", path: "/accessibility" }])} />
      <article className="mx-auto max-w-3xl px-4 pb-10 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "הצהרת נגישות" }]} />
        <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">הצהרת נגישות</h1>
        <p className="mt-4 text-lg text-ink-soft">עודכנה לאחרונה: {business.legalUpdated}</p>

        <div className="prose-he mt-8 space-y-8 text-[1.08rem] leading-relaxed">
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">מחויבות לנגישות</h2>
            <p>
              {business.name} רוצה שכל אדם יוכל להשתמש באתר, כולל אנשים עם מוגבלות. אנחנו פועלים כדי שהאתר יתאים לדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), ולתקן הישראלי ת"י 5568 לנגישות תכנים באינטרנט, ברמה AA.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">מה נעשה באתר</h2>
            <ul className="list-disc space-y-1.5 ps-6 marker:text-brand">
              <li>האתר בנוי ב-HTML סמנטי, עם כותרות מסודרות וניווט עקבי.</li>
              <li>קישור "דלג לתוכן הראשי" בתחילת כל עמוד, לשימוש במקלדת ובקורא מסך.</li>
              <li>אפשר לגלוש בעזרת מקלדת בלבד, עם סימון ברור של האלמנט הפעיל.</li>
              <li>ניגודיות צבעים גבוהה בין טקסט לרקע, וגודל טקסט שאפשר להגדיל בדפדפן.</li>
              <li>לכפתורים ולקישורים החשובים יש שטח לחיצה גדול, בעיקר במובייל.</li>
              <li>לתמונות משמעותיות יש טקסט חלופי, ותמונות דקורטיביות מוסתרות מקוראי מסך.</li>
              <li>האנימציות באתר מוגבלות, וכבויות למי שהגדיר במכשיר "הפחת תנועה".</li>
              <li>שאלות ותשובות נפתחות בלי JavaScript, והתוכן נשאר זמין גם בלעדיו.</li>
              <li>אין באתר טפסים. אפשר ליצור קשר בוואטסאפ או בטלפון.</li>
            </ul>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">מגבלות ידועות</h2>
            <p>
              האתר טרם עבר ביקורת נגישות מקצועית מלאה, ולכן ייתכנו חלקים שאינם נגישים במלואם. איור הדירה בדף הבית נתמך בעכבר, במגע ובמקלדת, אך לא נבדק עם כל קורא מסך. כל העבודות מופיעות גם בעמוד השירותים. אם נתקלתם בקושי, נשמח שתיידעו אותנו ונטפל בו.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">פנייה לאחראי הנגישות</h2>
            <p>
              נתקלתם בבעיה, או צריכים את המידע בדרך אחרת? פנו אל {c.name}, אחראי הנגישות:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 ps-6 marker:text-brand">
              <li>
                טלפון ווואטסאפ: <a className="font-bold underline underline-offset-4" href={contact.phoneTel}><bdi dir="ltr">{contact.phoneDisplay}</bdi></a>
              </li>
              {c.email && (
                <li>
                  אימייל: <a className="font-bold underline underline-offset-4" href={`mailto:${c.email}`}><bdi dir="ltr">{c.email}</bdi></a>
                </li>
              )}
              <li>שעות פעילות: ראו בעמוד הבית</li>
            </ul>
            <p className="mt-3">כדאי לציין את כתובת העמוד, את הבעיה ואת הדפדפן או המכשיר. אנחנו שואפים לענות בהקדם.</p>
          </section>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton message="היי, אני פונה בעניין נגישות באתר" location="accessibility">פנו בוואטסאפ</WhatsAppButton>
          <PhoneButton />
        </div>
      </article>
    </>
  );
}
