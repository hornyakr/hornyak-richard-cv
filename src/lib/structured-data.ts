import { content, locales } from "@/content";
import type { CV, Project } from "@/content/types";
import { projectEntries, projectPath } from "@/lib/projects";
import { contentUpdatedAt, nameForms, pageTitle, siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).toString();

/** A személy azonosítója nyelvtől független, így a két nyelvi oldal ugyanarra a személyre mutat. */
const personId = `${absolute("/")}#person`;
const websiteId = `${absolute("/")}#website`;

/** Egy projekt csomópontja; az azonosítója a saját oldala, az élő változat a `sameAs`. */
const projectNode = (cv: CV, project: Project, description: string) => ({
  "@type": "CreativeWork",
  "@id": `${absolute(projectPath(cv, project))}#project`,
  name: project.title,
  description,
  url: absolute(projectPath(cv, project)),
  ...(project.link ? { sameAs: project.link.href } : {}),
  creator: { "@id": personId },
  keywords: project.tags.join(", "),
});

/** Egy projektoldal gráfja: maga a projekt, a készítője és az oldal helye a webhelyen. */
export function projectJsonLd(cv: CV, project: Project) {
  const url = absolute(projectPath(cv, project));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.title} – ${cv.name}`,
        inLanguage: cv.htmlLang,
        dateModified: contentUpdatedAt,
        mainEntity: { "@id": `${url}#project` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        isPartOf: { "@id": websiteId },
      },
      projectNode(cv, project, project.description),
      { "@type": "Person", "@id": personId, name: cv.name, url: absolute(cv.path) },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: cv.name, item: absolute(cv.path) },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}

/**
 * Az oldal schema.org-gráfja: profiloldal, a személy és a referenciaprojektek listája.
 * Minden adat a nyelvi tartalomfájlból jön, ugyanabból, amit az oldal megjelenít.
 */
export function profileJsonLd(cv: CV) {
  const pageUrl = absolute(cv.path);
  const otherNames = nameForms.filter((name) => name !== cv.name);
  const languages = locales.map((locale) => content[locale].htmlLang);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: pageTitle(cv),
        description: cv.metaDescription,
        inLanguage: cv.htmlLang,
        dateModified: contentUpdatedAt,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": websiteId },
      },
      // A webhely neve a gyökéroldalhoz tartozik; az angol oldal csak hivatkozik rá.
      ...(cv.path === "/"
        ? [
            {
              "@type": "WebSite",
              "@id": websiteId,
              url: absolute("/"),
              name: cv.name,
              alternateName: otherNames,
              inLanguage: languages,
              publisher: { "@id": personId },
            },
          ]
        : []),
      {
        "@type": "Person",
        "@id": personId,
        name: cv.name,
        alternateName: otherNames,
        givenName: "Richárd",
        familyName: "Hornyák",
        jobTitle: cv.roleParts[0],
        hasOccupation: cv.roleParts.map((name) => ({ "@type": "Occupation", name })),
        description: cv.profile.lead,
        url: pageUrl,
        mainEntityOfPage: { "@id": `${pageUrl}#profilepage` },
        email: `mailto:${cv.email}`,
        sameAs: [cv.github.href],
        address: cv.localities.map((addressLocality) => ({
          "@type": "PostalAddress",
          addressLocality,
          addressCountry: "HU",
        })),
        alumniOf: cv.education.map((education) => ({
          "@type": "EducationalOrganization",
          name: education.institution,
        })),
        knowsLanguage: cv.languages.map((language) => language.name),
        knowsAbout: [...cv.keywords, ...cv.competencies.map((competency) => competency.title)],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#projects`,
        name: cv.sections.projects.title,
        itemListElement: projectEntries(cv).map(({ project }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: projectNode(cv, project, project.tagline),
        })),
      },
    ],
  };
}
