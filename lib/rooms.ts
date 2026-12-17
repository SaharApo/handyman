import { getService, serviceUrl } from "./services";

type RoomDef = { key: string; name: string; note: string; slugs: string[]; topic: string };

/** שיוך שירותים לחדרים בדירה. כל slug חייב להתקיים ב-lib/data */
const defs: RoomDef[] = [
  { key: "living", name: "סלון", note: "תליות, הרכבות ווילונות.", topic: "עבודה בסלון", slugs: ["tv-wall-mounting", "furniture-assembly", "shelves-installation", "curtains-and-rods", "tv-streaming-setup"] },
  { key: "kitchen", name: "מטבח", note: "ברז מטפטף, סיפון או ארון שלא נסגר.", topic: "עבודה במטבח", slugs: ["faucet-replacement", "siphon-replacement", "cabinet-hinge-adjustment", "silicone-resealing", "drain-unclogging"] },
  { key: "bath", name: "חדר רחצה", note: "נזילות קטנות ותחזוקה בסיסית, בלי עבודות אינסטלציה מורכבות.", topic: "עבודה בחדר הרחצה", slugs: ["toilet-replacement", "faucet-replacement", "silicone-resealing", "drain-unclogging"] },
  { key: "bed", name: "חדר שינה", note: "ארונות, תמונות ובטיחות לילדים.", topic: "עבודה בחדר השינה", slugs: ["furniture-assembly", "hanging-pictures-mirrors", "mosquito-nets", "child-safety-installation", "curtains-and-rods"] },
  { key: "door", name: "כניסה ודלתות", note: "דלת שנתקעת, תריס שלא עולה, מנעול שמתקלקל.", topic: "עבודה בדלתות ובתריסים", slugs: ["shutter-repair", "door-handles-hinges", "lock-cylinder-replacement", "small-repairs"] },
  { key: "garden", name: "גינה ומרפסת", note: "ביקור קבוע או חד-פעמי.", topic: "עבודה בגינה", slugs: ["garden-maintenance", "irrigation-system", "pool-cleaning", "wall-and-room-painting"] },
  { key: "wifi", name: "בית חכם ו-Wi-Fi", note: "חיבור, הגדרה והסבר בסבלנות.", topic: "הגדרות Wi-Fi ובית חכם", slugs: ["wifi-router-setup", "wireless-security-cameras", "smart-home-setup", "computer-phone-help-seniors"] },
];

export const rooms = defs.map((d) => ({
  key: d.key,
  name: d.name,
  note: d.note,
  message: `היי, אשמח להצעת מחיר על ${d.topic}`,
  jobs: d.slugs.map((slug) => {
    const s = getService(slug);
    if (!s) throw new Error(`rooms.ts: unknown service slug "${slug}"`);
    return { title: s.title, href: serviceUrl(slug) };
  }),
}));
