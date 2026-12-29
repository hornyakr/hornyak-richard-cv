import type { MetadataRoute } from "next";

import { content, locales } from "@/content";
import { accessibility } from "@/content/accessibility";
import { privacy } from "@/content/privacy";
import type { LegalDoc } from "@/content/privacy/types";
import type { Locale } from "@/content/types";
import { projectEntries, projectPaths } from "@/lib/projects";
import {
  accessibilityUpdated,
  contentUpdated,
  languageAlternates,
  privacyUpdated,
  siteUrl,
} from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).toString();

/** A Google csak a pontos lastmodot használja, a changefreq és a priority mezőt figyelmen kívül hagyja. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates).map(([lang, path]) => [lang, absolute(path)]),
  );
  const legal = (docs: Record<Locale, LegalDoc>, lastModified: string) => {
    const docLanguages = Object.fromEntries(
      locales.map((locale) => [content[locale].htmlLang, absolute(docs[locale].path)]),
    );
    return locales.map((locale) => ({
      url: absolute(docs[locale].path),
      lastModified,
      alternates: { languages: docLanguages },
    }));
  };
  const projects = projectEntries(content.hu).flatMap(({ project }) => {
    const paths = projectPaths(project.id);
    const projectLanguages = Object.fromEntries(
      locales.map((locale) => [content[locale].htmlLang, absolute(paths[locale])]),
    );
    return locales.map((locale) => ({
      url: absolute(paths[locale]),
      lastModified: contentUpdated,
      alternates: { languages: projectLanguages },
    }));
  });
  return [
    ...locales.map((locale) => ({
      url: absolute(content[locale].path),
      lastModified: contentUpdated,
      alternates: { languages },
    })),
    ...projects,
    ...legal(privacy, privacyUpdated),
    ...legal(accessibility, accessibilityUpdated),
  ];
}
