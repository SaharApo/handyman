import Link from "next/link";
import { Menu } from "lucide-react";
import { Mascot } from "./mascot";
import { business } from "@/lib/business";
import { WhatsAppButton } from "./contact-buttons";

export const navLinks = [
  { href: "/services", label: "שירותים" },
  { href: "/areas", label: "אזורי שירות" },
  { href: "/guides", label: "מדריכים" },
  { href: "/faq", label: "שאלות נפוצות" },
  { href: "/about", label: "אודות" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${business.name} - לדף הבית`}>
      <Mascot className="h-11 w-9 shrink-0" />
      <span className="font-display text-xl font-extrabold leading-none">{business.name}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="glass sticky top-0 z-30 border-x-0 border-t-0 shadow-none">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />
        <nav aria-label="ניווט ראשי" className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 text-base font-semibold hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppButton location="header" className="hidden min-h-11 px-4 text-[0.95rem] md:inline-flex">
            שלחו הודעה בוואטסאפ
          </WhatsAppButton>
          <details className="relative md:hidden">
            <summary
              className="flex size-12 cursor-pointer items-center justify-center rounded-2xl"
              aria-label="תפריט"
            >
              <Menu className="size-6" aria-hidden="true" />
            </summary>
            <nav
              aria-label="ניווט ראשי"
              className="absolute end-0 top-14 z-50 w-64 glass rounded-3xl p-2"
            >
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-2xl px-4 py-3 text-lg font-semibold hover:bg-brand hover:text-white">
                  {l.label}
                </Link>
              ))}
              <Link href="/" className="block rounded-2xl px-4 py-3 text-lg font-semibold hover:bg-brand hover:text-white">
                דף הבית
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
