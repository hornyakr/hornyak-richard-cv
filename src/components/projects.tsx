import Image from "next/image";

import { ArrowUpRightIcon, LockIcon } from "@/components/icons";
import type { Project, ProjectImage, ProjectMetric } from "@/content/types";

export function ProjectTags({ tags, label }: { tags: readonly string[]; label: string }) {
  return (
    <ul role="list" className="flex flex-wrap gap-1.5" aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line bg-surface-muted px-2.5 py-1 text-xs text-ink-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectMetrics({ metrics }: { metrics: readonly ProjectMetric[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col bg-surface p-3">
          <dt className="order-2 mt-0.5 text-xs leading-snug text-ink-muted">{metric.label}</dt>
          <dd className="order-1 font-display text-xl font-semibold text-ink-heading">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A projekt képernyőképe; ha van sötét változata, a témát követi. */
export function ProjectPicture({
  image,
  sizes,
  className,
  priority = false,
}: {
  image: ProjectImage;
  sizes: string;
  className: string;
  /** Az oldal tetején lévő kép: nem vár a görgetésre. */
  priority?: boolean;
}) {
  const shared = { width: 1280, height: 800, sizes };
  // Two variants stay lazy, so the hidden one is only fetched after a theme switch.
  return image.darkSrc ? (
    <>
      <Image
        {...shared}
        alt={image.alt}
        src={image.src}
        fetchPriority={priority ? "high" : undefined}
        className={`${className} dark:hidden`}
      />
      <Image
        {...shared}
        alt={image.alt}
        src={image.darkSrc}
        fetchPriority={priority ? "high" : undefined}
        className={`${className} hidden dark:block`}
      />
    </>
  ) : (
    <Image
      {...shared}
      alt={image.alt}
      src={image.src}
      loading={priority ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}

/** Hivatkozás a projekt élő oldalára, új lapon. */
export function ProjectLiveLink({
  link,
  newTabLabel,
  className = "",
}: {
  link: NonNullable<Project["link"]>;
  newTabLabel: string;
  className?: string;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/live inline-flex items-center gap-1.5 text-sm font-medium text-ink-heading transition-colors hover:text-accent ${className}`}
    >
      {link.label}
      <ArrowUpRightIcon className="transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
      <span className="sr-only">{newTabLabel}</span>
    </a>
  );
}

export function PrivateRepoNote({ label }: { label: string }) {
  return (
    <p className="inline-flex items-center gap-2 text-sm text-ink-muted">
      <LockIcon className="text-accent" />
      {label}
    </p>
  );
}
