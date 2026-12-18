"use client";

import type { MouseEvent } from "react";

import { useContent } from "@/components/content-provider";
import type { Locale, SectionKey } from "@/content/types";
import { leaveForLanguage, prefetchLanguage } from "@/lib/language-swap";

/**
 * Nyelvváltó: a másik nyelv ugyanarra a fejezetre visz (a horgonyok nyelvenként eltérnek).
 * Mobilon egyetlen gomb a másik nyelvre, nagyobb kijelzőn kétállású kapcsoló.
 * A `paths` más oldal (pl. adatkezelési tájékoztató) nyelvi párjaira irányít.
 */
export function LanguageSwitcher({
  activeSection = null,
  paths,
}: {
  activeSection?: SectionKey | null;
  paths?: Record<Locale, string>;
}) {
  const { cv, languages } = useContent();
  const pathFor = (option: (typeof languages)[number]) => paths?.[option.locale] ?? option.path;
  const hrefFor = (option: (typeof languages)[number]) => {
    if (paths) return paths[option.locale];
    return activeSection ? `${option.path}#${option.sectionIds[activeSection]}` : option.path;
  };
  const switchTo = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    // Új lapon vagy ablakban nyitáskor a böngészőre bízzuk.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    void leaveForLanguage(path);
  };
  const others = languages.filter((option) => option.locale !== cv.locale);

  return (
    <>
      <ul
        aria-label={cv.ui.languageSwitcher}
        className="relative hidden h-10 items-center rounded-full border border-line bg-surface/70 p-1 backdrop-blur-xl sm:flex"
      >
        {languages.map((option) => {
          const current = option.locale === cv.locale;
          return (
            <li key={option.locale} className="relative">
              {/* A nyelvváltás új oldalt tölt be, így a kiemelésnek nincs honnan átcsúsznia. */}
              {current && (
                <span aria-hidden="true" className="absolute inset-0 rounded-full bg-accent" />
              )}
              <a
                href={hrefFor(option)}
                onClick={current ? undefined : (event) => switchTo(event, pathFor(option))}
                onPointerEnter={current ? undefined : () => prefetchLanguage(pathFor(option))}
                onFocus={current ? undefined : () => prefetchLanguage(pathFor(option))}
                hrefLang={option.htmlLang}
                lang={option.htmlLang}
                aria-current={current ? "page" : undefined}
                title={option.name}
                className={`relative grid h-8 min-w-9 place-items-center rounded-full px-2 font-mono text-xs font-semibold transition-colors ${
                  current ? "text-accent-ink" : "text-ink-muted hover:text-ink-heading"
                }`}
              >
                <span aria-hidden="true">{option.code}</span>
                <span className="sr-only">{option.name}</span>
              </a>
            </li>
          );
        })}
      </ul>

      {others.map((option) => (
        <a
          key={option.locale}
          href={hrefFor(option)}
          onClick={(event) => switchTo(event, pathFor(option))}
          onPointerEnter={() => prefetchLanguage(pathFor(option))}
          onFocus={() => prefetchLanguage(pathFor(option))}
          hrefLang={option.htmlLang}
          lang={option.htmlLang}
          title={option.name}
          className="grid size-10 place-items-center rounded-full border border-line bg-surface/70 font-mono text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:text-accent sm:hidden"
        >
          <span aria-hidden="true">{option.code}</span>
          <span className="sr-only">{option.name}</span>
        </a>
      ))}
    </>
  );
}
