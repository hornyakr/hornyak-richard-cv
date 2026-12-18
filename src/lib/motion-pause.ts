"use client";

import { useSyncExternalStore } from "react";

import { MOTION_STORAGE_KEY } from "@/lib/motion-pause-script";

/**
 * Az oldalon kérhető animáció-szüneteltetés (WCAG 2.2.2): az égbolt, a portré és a
 * munkafolyamat-kártya folyamatos mozgása leáll. A rendszer „mozgás csökkentése” beállítása
 * mellett ugyanígy viselkedik az oldal; ez a kapcsoló azoknak szól, akik ott nem állították be.
 */
const CHANGE_EVENT = "motion-pause-change";

export const isMotionPaused = () => document.documentElement.dataset.motion === "paused";

export function setMotionPaused(paused: boolean) {
  const root = document.documentElement;
  // A futó átmenetek (például egy témaváltás színei) azonnal a végükre ugranak: a Safari az
  // átmenet kikapcsolásakor különben a félúton lévő színeket megtartaná.
  if (paused && typeof document.getAnimations === "function") {
    for (const animation of document.getAnimations()) {
      if (typeof CSSTransition !== "undefined" && animation instanceof CSSTransition) {
        animation.finish();
      }
    }
  }
  if (paused) root.dataset.motion = "paused";
  else delete root.dataset.motion;
  try {
    if (paused) localStorage.setItem(MOTION_STORAGE_KEY, "paused");
    else localStorage.removeItem(MOTION_STORAGE_KEY);
  } catch {
    // Tárhely nélkül csak erre a látogatásra szól.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

/** Hidratálásbiztos: a szerveren és hidratáláskor `false`, utána a valódi érték. */
export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribe, isMotionPaused, () => false);
}

/**
 * `matchMedia`-szerű objektum: akkor „igaz”, ha a rendszer csökkentett mozgást kér, vagy a
 * látogató az oldalon szüneteltette az animációkat. A vásznas égboltok így egy helyen kezelik.
 */
export function stillMotion() {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  return {
    get matches() {
      return media.matches || isMotionPaused();
    },
    addEventListener(_type: "change", listener: () => void) {
      media.addEventListener("change", listener);
      window.addEventListener(CHANGE_EVENT, listener);
    },
    removeEventListener(_type: "change", listener: () => void) {
      media.removeEventListener("change", listener);
      window.removeEventListener(CHANGE_EVENT, listener);
    },
  };
}
