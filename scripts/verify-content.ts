import { services, categories, serviceH1, serviceMetaDescription } from "../lib/services";
import { areas } from "../lib/areas";
import { business } from "../lib/business";

let errors = 0;
const fail = (m: string) => { errors++; console.error("✗", m); };

const slugs = new Set(services.map((s) => s.slug));
if (slugs.size !== services.length) fail("duplicate service slugs");
const titles = new Set<string>(), descs = new Set<string>();
for (const s of services) {
  if (!categories.find((c) => c.id === s.category)) fail(`${s.slug}: bad category`);
  if (s.faqs.length < 4 || s.faqs.length > 6) fail(`${s.slug}: ${s.faqs.length} faqs`);
  for (const r of s.related) if (!slugs.has(r)) fail(`${s.slug}: bad related ${r}`);
  if (s.related.length < 2) fail(`${s.slug}: <2 related`);
  if (!s.included.length || !s.prepare.length || !s.duration) fail(`${s.slug}: missing sections`);
  const d = serviceMetaDescription(s);
  if (d.length > 175) fail(`${s.slug}: meta description ${d.length} chars`);
  if (descs.has(d)) fail(`${s.slug}: duplicate description`);
  descs.add(d);
  if (titles.has(serviceH1(s))) fail(`${s.slug}: duplicate h1`);
  titles.add(serviceH1(s));
}
for (const a of areas) {
  for (const s of [...a.topServices]) if (!slugs.has(s)) fail(`${a.slug}: bad service ${s}`);
  for (const n of a.nearby) if (!areas.find((x) => x.slug === n)) fail(`${a.slug}: bad nearby ${n}`);
  if (a.faqs.length < 3) fail(`${a.slug}: faqs`);
}
import { guides } from "../lib/guides";
for (const g of guides) {
  for (const r of g.related) if (!slugs.has(r)) fail(`guide ${g.slug}: unknown related ${r}`);
  if (g.description.length > 170) fail(`guide ${g.slug}: description ${g.description.length}`);
  if (!g.send.length || !g.sections.length) fail(`guide ${g.slug}: empty`);
}
console.log(`${guides.length} guides`);
console.log(`${services.length} services, ${areas.length} areas, ${errors} problems`);
process.exit(errors ? 1 : 0);
