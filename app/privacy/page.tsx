import { business, contact } from "@/lib/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/ui-blocks";

export const metadata = pageMetadata({
  title: `מדיניות פרטיות | ${business.name}`,
  description: `מדיניות הפרטיות של ${business.name}: איזה מידע נאסף, איך משתמשים בו, מי מקבל אותו ואיך אפשר לבקש לעיין בו או למחוק אותו.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "בית", path: "/" }, { name: "מדיניות פרטיות", path: "/privacy" }])} />
      <article className="mx-auto max-w-3xl px-4 pb-10 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: "בית", href: "/" }, { name: "מדיניות פרטיות" }]} />
        <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">מדיניות פרטיות</h1>
        <p className="mt-4 text-lg text-ink-soft">עודכנה לאחרונה: {business.legalUpdated}</p>

        <div className="prose-he mt-8 space-y-8 text-[1.08rem] leading-relaxed">
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">בקצרה</h2>
            <p>
              באתר אין טפסים ואין הרשמה. אנחנו לא אוספים מידע אישי דרך האתר עצמו. מי שיוצר קשר עושה זאת בוואטסאפ או בטלפון, ואז המידע שהוא שולח מגיע אלינו ישירות.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">איזה מידע מגיע אלינו</h2>
            <ul className="list-disc space-y-1.5 ps-6 marker:text-brand">
              <li>מה שאתם שולחים בהודעה או בשיחה: שם, מספר טלפון, כתובת או אזור, תמונות וסרטונים של העבודה.</li>
              <li>מספר הטלפון שלכם, כפי שהוא מופיע בוואטסאפ או בשיחה.</li>
            </ul>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">למה משתמשים בו</h2>
            <p>
              רק כדי לתת הצעת מחיר, לתאם הגעה, לבצע את העבודה ולשמור על קשר בעניינה. איננו מוכרים את המידע, ואיננו שולחים הודעות פרסומיות בלי הסכמה.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">שירותים של צד שלישי</h2>
            <ul className="list-disc space-y-1.5 ps-6 marker:text-brand">
              <li>
                <b>וואטסאפ:</b> ההודעות עוברות דרך WhatsApp, וחלות עליהן מדיניות הפרטיות והתנאים של השירות.
              </li>
              <li>
                <b>אחסון האתר:</b> האתר מאוחסן אצל ספק אחסון חיצוני. כמו בכל אתר, נרשמים נתונים טכניים בסיסיים של הגלישה, כמו כתובת IP וסוג דפדפן, והם עשויים להיות מעובדים בשרתים מחוץ לישראל.
              </li>
              <li>
                <b>מדידת שימוש (אם הופעלה):</b> אם מופיע באתר באנר הסכמה, ניתן לאשר או לסרב למדידת לחיצות בעזרת Google Analytics. המדידה נטענת רק אחרי אישור, כוללת הסתרת כתובת IP, ומבוטלות בה האפשרויות הפרסומיות. בלי אישור לא נשמר דבר.
              </li>
            </ul>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">כמה זמן שומרים</h2>
            <p>
              פרטי לקוחות נשמרים כל עוד הם נחוצים לביצוע העבודה ולטיפול בפניות בעקבותיה, ובהתאם לחובות לפי דין.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">הזכויות שלכם</h2>
            <p>
              לפי חוק הגנת הפרטיות, אפשר לבקש לעיין במידע שנשמר עליכם, לתקן אותו או למחוק אותו. פנו אלינו בוואטסאפ או בטלפון ונטפל בבקשה.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-extrabold">יצירת קשר</h2>
            <p>
              {business.name}, {business.ownerFirstName}. טלפון ווואטסאפ:{" "}
              <a className="font-bold underline underline-offset-4" href={contact.phoneTel}><bdi dir="ltr">{contact.phoneDisplay}</bdi></a>
              {business.accessibilityContact.email && (
                <>
                  , אימייל: <a className="font-bold underline underline-offset-4" href={`mailto:${business.accessibilityContact.email}`}><bdi dir="ltr">{business.accessibilityContact.email}</bdi></a>
                </>
              )}
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
