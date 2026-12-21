import type { Metadata, Viewport } from "next";

import { content, defaultLocale, locales } from "@/content";
import type { LegalDoc } from "@/content/privacy/types";
import type { CV, Locale } from "@/content/types";
import { plainText } from "@/lib/typography";

/** Az oldal saját domainje. A korábbi vercel.app cím ide irányít át (next.config.ts). */
export const productionSiteUrl = "https://hornyakrichard.dev";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // Minden Vercel-build (az előnézet is) az éles domainre mutat: canonical, sitemap, OG.
  if (process.env.VERCEL) return productionSiteUrl;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const pageTitle = (cv: CV) => `${cv.name} – ${cv.titleRole}`;
export const pageDescription = (cv: CV) => plainText(cv.metaDescription);

/**
 * A tartalom utolsó érdemi frissítése, időponttal és időzónával: a Google a ProfilePage
 * dateModified mezőjében a puszta dátumot érvénytelennek jelzi. Tartalomváltozáskor léptetendő.
 */
export const contentUpdatedAt = "2026-12-18T13:24:22+01:00";

/** Ugyanez csak dátumként (sitemap, lábléc, llms.txt). */
export const contentUpdated = contentUpdatedAt.slice(0, 10);

/** Az adatkezelési tájékoztató hatálybalépése (sitemap lastmod). */
export const privacyUpdated = "2026-12-18";

/** Az akadálymentességi nyilatkozat utolsó felülvizsgálata (sitemap lastmod). */
export const accessibilityUpdated = "2026-12-18";

/**
 * A névalakok, amelyeken a személyt keresik: magyar és angol sorrend, ékezettel és anélkül.
 * A strukturált adat és a látható szöveg is ezeket használja, hogy egy személynek látszódjanak.
 */
export const nameForms = [
  "Hornyák Richárd",
  "Richárd Hornyák",
  "Richard Hornyak",
  "Hornyak Richard",
] as const;

/** hreflang-alternatívák: minden nyelv a saját útvonalán, x-default a magyar. */
export const languageAlternates: Record<string, string> = {
  ...Object.fromEntries(locales.map((locale) => [content[locale].htmlLang, content[locale].path])),
  "x-default": content[defaultLocale].path,
};

export function buildMetadata(cv: CV): Metadata {
  const title = pageTitle(cv);
  const description = pageDescription(cv);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: cv.name,
    authors: [{ name: cv.name, url: cv.github.href }],
    creator: cv.name,
    keywords: [...cv.keywords],
    alternates: {
      canonical: cv.path,
      languages: languageAlternates,
      // Az önéletrajz Markdownban, ügynököknek és nyelvi modelleknek.
      types: { "text/markdown": "/llms.txt" },
    },
    // Search Console és Bing Webmaster Tools tulajdonjog-ellenőrzés; a kódokat a Vercel adja át.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    openGraph: {
      type: "profile",
      locale: cv.ogLocale,
      alternateLocale: locales
        .map((locale) => content[locale].ogLocale)
        .filter((ogLocale) => ogLocale !== cv.ogLocale),
      url: cv.path,
      siteName: cv.name,
      title,
      description,
      firstName: "Richárd",
      lastName: "Hornyák",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f8f8" },
    { media: "(prefers-color-scheme: dark)", color: "#061113" },
  ],
};

/** Az adatkezelési tájékoztató metaadatai; a többit a nyelv gyökér-layoutja adja. */
export function buildLegalMetadata(docs: Record<Locale, LegalDoc>, locale: Locale): Metadata {
  const notice = docs[locale];
  return {
    title: notice.metaTitle,
    description: notice.metaDescription,
    alternates: {
      canonical: notice.path,
      languages: {
        ...Object.fromEntries(locales.map((other) => [content[other].htmlLang, docs[other].path])),
        "x-default": docs[defaultLocale].path,
      },
    },
    openGraph: {
      type: "website",
      url: notice.path,
      title: notice.metaTitle,
      description: notice.metaDescription,
    },
    twitter: { title: notice.metaTitle, description: notice.metaDescription },
  };
}
