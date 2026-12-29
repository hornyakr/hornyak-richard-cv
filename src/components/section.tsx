import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Fejezet. A tartalom átlátszósága szándékosan nem függ a görgetéstől: a korábbi, kilépéskor
 * elhalványító hatás Safariban beragadhatott, és a fejezet halvány maradt.
 */
export function Section({ id, eyebrow, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={`relative isolate overflow-x-clip py-20 outline-none sm:py-28 ${className ?? ""}`}
    >
      <div className="section-shell">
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
      </div>
    </section>
  );
}
