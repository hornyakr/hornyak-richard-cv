import type { Metadata } from "next";

import { content, defaultLocale, locales } from "@/content";
import type { CV, Locale, Project, ProjectGroup } from "@/content/types";
import { projectPath } from "@/lib/project-path";
import { plainText } from "@/lib/typography";

export type ProjectEntry = { project: Project; group: ProjectGroup };

/** Minden projekt a csoportok sorrendjében, a csoportjával együtt. */
export const projectEntries = (cv: CV): ProjectEntry[] =>
  cv.projectGroups.flatMap((group) => group.projects.map((project) => ({ project, group })));

export { projectPath };

/** Ugyanannak a projektnek az útvonala minden nyelven. */
export function projectPaths(id: string): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => {
      const cv = content[locale];
      const entry = projectEntries(cv).find(({ project }) => project.id === id);
      if (!entry) throw new Error(`Hiányzó projekt: ${id} (${locale})`);
      return [locale, projectPath(cv, entry.project)];
    }),
  ) as Record<Locale, string>;
}

export const findProject = (locale: Locale, slug: string) =>
  projectEntries(content[locale]).find(({ project }) => project.slug === slug);

export const projectParams = (locale: Locale) =>
  projectEntries(content[locale]).map(({ project }) => ({ slug: project.slug }));

/** Keresőtalálati leírás: a leírás eleje, szóhatáron vágva (legfeljebb kb. 160 karakter). */
function metaDescription({ highlight, tagline, description }: Project): string {
  const text = plainText(highlight ?? `${tagline}. ${description}`);
  if (text.length <= 160) return text;
  return `${text.slice(0, text.lastIndexOf(" ", 158)).replace(/[\s,;:.–-]+$/, "")}…`;
}

/** Egy projektoldal metaadatai; a többit a nyelv gyökér-layoutja adja. */
export function buildProjectMetadata(locale: Locale, slug: string): Metadata {
  const entry = findProject(locale, slug);
  if (!entry) return { robots: { index: false } };
  const cv = content[locale];
  const paths = projectPaths(entry.project.id);
  const title = `${plainText(entry.project.title)} – ${cv.name}`;
  const description = metaDescription(entry.project);
  return {
    title,
    description,
    alternates: {
      canonical: paths[locale],
      languages: {
        ...Object.fromEntries(locales.map((other) => [content[other].htmlLang, paths[other]])),
        "x-default": paths[defaultLocale],
      },
    },
    openGraph: {
      type: "article",
      locale: cv.ogLocale,
      siteName: cv.name,
      url: paths[locale],
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
