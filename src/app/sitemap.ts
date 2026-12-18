import type { MetadataRoute } from "next";

import { content, locales } from "@/content";
import { privacy } from "@/content/privacy";
import { contentUpdated, languageAlternates, privacyUpdated, siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).toString();

/** A Google csak a pontos lastmodot használja, a changefreq és a priority mezőt figyelmen kívül hagyja. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates).map(([lang, path]) => [lang, absolute(path)]),
  );
  const privacyLanguages = Object.fromEntries(
    locales.map((locale) => [content[locale].htmlLang, absolute(privacy[locale].path)]),
  );
  return [
    ...locales.map((locale) => ({
      url: absolute(content[locale].path),
      lastModified: contentUpdated,
      alternates: { languages },
    })),
    ...locales.map((locale) => ({
      url: absolute(privacy[locale].path),
      lastModified: privacyUpdated,
      alternates: { languages: privacyLanguages },
    })),
  ];
}
