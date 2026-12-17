export type Faq = { q: string; a: string };

export type CategoryId =
  | "furniture"
  | "plumbing"
  | "doors"
  | "painting"
  | "garden"
  | "tech"
  | "maintenance";

export type Category = {
  id: CategoryId;
  title: string;
  blurb: string;
};

export type Service = {
  slug: string;
  category: CategoryId;
  /** שם השירות כשם עצם, למשל "החלפת אסלה" */
  title: string;
  /** משפט אחד לכרטיס ולתיאור המטא. ייחודי לכל שירות */
  short: string;
  /** הנושא בהודעת הוואטסאפ: "היי, אשמח להצעת מחיר על <waTopic>" */
  waTopic: string;
  intro: string[];
  included: string[];
  /** מה לא נכלל / גבולות העבודה */
  limits?: string[];
  duration: string;
  prepare: string[];
  /** 4–6 שאלות */
  faqs: Faq[];
  related: string[];
};

export type Area = {
  slug: string;
  name: string;
  /** "בנס ציונה" */
  inName: string;
  /** תיאור קצר לכרטיס */
  short: string;
  intro: string[];
  /** צרכים אופייניים באזור, כל פריט משפט שלם */
  localNeeds: string[];
  /** slugs של שירותים רלוונטיים, לפי סדר חשיבות */
  topServices: string[];
  nearby: string[];
  faqs: Faq[];
};
