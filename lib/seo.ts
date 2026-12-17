import type { Metadata } from "next";
import { business, contact } from "./business";
import { categories, servicesByCategory, serviceUrl } from "./services";
import { areas } from "./areas";
import type { Faq } from "./types";

export const abs = (path: string) => `${business.siteUrl}${path === "/" ? "" : path}`;
export const BUSINESS_ID = `${business.siteUrl}/#business`;

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = abs(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url, languages: { "he-IL": url, "x-default": url } },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: business.name,
      locale: "he_IL",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

/** עיר בישראל, עם שיוך מפורש למדינה */
const cityNode = (name: string) => ({
  "@type": "City",
  name,
  containedInPlace: { "@type": "Country", name: "Israel", alternateName: business.countryName },
});

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function localBusinessJsonLd() {
  const sameAs = Object.values(business.links).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: business.name,
    alternateName: business.nameEn,
    description: `${business.name} הוא שירות הנדימן מקומי בראשון לציון והסביבה: הרכבת רהיטים, תליית טלוויזיה, תיקוני אינסטלציה בסיסיים, תריסים, צבע, גינה והגדרות טכנולוגיות. אין עבודות חשמל.`,
    url: business.siteUrl,
    telephone: contact.phoneE164,
    inLanguage: "he",
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.geo.regionName,
      addressCountry: business.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    currenciesAccepted: business.geo.currency,
    paymentAccepted: business.policies.payment,
    knowsLanguage: "he",
    areaServed: business.serviceAreas.map(cityNode),
    openingHoursSpecification: business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => dayNames[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phoneE164,
      contactType: "customer service",
      availableLanguage: "he",
    },
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `שירותי ${business.name}`,
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.title,
        itemListElement: servicesByCategory(c.id).map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: abs(serviceUrl(s.slug)) },
        })),
      })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function articleJsonLd(opts: { title: string; description: string; path: string; date: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    inLanguage: "he",
    datePublished: opts.date,
    dateModified: opts.date,
    mainEntityOfPage: abs(opts.path),
    author: { "@type": "Person", name: business.ownerFirstName },
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(s: { slug: string; title: string; short: string; intro: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(serviceUrl(s.slug))}#service`,
    name: `${s.title} ${business.areaPhrase}`,
    serviceType: s.title,
    description: `${s.short} ${s.intro[0]}`,
    url: abs(serviceUrl(s.slug)),
    provider: { "@id": BUSINESS_ID },
    areaServed: business.serviceAreas.map(cityNode),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: abs(serviceUrl(s.slug)),
      servicePhone: { "@type": "ContactPoint", telephone: contact.phoneE164 },
    },
  };
}

export function areaServiceJsonLd(a: { slug: string; name: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `שירותי הנדימן ב${a.name}`,
    serviceType: "שירותי הנדימן ותחזוקת בית",
    url: abs(`/areas/${a.slug}`),
    provider: { "@id": BUSINESS_ID },
    areaServed: cityNode(a.name),
  };
}

export const allAreaNames = areas.map((a) => a.name);
