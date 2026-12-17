import { Phone } from "lucide-react";
import { contact, waLink } from "@/lib/business";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-bold transition-all hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-offset-2";

/** כפתור וואטסאפ. צבע הירוק שמור לכפתורי יצירת קשר בלבד */
export function WhatsAppButton({
  message,
  children = "שלחו הודעה בוואטסאפ",
  className,
  size = "md",
  location,
}: {
  message?: string;
  children?: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
  location?: string;
}) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      data-location={location}
      className={cn(
        base,
        "bg-wa text-white hover:bg-wa-dark",
        size === "lg" && "min-h-14 px-7 text-lg",
        className,
      )}
    >
      <WhatsAppIcon className={size === "lg" ? "size-6" : "size-5"} />
      <span>{children}</span>
    </a>
  );
}

export function PhoneButton({
  children = "התקשרו",
  className,
  size = "md",
  showNumber = false,
}: {
  children?: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
  showNumber?: boolean;
}) {
  return (
    <a
      href={contact.phoneTel}
      data-cta="phone"
      className={cn(
        base,
        "border-2 border-ink bg-white/60 text-ink hover:bg-ink hover:text-white",
        size === "lg" && "min-h-14 px-7 text-lg",
        className,
      )}
    >
      <Phone className="size-5" aria-hidden="true" />
      <span>{children}</span>
      {showNumber && (
        <bdi dir="ltr" className="font-medium">
          {contact.phoneDisplay}
        </bdi>
      )}
    </a>
  );
}
