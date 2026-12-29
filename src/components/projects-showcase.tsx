"use client";

import { m, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";

import { fill, useContent } from "@/components/content-provider";
import { SparkIcon } from "@/components/icons";
import { ProjectLiveLink, ProjectPicture } from "@/components/projects";
import { RollingText } from "@/components/rolling-text";
import { SpotlightCard } from "@/components/spotlight-card";
import type { Project, ProjectGroup } from "@/content/types";
import { projectPath } from "@/lib/project-path";
import { useMediaQuery } from "@/lib/use-media-query";
import { useScrollTimelineSupport } from "@/lib/use-scroll-timeline";

// A sáv méretei: a CSS-ből számolt magasság csak akkor pontos, ha ezek egyeznek az osztályokkal.
const INTRO_REM = 17; // w-[17rem]
const CARD_REM = 24; // auto-cols-[24rem]
const GAP_REM = 1.25; // gap-5
/** Ennyi vízszintes pixel jut egy görgetett pixelre: ettől rövidebb a szakasz. */
const TRACK_SPEED = 1.5;
/** Mérés előtti lépésszám (≈ a sáv útja px-ben 1440 px széles nézetnél). */
const APPROX_TRACK_STEPS = 2300;
const TRACK_PADDING = "max(1.5rem, calc((100vw - 72rem) / 2 + 2rem))";

/** Páratlan számú projektnél a bevezető is egy rácshelyet kap, így nem marad üres hely. */
const introInGrid = (group: ProjectGroup) => group.projects.length % 2 === 1;

/** Egy csoport szélessége: a bevezető és a két sorban álló kártyák. */
const groupRem = (group: ProjectGroup) =>
  introInGrid(group)
    ? ((group.projects.length + 1) / 2) * (CARD_REM + GAP_REM) - GAP_REM
    : INTRO_REM + (group.projects.length / 2) * (CARD_REM + GAP_REM);

/** A sáv vízszintes útja tisztán CSS-ből, hogy a szerveren is a végleges magasságot rendereljük. */
const cssDistance = (groups: ProjectGroup[]) => {
  const rem =
    groups.reduce((sum, group) => sum + groupRem(group), 0) + (groups.length - 1) * GAP_REM;
  return `max(0px, ${rem}rem + 2 * ${TRACK_PADDING} - 100vw)`;
};

/** A cím hivatkozása kifeszül a teljes elemre: így egyetlen hivatkozás visz a projektoldalra. */
const stretchedLink =
  "outline-none after:absolute after:inset-0 focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-3 focus-visible:after:outline-accent";

/** Tömör kártya a sávban; a teljes leírás a projektoldalon van. */
function TrackCard({ project, featured }: { project: Project; featured?: boolean }) {
  const { cv } = useContent();
  return (
    <SpotlightCard
      className={`card group flex h-full w-full flex-col p-5 transition-[border-color] duration-300 hover:border-line-strong ${
        featured ? "border-accent/35" : ""
      }`}
    >
      {project.image && (
        <div className="mb-3 min-h-0 flex-1 overflow-hidden rounded-lg border border-line bg-surface-muted">
          <ProjectPicture
            image={project.image}
            sizes="24rem"
            className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      )}
      <p className="font-mono text-xs text-ink-muted">{project.context}</p>
      <h4 className="mt-1.5 font-display text-xl leading-tight font-semibold tracking-tight">
        <a href={projectPath(cv, project)} className={stretchedLink}>
          {project.title}
        </a>
      </h4>
      <p className="mt-1 text-sm leading-snug font-medium text-accent">{project.tagline}</p>
      {!project.image && (
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink-muted">
          {project.highlight ?? project.description}
        </p>
      )}
      <div
        className={`flex items-center justify-between gap-4 pt-3 ${project.image ? "" : "mt-auto"}`}
      >
        <span
          aria-hidden="true"
          className="shrink-0 text-sm font-semibold text-accent underline-offset-4 group-hover:underline"
        >
          {cv.ui.projectDetails} →
        </span>
        {project.link && (
          <ProjectLiveLink
            link={project.link}
            newTabLabel={cv.ui.opensInNewTab}
            className="relative z-10 min-w-0 text-xs"
          />
        )}
      </div>
    </SpotlightCard>
  );
}

/** Egy projektcsoport bevezetője a sávban. */
function GroupIntro({ group, className }: { group: ProjectGroup; className: string }) {
  const { ui } = useContent().cv;
  return (
    <div
      className={`flex flex-col justify-end rounded-2xl p-6 ${className} ${
        group.featured
          ? "border border-accent/30 bg-accent-soft/70"
          : "border border-dashed border-line-strong"
      }`}
    >
      {group.featured && <SparkIcon className="mb-auto text-3xl text-accent" />}
      <p className="eyebrow">
        {fill(ui.projectCount, {
          count: ui.numberWords[group.projects.length] ?? group.projects.length,
        })}
      </p>
      <h3 className="mt-3 font-display text-2xl leading-tight font-semibold tracking-tight">
        {group.title}
      </h3>
      <p className="mt-3 leading-relaxed text-ink-muted">{group.intro}</p>
    </div>
  );
}

/**
 * Rögzített, vízszintes projektsáv: a függőleges görgetés oldalirányban viszi
 * végig a kártyákat. Csak elég nagy képernyőn és engedélyezett mozgásnál.
 */
function ProjectsTrack() {
  const { cv } = useContent();
  const groups = cv.projectGroups;
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  // Mérésig (és a szerveren) `null`: ilyenkor a CSS-ből számolt út adja a magasságot.
  const [distance, setDistance] = useState<number | null>(null);
  const distanceValue = useMotionValue(0);
  const [activeGroup, setActiveGroup] = useState(groups[0]!.title);
  // Görgetésvezérelt CSS-animációval a mozgás a kompozitor szálon fut, a görgetéssel szinkronban;
  // e nélkül (pl. Firefox) a JS-es eltolás a tartalék.
  const cssDriven = useScrollTimelineSupport();
  const trackDistance = distance === null ? cssDistance(groups) : `${distance}px`;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const next = Math.max(0, track.scrollWidth - window.innerWidth);
      setDistance(next);
      distanceValue.set(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distanceValue]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  // Tartalék (görgetésvezérelt CSS-animáció nélkül): az eltolás rugó nélkül, közvetlenül a görgetést
  // követi (a simítás lemaradást és továbbcsúszást okozott), egész pixelre kerekítve, hogy a szöveg
  // ne remegjen.
  const x = useTransform(() => Math.round(-scrollYProgress.get() * distanceValue.get()));

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // Az a csoport aktív, amelyik a nézet közepén áll.
    const track = trackRef.current;
    if (!track) return;
    const middle = progress * distanceValue.get() + window.innerWidth / 2;
    const starts = [...track.children].map((child) => (child as HTMLElement).offsetLeft);
    const index = Math.max(
      0,
      starts.findLastIndex((start) => start <= middle),
    );
    setActiveGroup(groups[index]!.title);
  });

  /** Billentyűzetes bejáráskor a képernyőn kívüli kártyát az oldal görgetésével hozza be. */
  const revealFocused = (event: FocusEvent<HTMLElement>) => {
    const container = containerRef.current;
    if (!container || !distance || !event.target.matches(":focus-visible")) return;
    const viewport = container.firstElementChild!;
    // A böngésző a fókuszhoz magát a levágott dobozt görgetné el, és a sáv elcsúszva maradna.
    viewport.scrollLeft = 0;
    const card = event.target.closest("li")!.getBoundingClientRect();
    if (card.left >= 0 && card.right <= window.innerWidth) return;
    const current = scrollYProgress.get() * distance;
    const wanted = current + card.left - (window.innerWidth - card.width) / 2;
    const progress = Math.min(1, Math.max(0, wanted / distance));
    const top = container.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (progress * distance) / TRACK_SPEED, behavior: "instant" });
  };

  return (
    <div
      ref={containerRef}
      onFocus={revealFocused}
      style={
        {
          height: `calc(100svh + ${trackDistance} / ${TRACK_SPEED})`,
          "--track-distance": trackDistance,
          // Egy lépés egy pixel; mérésig a CSS-ből számolt út egy közelítő lépésszámmal.
          "--track-steps": distance === null ? APPROX_TRACK_STEPS : Math.max(1, distance),
        } as CSSProperties
      }
      className="projects-track-scope relative mx-[calc(50%-50vw)]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20">
        {/*
         * Két réteg, hogy a két mozgatás ne írja felül egymást: a burkolót a görgetésvezérelt
         * CSS-animáció tolja (globals.css), a listát a Motion-os tartalék. Az egyik mindig nyugalomban van.
         */}
        <div className="projects-track w-max">
          <m.ul
            ref={trackRef}
            role="list"
            style={
              cssDriven ? { paddingInline: TRACK_PADDING } : { x, paddingInline: TRACK_PADDING }
            }
            className={`relative flex h-[min(40rem,calc(100svh-10rem))] w-max gap-5 ${cssDriven ? "" : "will-change-transform"}`}
          >
            {groups.map((group) => (
              <li key={group.id} className="flex h-full shrink-0 gap-5">
                {!introInGrid(group) && <GroupIntro group={group} className="w-[17rem] shrink-0" />}
                <ul
                  role="list"
                  className="grid h-full auto-cols-[24rem] grid-flow-col grid-rows-[repeat(2,minmax(0,1fr))] gap-5"
                >
                  {introInGrid(group) && (
                    <li className="min-h-0">
                      <GroupIntro group={group} className="h-full" />
                    </li>
                  )}
                  {group.projects.map((project) => (
                    <li key={project.id} className="min-h-0">
                      <TrackCard project={project} featured={group.featured} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </m.ul>
        </div>

        {/* Csak vizuális állapotjelző: a csoportcímek a sávban címsorként is ott vannak. */}
        <div className="section-shell mt-5 flex items-center gap-5" aria-hidden="true">
          <RollingText value={activeGroup} className="font-mono text-xs text-ink-muted" />
          <div className="relative h-px flex-1 overflow-hidden bg-line">
            <m.div
              style={cssDriven ? undefined : { scaleX: scrollYProgress }}
              className="projects-track-progress absolute inset-0 origin-left bg-accent"
            />
          </div>
          <span className="font-mono text-xs text-ink-muted">{cv.ui.scrollHint}</span>
        </div>
      </div>
    </div>
  );
}

/** Csoportosított, tömör lista (mobil, kisebb képernyő, csökkentett mozgás). */
function ProjectsList() {
  const { cv } = useContent();
  return (
    <div className="space-y-12">
      {cv.projectGroups.map((group) => (
        <div key={group.id} className="reveal">
          <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">
            {group.featured && <SparkIcon className="text-accent" />}
            {group.title}
          </h3>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">{group.intro}</p>
          <ul
            role="list"
            className={`card mt-5 divide-y divide-[var(--line)] overflow-hidden ${group.featured ? "border-accent/35" : ""}`}
          >
            {group.projects.map((project) => (
              <li
                key={project.id}
                className="group relative flex items-center gap-4 p-4 transition-colors hover:bg-surface-muted sm:gap-6 sm:p-5"
              >
                {project.image && (
                  <div className="w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-muted sm:w-36">
                    <ProjectPicture
                      image={project.image}
                      sizes="(min-width: 640px) 9rem, 5rem"
                      className="aspect-[4/3] w-full object-cover object-top sm:aspect-[16/10]"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-lg leading-tight font-semibold tracking-tight text-ink-heading">
                    <a
                      href={projectPath(cv, project)}
                      className={`${stretchedLink} group-hover:text-accent`}
                    >
                      {project.title}
                    </a>
                  </h4>
                  <p className="mt-1 text-sm leading-snug text-ink-muted">{project.tagline}</p>
                  <p className="mt-1.5 font-mono text-xs text-ink-muted">{project.context}</p>
                </div>
                <span aria-hidden="true" className="shrink-0 text-accent">
                  →
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Hidratálásig (és a szerveren) mindkét változat kirenderelődik, és a `track` töréspont
 * választ közöttük CSS-ből; különben asztalon a lista hidratálás után sávra cserélődne, és az
 * oldal magassága ugrana. Utána csak a látható marad meg, a pozíciók miatt újracsatolás nélkül.
 */
export function ProjectsShowcase() {
  const horizontal = useMediaQuery(
    "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
  );
  return (
    <>
      {horizontal !== true && (
        <div className={horizontal === null ? "track:hidden" : undefined}>
          <ProjectsList />
        </div>
      )}
      {horizontal !== false && (
        <div className={horizontal === null ? "hidden track:block" : undefined}>
          <ProjectsTrack />
        </div>
      )}
    </>
  );
}
