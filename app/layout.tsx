import type { Metadata, Viewport } from "next";
import { Heebo, Rubik } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/business";
import { localBusinessJsonLd } from "@/lib/seo";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp, MobileBar } from "@/components/contact-bars";
import { JsonLd } from "@/components/json-ld";
import { Analytics } from "@/components/analytics";

const rubik = Rubik({
  subsets: ["hebrew", "latin"],
  weight: ["500", "700", "800"],
  variable: "--font-rubik",
  display: "swap",
});

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fbf9ff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} | הנדימן ${business.areaPhrase}`,
    template: "%s",
  },
  description: `${business.name}: הנדימן מקומי ${business.areaPhrase}. הרכבת רהיטים, תליית טלוויזיה, תיקוני אינסטלציה בסיסיים, תריסים, צבע וגינה. הצעת מחיר בוואטסאפ לפי תמונה.`,
  applicationName: business.name,
  formatDetection: { telephone: false },
  alternates: { languages: { "he-IL": business.siteUrl, "x-default": business.siteUrl } },
  category: "home services",
  // תגיות גיאוגרפיות: קהל היעד הוא לקוחות בישראל
  other: {
    "geo.region": business.geo.region,
    "geo.placename": business.city,
    "geo.position": `${business.geo.lat};${business.geo.lng}`,
    ICBM: `${business.geo.lat}, ${business.geo.lng}`,
    "content-language": business.geo.locale,
  },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { siteName: business.name, locale: "he_IL", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${rubik.variable}`}>
      <body className="min-h-screen font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          דלג לתוכן הראשי
        </a>
        <JsonLd data={localBusinessJsonLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBar />
        <Analytics />
      </body>
    </html>
  );
}
