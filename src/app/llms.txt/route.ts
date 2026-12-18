import { content, locales } from "@/content";
import type { CV } from "@/content/types";
import { contentUpdated, nameForms, pageTitle, siteUrl } from "@/lib/site";
import { plainText } from "@/lib/typography";

/**
 * /llms.txt: az önéletrajz Markdownban, nyelvi modelleknek és AI-keresőknek.
 * Ugyanabból a tartalomfájlból készül, mint az oldal, így a kettő nem térhet el.
 */

const absolute = (path: string) => new URL(path, siteUrl).toString();

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");

function cvMarkdown(cv: CV): string {
  const { sections } = cv;
  const experience = cv.experience
    .map((job) =>
      [
        `### ${job.company} – ${job.role} (${job.period})`,
        job.summary,
        list(job.highlights),
        job.references
          ? `${cv.ui.references}: ${job.references.map((ref) => ref.href).join(", ")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    )
    .join("\n\n");
  const earlier = list(
    cv.earlierExperience.map(
      (job) => `${job.company} – ${job.role} (${job.period}): ${job.description}`,
    ),
  );
  const projects = cv.projectGroups
    .map((group) =>
      [
        `### ${group.title}`,
        group.intro,
        ...group.projects.map((project) =>
          [
            `#### ${project.title} – ${project.tagline}`,
            `${project.context}. ${project.description}`,
            project.metrics
              ? list(project.metrics.map((metric) => `${metric.value} ${metric.label}`))
              : "",
            `${cv.ui.tagsLabel}: ${project.tags.join(", ")}`,
            project.link ? `URL: ${project.link.href}` : "",
          ]
            .filter(Boolean)
            .join("\n\n"),
        ),
      ].join("\n\n"),
    )
    .join("\n\n");

  return [
    `# ${pageTitle(cv)}`,
    `> ${cv.metaDescription}`,
    `URL: ${absolute(cv.path)} · ${cv.location} · ${cv.email} · ${cv.github.href}`,
    `${cv.locale === "hu" ? "Névalakok" : "Name forms"}: ${nameForms.join(" · ")}`,
    `## ${cv.faq.title}`,
    cv.faq.items.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n"),
    `## ${sections.profile.title}`,
    [cv.profile.lead, ...cv.profile.body, cv.profile.aiNote].join("\n\n"),
    `## ${sections.competencies.eyebrow}`,
    list(cv.competencies.map((item) => `${item.title}: ${item.description}`)),
    `## ${sections.experience.eyebrow}`,
    experience,
    `### ${cv.ui.earlierExperience}`,
    earlier,
    `## ${sections.projects.title}`,
    projects,
    `## ${sections.tools.eyebrow}`,
    list(cv.tools.map((group) => `${group.title}: ${group.items.join(", ")}`)),
    `## ${sections.education.eyebrow}`,
    list(cv.education.map((item) => `${item.institution} – ${item.program}`)),
    list(cv.languages.map((language) => `${language.name}: ${language.level}`)),
    list(cv.other),
    `PDF: ${absolute(cv.cvPdf.href)}`,
  ].join("\n\n");
}

export function GET() {
  const body = [
    ...locales.map((locale) => cvMarkdown(content[locale])),
    `Updated: ${contentUpdated}`,
  ].join("\n\n---\n\n");
  // A megjelenítéshez tett szóösszekötők a szöveges kimenetbe nem kellenek.
  return new Response(`${plainText(body)}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
