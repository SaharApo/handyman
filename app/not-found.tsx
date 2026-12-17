import Link from "next/link";
import { WhatsAppButton } from "@/components/contact-buttons";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold">העמוד לא נמצא</h1>
      <p className="mt-4 text-lg text-ink-soft">אולי הקישור השתנה. אפשר לחזור לרשימת השירותים או לשלוח לי הודעה.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/services" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink px-6 font-bold hover:bg-ink hover:text-paper">
          לכל השירותים
        </Link>
        <WhatsAppButton location="404" />
      </div>
    </div>
  );
}
