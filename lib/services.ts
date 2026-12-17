import type { Category, Service } from "./types";
import { business } from "./business";
import { furniture } from "./data/furniture";
import { plumbing } from "./data/plumbing";
import { doors } from "./data/doors";
import { painting, garden } from "./data/painting-garden";
import { tech, maintenance } from "./data/tech-maintenance";

export const categories: Category[] = [
  { id: "furniture", title: "ריהוט והתקנות", blurb: "הרכבות, תליות והתקנות בבית: מרהיטי IKEA ועד טלוויזיה על הקיר." },
  { id: "plumbing", title: "אינסטלציה בסיסית", blurb: "החלפת אסלה, ברז וסיפון, פתיחת סתימות פשוטות והחלפת סיליקון." },
  { id: "doors", title: "דלתות, תריסים ותיקונים", blurb: "תריסים, ידיות, צילינדרים, צירי מטבח ותיקונים קטנים." },
  { id: "painting", title: "צבע", blurb: "צביעת חדרים וקירות, ותיקוני צבע בין דיירים." },
  { id: "garden", title: "גינה וחוץ", blurb: "תחזוקת גינה, מערכות השקיה וניקוי בריכה." },
  { id: "tech", title: "טכנולוגיה ובית חכם", blurb: "ראוטר, מצלמות אלחוטיות, בית חכם, טלוויזיה ועזרה בטלפון ובמחשב." },
  { id: "maintenance", title: "חבילות תחזוקה", blurb: "תחזוקה שוטפת לבעלי דירות להשכרה והכנת דירה לפני כניסה ואחרי יציאה." },
];

export const services: Service[] = [
  ...furniture,
  ...plumbing,
  ...doors,
  ...painting,
  ...garden,
  ...tech,
  ...maintenance,
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesByCategory = (id: string) => services.filter((s) => s.category === id);
export const getCategory = (id: string) => categories.find((c) => c.id === id)!;


export const serviceUrl = (slug: string) => `/services/${slug}`;
export const serviceH1 = (s: Service) => `${s.title} ${business.areaPhrase}`;
export const serviceWaMessage = (s: Service) => `היי, אשמח להצעת מחיר על ${s.waTopic}`;

/** תיאור מטא ייחודי לשירות, עד ~155 תווים */
export function serviceMetaDescription(s: Service): string {
  const full = `${s.title} ${business.areaPhrase}. ${s.short} הצעת מחיר בוואטסאפ לפי תמונה.`;
  if (full.length <= 160) return full;
  const mid = `${s.title} ${business.areaPhrase}. ${s.short} הצעת מחיר בוואטסאפ.`;
  return mid.length <= 160 ? mid : `${s.title} ${business.areaPhrase}. ${s.short}`;
}
