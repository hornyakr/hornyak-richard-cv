import { content, locales } from "@/content";
import type { CV } from "@/content/types";
import { contentUpdated, pageTitle, siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).toString();

/** A személy azonosítója nyelvtől független, így a két nyelvi oldal ugyanarra a személyre mutat. */
const personId = `${absolute("/")}#person`;

/**
 * Az oldal schema.org-gráfja: profiloldal, a személy és a referenciaprojektek listája.
 * Minden adat a nyelvi tartalomfájlból jön, ugyanabból, amit az oldal megjelenít.
 */
export function profileJsonLd(cv: CV) {
  const pageUrl = absolute(cv.path);
  const otherNames = locales
    .map((locale) => content[locale].name)
    .filter((name) => name !== cv.name);
  const linkedProjects = cv.projectGroups
    .flatMap((group) => group.projects)
    .filter((project) => project.link);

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
        dateModified: contentUpdated,
        mainEntity: { "@id": personId },
      },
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
        itemListElement: linkedProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: `${project.tagline}. ${project.description}`,
            url: project.link!.href,
            creator: { "@id": personId },
            keywords: project.tags.join(", "),
          },
        })),
      },
    ],
  };
}
