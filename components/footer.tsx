import Link from "next/link";
import { business, contact, hoursSummary } from "@/lib/business";
import { categories, servicesByCategory } from "@/lib/services";
import { areas } from "@/lib/areas";
import { Logo } from "./header";

export function Footer() {
  const links = Object.entries(business.links).filter(([, v]) => v);
  return (
    <footer className="mt-20 rounded-t-[2.5rem] bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="[&_a]:text-paper [&_span]:text-white">
            <Logo />
          </div>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-paper/85">
            {business.name}: הנדימן מקומי {business.areaPhrase}. תיקונים, התקנות והרכבות בבית. אין עבודות חשמל.
          </p>
          <p className="mt-4 font-semibold">
            טלפון ווואטסאפ:{" "}
            <a href={contact.phoneTel} className="underline underline-offset-4">
              <bdi dir="ltr">{contact.phoneDisplay}</bdi>
            </a>
          </p>
          <p className="mt-2 text-sm text-paper/80">{hoursSummary()}</p>
          {links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              {links.map(([k, v]) => (
                <li key={k}>
                  <a href={v} rel="noopener noreferrer" target="_blank" className="underline underline-offset-4">
                    {{ googleBusinessProfile: "פרופיל בגוגל", googleReviews: "ביקורות בגוגל", facebook: "פייסבוק", instagram: "אינסטגרם" }[k]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="md:col-span-2">
          <h2 className="mb-3 text-lg font-bold">שירותים</h2>
          <ul className="grid gap-x-6 gap-y-1 text-[0.95rem] sm:grid-cols-2">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/services#${c.id}`} className="inline-block py-1.5 text-paper/90 hover:text-sun hover:underline">
                  {c.title}
                  <span className="text-paper/60"> ({servicesByCategory(c.id).length})</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="inline-block py-1.5 font-semibold hover:text-sun hover:underline">
                לכל השירותים
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-bold">אזורי שירות</h2>
          <ul className="text-[0.95rem]">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="inline-block py-1.5 text-paper/90 hover:text-sun hover:underline">
                  הנדימן {a.inName}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 text-[0.95rem]">
            <li><Link href="/about" className="inline-block py-1.5 hover:text-sun hover:underline">אודות</Link></li>
            <li><Link href="/guides" className="inline-block py-1.5 hover:text-sun hover:underline">מדריכים</Link></li>
            <li><Link href="/faq" className="inline-block py-1.5 hover:text-sun hover:underline">שאלות נפוצות</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15 px-4 py-5 text-center text-sm text-paper/75">
        <p>
          העסק אינו מבצע עבודות חשמל. הן דורשות חשמלאי מורשה.
        </p>
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-5">
          <Link href="/accessibility" className="inline-block py-2 underline underline-offset-4">הצהרת נגישות</Link>
          <Link href="/privacy" className="inline-block py-2 underline underline-offset-4">מדיניות פרטיות</Link>
        </p>
        {business.taxId && <p>עוסק מספר {business.taxId}</p>}
        <p className="mt-1">© {new Date().getFullYear()} {business.name}. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}
