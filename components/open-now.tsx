"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/business";

const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

function hoursFor(day: number) {
  return business.hours.find((h) => h.days.includes(day));
}
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

/** השעה בישראל, בלי תלות באזור הזמן של הגולש */
function israelNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jerusalem",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function statusText(): { open: boolean; text: string } {
  const { day, minutes } = israelNow();
  const today = hoursFor(day);
  if (today && minutes >= toMin(today.opens) && minutes < toMin(today.closes)) {
    return { open: true, text: `פתוח עכשיו, עונה עד ${today.closes}` };
  }
  if (today && minutes < toMin(today.opens)) {
    return { open: false, text: `סגור כרגע, חוזר היום ב-${today.opens}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = hoursFor(d);
    if (h) return { open: false, text: `סגור כרגע, חוזר ${i === 1 ? "מחר" : `ביום ${DAYS[d]}`} ב-${h.opens}` };
  }
  return { open: false, text: "סגור כרגע" };
}

/** תג "פתוח עכשיו". מחושב בדפדפן, ולכן הדף עצמו נשאר סטטי */
export function OpenNow({ className = "" }: { className?: string }) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    setS(statusText());
    const t = setInterval(() => setS(statusText()), 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <p
      className={`glass inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${className}`}
      aria-live="polite"
    >
      {s ? (
        <>
          <span
            aria-hidden="true"
            className={`size-2.5 rounded-full ${s.open ? "bg-brand motion-safe:animate-pulse" : "bg-ink-soft/50"}`}
          />
          {s.text}
        </>
      ) : (
        <span className="opacity-0">{business.name}</span>
      )}
    </p>
  );
}
