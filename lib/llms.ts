import { business, contact, hoursSummary, waLink } from "./business";
import { categories, servicesByCategory, serviceUrl, serviceH1 } from "./services";
import { areas } from "./areas";
import { guides, guideUrl } from "./guides";
import { generalFaqs, notOffered } from "./faq";
import { abs } from "./seo";


function header() {
  return [
    `# ${business.name}`,
    "",
    `> ${business.name} הוא שירות הנדימן מקומי של ${business.ownerFirstName} ${business.areaPhrase}. העסק מבצע הרכבת רהיטים, תליות והתקנות, אינסטלציה בסיסית, תיקוני תריסים ודלתות, צביעה, גינה, הגדרות Wi-Fi ובית חכם ותחזוקה לבעלי דירות. העסק לא מבצע עבודות חשמל.`,
    "",
    "## קהל יעד ואזור",
    `- השירות מיועד ללקוחות בישראל בלבד, באזור ${business.city} והסביבה. אין שירות מחוץ לישראל.`,
    `- שפת האתר והשירות: עברית (${business.geo.locale}). אזור זמן: ${business.geo.timezone}. מטבע: שקל חדש.`,
    `- מספר טלפון בפורמט בינלאומי: ${contact.phoneE164}`,
    "",
    "## פרטי העסק",
    `- שם העסק: ${business.name}`,
    `- סוג העסק: הנדימן / שירותי תחזוקת בית`,
    `- אזורי שירות: ${business.serviceAreas.join(", ")}`,
    `- טלפון: ${contact.phoneDisplay}`,
    `- וואטסאפ: ${waLink()}`,
    `- שעות פעילות: ${hoursSummary()}`,
    `- אתר: ${business.siteUrl}`,
    `- איך מקבלים מחיר: שולחים תמונה או סרטון בוואטסאפ ומקבלים הצעת מחיר. אין טפסי יצירת קשר.`,
    `- תשלום: ${business.policies.payment}`,
    "",
  ];
}

export function llmsTxt(): string {
  const lines = header();
  lines.push("## שירותים");
  for (const c of categories) {
    lines.push("", `### ${c.title}`);
    for (const s of servicesByCategory(c.id)) {
      lines.push(`- [${serviceH1(s)}](${abs(serviceUrl(s.slug))}): ${s.short}`);
    }
  }
  lines.push("", "## אזורי שירות");
  for (const a of areas) lines.push(`- [הנדימן ${a.inName}](${abs(`/areas/${a.slug}`)}): ${a.short}`);
  lines.push("", "## מה העסק לא עושה");
  for (const n of notOffered) lines.push(`- ${n}`);
  lines.push("", "## מדריכים");
  for (const g of guides) lines.push(`- [${g.title}](${abs(guideUrl(g.slug))}): ${g.description}`);
  lines.push("", "## עמודים נוספים");
  lines.push(`- [שאלות נפוצות](${abs("/faq")})`, `- [אודות](${abs("/about")})`, `- [תוכן מלא לקריאה על ידי מערכות AI](${abs("/llms-full.txt")})`, "");
  return lines.join("\n");
}

export function llmsFullTxt(): string {
  const lines = header();
  lines.push("## שאלות נפוצות");
  for (const f of generalFaqs) lines.push("", `### ${f.q}`, f.a);
  for (const c of categories) {
    lines.push("", `## ${c.title}`, c.blurb);
    for (const s of servicesByCategory(c.id)) {
      lines.push("", `### ${serviceH1(s)}`, `כתובת: ${abs(serviceUrl(s.slug))}`, ...s.intro);
      lines.push(`משך עבודה: ${s.duration}`, "כולל:", ...s.included.map((i) => `- ${i}`));
      if (s.limits?.length) lines.push("לא כולל:", ...s.limits.map((i) => `- ${i}`));
      lines.push("שאלות נפוצות:", ...s.faqs.map((f) => `- ${f.q} ${f.a}`));
    }
  }
  lines.push("", "## אזורי שירות");
  for (const a of areas) lines.push("", `### הנדימן ${a.inName}`, `כתובת: ${abs(`/areas/${a.slug}`)}`, ...a.intro, ...a.localNeeds.map((n) => `- ${n}`));
  lines.push("", "## מדריכים");
  for (const g of guides) {
    lines.push("", `### ${g.title}`, `כתובת: ${abs(guideUrl(g.slug))}`, g.intro);
    for (const sec of g.sections) lines.push(`#### ${sec.heading}`, ...(sec.paragraphs ?? []), ...(sec.list ?? []).map((i) => `- ${i}`));
    lines.push("מה לשלוח בוואטסאפ:", ...g.send.map((i) => `- ${i}`));
  }
  lines.push("");
  return lines.join("\n");
}
