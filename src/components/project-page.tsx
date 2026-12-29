import { notFound } from "next/navigation";

import { SparkIcon } from "@/components/icons";
import { LanguageSwapArrival } from "@/components/language-swap";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  PrivateRepoNote,
  ProjectLiveLink,
  ProjectMetrics,
  ProjectPicture,
  ProjectTags,
} from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SkyBackground } from "@/components/sky-background";
import { ThemeToggle } from "@/components/theme-toggle";
import { content } from "@/content";
import { projectDetails } from "@/content/project-details";
import type { Locale } from "@/content/types";
import { findProject, projectEntries, projectPath, projectPaths } from "@/lib/projects";
import { projectJsonLd } from "@/lib/structured-data";
import { plainText } from "@/lib/typography";

/** Egy projekt önálló oldala a megadott nyelven. */
export function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = findProject(locale, slug);
  if (!entry) notFound();

  const cv = content[locale];
  const { ui, sections } = cv;
  const { project, group } = entry;
  const detail = projectDetails[project.id]?.[locale];
  const metrics = detail?.metrics ?? project.metrics;
  const entries = projectEntries(cv);
  const index = entries.indexOf(entries.find((other) => other.project.id === project.id)!);
  const pager = [
    { label: ui.previousProject, project: entries[index - 1]?.project, next: false },
    { label: ui.nextProject, project: entries[index + 1]?.project, next: true },
  ];
  const projectsHref = `${cv.path}#${sections.projects.id}`;
  const linkClass =
    "text-sm font-medium text-ink-heading underline-offset-4 transition-colors hover:text-accent hover:underline";

  return (
    <>
      <SkyBackground />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.skipToContent}
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: plainText(JSON.stringify(projectJsonLd(cv, project))).replace(/</g, "\\u003c"),
        }}
      />

      <header className="section-shell flex items-center justify-between gap-4 py-5">
        <nav aria-label={ui.breadcrumb}>
          <ol role="list" className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <a href={cv.path} className={linkClass}>
                {cv.name}
              </a>
            </li>
            <li>
              <span aria-hidden="true" className="mr-2 text-ink-muted">
                /
              </span>
              <a href={projectsHref} className={linkClass}>
                {sections.projects.label}
              </a>
            </li>
          </ol>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher paths={projectPaths(project.id)} />
          <ThemeToggle />
        </div>
      </header>

      <main id="main" tabIndex={-1} className="section-shell pt-8 pb-20 outline-none sm:pt-14">
        <article className="mx-auto max-w-4xl">
          <header>
            {group.featured && (
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-accent">
                <SparkIcon />
                {group.title}
              </p>
            )}
            <p className="font-mono text-xs text-ink-muted">{project.context}</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink-heading sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg font-medium text-accent sm:text-xl">{project.tagline}</p>
            {(project.link || project.isPrivate) && (
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                {project.link && (
                  <ProjectLiveLink link={project.link} newTabLabel={ui.opensInNewTab} />
                )}
                {project.isPrivate && <PrivateRepoNote label={ui.privateRepo} />}
              </div>
            )}
          </header>

          {/* The section ids keep the reading position on a language swap (see language-swap.ts). */}
          {project.image && (
            <section
              id="cover"
              className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface-muted"
            >
              <ProjectPicture
                image={project.image}
                sizes="(min-width: 1024px) 56rem, 92vw"
                className="h-auto w-full"
                priority
              />
            </section>
          )}

          <div className="card mt-8 p-6 sm:p-10">
            <section id="summary">
              <p className="text-lg leading-relaxed text-ink">{project.description}</p>
            </section>

            {metrics && (
              <section id="metrics" className="mt-8">
                <ProjectMetrics metrics={metrics} />
                {detail?.metricsNote && (
                  <p className="mt-2 text-xs text-ink-muted">{detail.metricsNote}</p>
                )}
              </section>
            )}

            {detail?.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
                <h2
                  id={`${section.id}-title`}
                  className="mt-12 font-display text-xl font-semibold text-ink-heading sm:text-2xl"
                >
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-ink">
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                    {section.items.map((item) => (
                      <div key={item.term}>
                        <dt className="font-semibold text-ink-heading">{item.term}</dt>
                        <dd className="mt-1 leading-relaxed text-ink-muted">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            ))}

            <section id="tags">
              <h2 className="mt-12 mb-4 font-mono text-xs font-medium tracking-[0.16em] text-ink-muted uppercase">
                {ui.tagsLabel}
              </h2>
              <ProjectTags tags={project.tags} label={ui.tagsLabel} />
            </section>
          </div>
        </article>

        <nav aria-label={ui.projectPager} className="mx-auto mt-8 max-w-4xl">
          <ul role="list" className="grid gap-4 sm:grid-cols-2">
            {pager.map(
              ({ label, project: other, next }) =>
                other && (
                  <li key={label} className={next ? "sm:col-start-2 sm:text-right" : ""}>
                    <a
                      href={projectPath(cv, other)}
                      className="card group block h-full p-5 transition-colors hover:border-accent/50"
                    >
                      <span className="block font-mono text-xs text-ink-muted">
                        {!next && <span aria-hidden="true">← </span>}
                        {label}
                        {next && <span aria-hidden="true"> →</span>}
                      </span>
                      <span className="mt-1.5 block font-display text-lg font-semibold text-ink-heading group-hover:text-accent">
                        {other.title}
                      </span>
                    </a>
                  </li>
                ),
            )}
          </ul>
        </nav>

        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <a href={projectsHref} className={linkClass}>
            <span aria-hidden="true">← </span>
            {ui.allProjects}
          </a>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-ink-muted">
            {ui.projectContact}
            <a
              href={`${cv.path}#${sections.contact.id}`}
              className="rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-strong"
            >
              {ui.heroContact}
            </a>
          </p>
        </div>
      </main>

      <SiteFooter locale={locale} />
      {/* Az oldal tartalmával együtt hidratálódik: utána indulhat a nyelvváltós dekódolás. */}
      <LanguageSwapArrival />
    </>
  );
}
