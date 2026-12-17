"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const KEY = "analytics-consent";

/**
 * מדידת לחיצות על וואטסאפ וטלפון, רק אחרי הסכמה.
 * פעיל רק אם הוגדר NEXT_PUBLIC_GA_ID (למשל G-XXXXXXXXXX) ב-Vercel.
 * בלי המשתנה: אין באנר, לא נטען שום סקריפט ולא נשלח שום מידע.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const [consent, setConsent] = useState<"yes" | "no" | null | undefined>(undefined);

  useEffect(() => {
    const v = localStorage.getItem(KEY);
    setConsent(v === "yes" || v === "no" ? v : null);
  }, []);

  useEffect(() => {
    if (!id || consent !== "yes") return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cta]");
      if (!el || !window.gtag) return;
      window.gtag("event", el.dataset.cta === "phone" ? "phone_click" : "whatsapp_click", {
        location: el.dataset.location ?? "unknown",
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [id, consent]);

  if (!id || consent === undefined) return null;

  const choose = (v: "yes" | "no") => () => {
    localStorage.setItem(KEY, v);
    setConsent(v);
  };

  return (
    <>
      {consent === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
        </>
      )}
      {consent === null && (
        <div
          role="dialog"
          aria-label="הסכמה למדידת שימוש"
          className="glass fixed inset-x-3 bottom-24 z-[60] mx-auto max-w-xl rounded-3xl p-4 md:bottom-6"
        >
          <p className="text-[0.95rem]">
            נשמח למדוד אילו עמודים וכפתורים משמשים אתכם, כדי לשפר את האתר. המדידה אנונימית ומתחילה רק אחרי אישור.{" "}
            <a href="/privacy" className="font-bold underline underline-offset-4">מדיניות פרטיות</a>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={choose("yes")} className="min-h-11 flex-1 rounded-full bg-ink px-4 font-bold text-white">
              מאשר
            </button>
            <button type="button" onClick={choose("no")} className="min-h-11 flex-1 rounded-full border-2 border-ink px-4 font-bold">
              לא תודה
            </button>
          </div>
        </div>
      )}
    </>
  );
}
