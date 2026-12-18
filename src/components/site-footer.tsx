import { ConsentSettingsButton } from "@/components/consent-settings-button";
import { MotionPauseButton } from "@/components/motion-pause-button";
import { content } from "@/content";
import { accessibility } from "@/content/accessibility";
import { privacy } from "@/content/privacy";
import type { Locale } from "@/content/types";
import { contentUpdated } from "@/lib/site";

/** Közös lábléc: szerző, adatkezelési tájékoztató, mérési beállítások. */
export function SiteFooter({ locale }: { locale: Locale }) {
  const cv = content[locale];
  const notice = privacy[locale];

  return (
    <footer className="border-t border-line">
      <div className="section-shell flex flex-col gap-3 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {cv.name}</p>
        <nav aria-label={cv.ui.footerNav}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <a
                href={notice.path}
                className="underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {notice.footerLink}
              </a>
            </li>
            <li>
              <a
                href={accessibility[locale].path}
                className="underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {accessibility[locale].footerLink}
              </a>
            </li>
            <li>
              <ConsentSettingsButton label={notice.consent.settings} />
            </li>
            <li>
              <MotionPauseButton pause={cv.ui.pauseMotion} resume={cv.ui.resumeMotion} />
            </li>
          </ul>
        </nav>
        <p>
          {cv.ui.builtWith}
          <span aria-hidden="true"> · </span>
          <span className="sr-only">. </span>
          {/* Sima szöveg: a <time> elemet a VoiceOver kétszer olvasta fel. */}
          <span>
            {cv.ui.updated.replace(
              "{date}",
              new Intl.DateTimeFormat(cv.htmlLang, { dateStyle: "long", timeZone: "UTC" }).format(
                new Date(contentUpdated),
              ),
            )}
          </span>
        </p>
      </div>
    </footer>
  );
}
