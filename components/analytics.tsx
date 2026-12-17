"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * מדידת לחיצות על וואטסאפ וטלפון.
 * פעיל רק אם הוגדר NEXT_PUBLIC_GA_ID (למשל G-XXXXXXXXXX) ב-Vercel.
 * בלי המשתנה: לא נטען שום סקריפט ולא נשלח שום מידע.
 * כל כפתור יצירת קשר מסומן ב-data-cta ו-data-location, ומשם נלקח שם האירוע.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    if (!id) return;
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
  }, [id]);

  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
