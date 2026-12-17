# הנדימן בראשון לציון – אתר הנדימן בראשון לציון והסביבה

Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui. סטטי לחלוטין (SSG), עברית RTL, מוכן ל-Vercel.

## מה למלא לפני העלייה לאוויר
הכול ב-`lib/business.ts` (חפשו `TODO`):
1. שם העסק, שם פרטי, טלפון ווואטסאפ (חייבים להיות זהים לפרופיל העסק בגוגל)
2. שעות פעילות ומדיניות (תשלום, זמן תגובה) – מזינים את עמוד השאלות הנפוצות
3. באתר אין מחירים בכוונה: הצעת מחיר ניתנת בוואטסאפ
4. `ownerStory`, `ownerPhoto`, `reviews`, `beforeAfter` – רק תוכן אמיתי
5. `links` – פרופיל גוגל, ביקורות, רשתות
6. `siteUrl` אם הדומיין שונה

## פקודות
- `npm run dev` / `npm run build` / `npm start`
- `npx tsx scripts/verify-content.ts` – בדיקת שלמות תוכן (FAQ 4–6, קישורים)

## מבנה
- `lib/data/*` תוכן השירותים, `lib/areas.ts` אזורים, `lib/faq.ts` שאלות כלליות ו"מה אני לא עושה"
- `lib/seo.ts` סכמות JSON-LD, `lib/llms.ts` ל-`/llms.txt` ו-`/llms-full.txt`
- `app/robots.ts`, `app/sitemap.ts`, `opengraph-image.tsx` (גלובלי, לכל שירות ולכל אזור)

## מדידת לחיצות (אופציונלי)
להפעלת מדידה של לחיצות על וואטסאפ וטלפון (Google Analytics 4), הגדירו ב-Vercel את המשתנה `NEXT_PUBLIC_GA_ID` (למשל `G-XXXXXXXXXX`).
בלי המשתנה לא נטען שום סקריפט. האירועים: `whatsapp_click`, `phone_click` עם המיקום בדף.
שימו לב: בישראל כדאי לוודא שיש מדיניות פרטיות באתר לפני הפעלת מדידה.

## מדריכים
המדריכים נמצאים ב-`lib/guides.ts`. להוספת מדריך חדש מוסיפים פריט למערך, והוא יופיע אוטומטית באתר, ב-sitemap וב-llms.txt.
