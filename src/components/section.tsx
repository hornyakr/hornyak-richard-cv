"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

import { useReducedMotionSafe } from "@/lib/use-media-query";
import { useScrollTimelineSupport } from "@/lib/use-scroll-timeline";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
  /** Kilépéskor a tartalom elhalványul (rögzített elemeknél kikapcsolandó). */
  exitEffect?: boolean;
};

/**
 * Fejezet: kilépéskor a tartalom elhalványul, átadva a helyet a következőnek. (Zsugorítás nélkül:
 * a nem egész skála törtpixelre tolta a kártyák 1 px-es szegélyét, és az alsó elmosódott.)
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  exitEffect = true,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotionSafe();
  // Görgetésvezérelt CSS-animációval a kilépő halványítás JS nélkül, a görgetéssel szinkronban
  // fut (lásd globals.css); különben a Motion-os tartalék.
  const cssDriven = useScrollTimelineSupport();
  const jsDriven = !reduceMotion && !cssDriven;
  const headingId = `${id}-title`;

  const { scrollYProgress: exitProgress } = useScroll({
    target: ref,
    offset: ["end 55%", "end start"],
  });
  const exitOpacity = useTransform(exitProgress, [0, 1], [1, 0.2]);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={`section-scope relative isolate overflow-x-clip py-20 outline-none sm:py-28 ${className ?? ""}`}
    >
      <m.div
        style={jsDriven && exitEffect ? { opacity: exitOpacity } : undefined}
        className={`section-shell ${exitEffect ? "section-exit" : ""}`}
      >
        <header className="reveal mb-12 max-w-3xl sm:mb-16">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id={headingId}
            className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{intro}</p>
          )}
        </header>
        {children}
      </m.div>
    </section>
  );
}
