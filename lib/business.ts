/**
 * ============================================================
 *  כל פרטי העסק במקום אחד.
 *  ערכו רק את הקובץ הזה כדי לעדכן את כל האתר
 *  (כותרות, כפתורי וואטסאפ, סכמות SEO, llms.txt ועוד).
 *
 *  כל ערך שמסומן  TODO  הוא placeholder שצריך להחליף לפני העלייה לאוויר.
 *  חשוב: השם, הטלפון והאזור חייבים להיות זהים לחלוטין
 *  לפרופיל העסק שלכם בגוגל (Google Business Profile).
 * ============================================================
 */

export const business = {
  /** TODO: שם העסק, בדיוק כפי שהוא מופיע בפרופיל העסק בגוגל */
  name: "הנדימן בראשון לציון",
  /** שם באנגלית (לשימוש בסכמה וב-llms.txt) */
  nameEn: "Handyman Rishon LeZion",
  ownerFirstName: "סהר",
  /** TODO (אופציונלי): מספר עוסק. ריק = לא יוצג. אם יש, יוצג בכותרת התחתונה */
  taxId: "" as string,
  /** אחראי נגישות: מוצג בהצהרת הנגישות. אפשר להוסיף כאן אימייל */
  accessibilityContact: { name: "סהר", email: "" as string },
  /** תאריך עדכון ההצהרות המשפטיות (הצהרת נגישות ומדיניות פרטיות) */
  legalUpdated: "17.12.2026",
  /** כתובת האתר (ללא / בסוף) */
  siteUrl: "https://thehandymate.net",

  /** TODO: טלפון בפורמט מקומי. משמש להתקשרות ולסכמות */
  phone: "052-830-2276",
  /** TODO: מספר וואטסאפ בפורמט מקומי (יכול להיות זהה לטלפון) */
  whatsapp: "052-830-2276",

  /** העיר הראשית. מופיעה בכל כותרת, בדיוק כך */
  city: "ראשון לציון",
  /** המשפט שנוסף לכל שירות: "<שירות> בראשון לציון והסביבה" */
  areaPhrase: "בראשון לציון והסביבה",
  country: "IL",
  countryName: "ישראל",
  /** קהל היעד: לקוחות בישראל. משמש לתגיות גיאוגרפיות, hreflang וסכמה */
  geo: {
    lat: 31.973,
    lng: 34.7925,
    region: "IL-M",
    regionName: "מחוז המרכז",
    locale: "he-IL",
    timezone: "Asia/Jerusalem",
    currency: "ILS",
  },

  /** TODO: שעות פעילות. day: 0=ראשון ... 6=שבת */
  hours: [
    { days: [0, 1, 2, 3, 4], label: "ראשון עד חמישי", opens: "08:00", closes: "20:00" },
    { days: [5], label: "שישי", opens: "08:00", closes: "14:00" },
  ] as { days: number[]; label: string; opens: string; closes: string }[],
  closedNote: "שבת סגור",

  /** TODO: מדיניות. הטקסטים כאן מוזנים לעמוד השאלות הנפוצות ולכל האתר */
  policies: {
    responseTime: "אני עונה מהר בוואטסאפ",
    quote: "הצעת מחיר בוואטסאפ על סמך תמונה או סרטון קצר, ללא עלות וללא התחייבות",
    payment: "מזומן, ביט או העברה בנקאית, בסיום העבודה",
  },

  /** אזורי שירות. הערים ה"מלאות" מקבלות עמוד נפרד, ראו lib/areas.ts */
  serviceAreas: [
    "ראשון לציון",
    "נס ציונה",
    "רחובות",
    "חולון",
    "בת ים",
    "יבנה",
    "באר יעקב",
  ],

  /** TODO: קישורים (אופציונלי). ריק = לא יוצג */
  links: {
    googleBusinessProfile: "",
    googleReviews: "",
    facebook: "",
    instagram: "",
  },

  /** TODO: תמונת הבעלים. שמרו ב-/public/images ורשמו את הנתיב, למשל "/images/owner.jpg" */
  ownerPhoto: "" as string,

  /** TODO: הסיפור האישי שלכם לעמוד "אודות". פסקאות. ריק = יוצג מקום שמור */
  ownerStory: [] as string[],

  /**
   * ביקורות. הוסיפו רק ביקורות אמיתיות, באישור הלקוח.
   * אין להמציא ביקורות, דירוגים או מספרי לקוחות.
   */
  reviews: [] as { name: string; text: string; area?: string; date?: string }[],

  /**
   * תמונות לפני/אחרי לפי slug של שירות. הוסיפו רק עבודות אמיתיות.
   * דוגמה:
   *   "toilet-replacement": [{ before: "/images/toilet-1-before.jpg", after: "/images/toilet-1-after.jpg", alt: "אסלה ישנה מוחלפת באסלה תלויה בדירה בחולון" }]
   */
  beforeAfter: {} as Record<string, { before: string; after: string; alt: string }[]>,

} as const;

export type Business = typeof business;

/** מספר בפורמט בינלאומי ללא +, כנדרש על ידי wa.me. 050-123-4567 -> 972501234567 */
function toIntlDigits(local: string): string {
  const digits = local.replace(/\D/g, "");
  if (digits.startsWith("972")) return digits;
  return "972" + digits.replace(/^0/, "");
}

export const contact = {
  phoneTel: `tel:+${toIntlDigits(business.phone)}`,
  phoneE164: `+${toIntlDigits(business.phone)}`,
  phoneDisplay: business.phone,
  whatsappDigits: toIntlDigits(business.whatsapp),
};

export const GENERIC_WA_MESSAGE = "היי, אשמח להצעת מחיר";

/** קישור וואטסאפ עם הודעה מוכנה בעברית */
export function waLink(message: string = GENERIC_WA_MESSAGE): string {
  return `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function hoursSummary(): string {
  return (
    business.hours.map((h) => `${h.label} ${h.opens}–${h.closes}`).join(", ") +
    `, ${business.closedNote}`
  );
}
