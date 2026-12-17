import { Phone } from "lucide-react";
import { contact, waLink } from "@/lib/business";
import { WhatsAppIcon } from "./icons";

/** כפתור צף בפינה השמאלית התחתונה. במובייל הוא מעל הסרגל התחתון */
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שלחו הודעה בוואטסאפ"
      data-cta="whatsapp"
      data-location="floating"
      className="fixed bottom-28 left-4 z-40 flex size-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] ring-4 ring-white/80 transition-transform hover:scale-105 hover:bg-wa-dark md:bottom-6 md:left-6 md:size-16"
    >
      <WhatsAppIcon className="size-8 md:size-9" />
    </a>
  );
}

/** סרגל תחתון דביק במובייל: וואטסאפ + התקשרו */
export function MobileBar() {
  return (
    <div
      className="glass fixed inset-x-3 z-50 rounded-full p-2 md:hidden"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-xl gap-3">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="whatsapp"
          data-location="mobile-bar"
          className="flex min-h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-wa text-lg font-bold text-white active:bg-wa-dark"
        >
          <WhatsAppIcon className="size-6" />
          וואטסאפ
        </a>
        <a
          href={contact.phoneTel}
          data-cta="phone"
          data-location="mobile-bar"
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-paper text-lg font-bold text-ink active:bg-ink active:text-paper"
        >
          <Phone className="size-5" aria-hidden="true" />
          התקשרו
        </a>
      </div>
    </div>
  );
}
