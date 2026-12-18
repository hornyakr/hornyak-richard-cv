"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { DaySky } from "@/components/day-sky";
import { NightSky } from "@/components/night-sky";
import { CYCLE_MS, type DayCycle } from "@/lib/day-cycle";
import { stillMotion } from "@/lib/motion-pause";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

/** A fátyol erőssége a nyitórész után: az ég halványan még átdereng. */
const VEIL = 0.66;

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * Égbolt az oldal mögött: világos témán nappal, sötéten csillagos éjszaka.
 * Témaváltáskor lemegy vagy felkel a nap; az oldal színei az átmenet közepén váltanak
 * (globals.css), így a kettő együtt mozog. Csak az átmenet idejére él egyszerre a két égbolt.
 */
export function SkyBackground() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);
  return theme && <Sky theme={theme} />;
}

function Sky({ theme }: { theme: Theme }) {
  const target = theme === "dark" ? 1 : 0;
  // Amelyik égbolt éppen nyugalomban látszik; ha eltér a témától, átmenet zajlik.
  const [settled, setSettled] = useState<Theme>(theme);
  const cycle = useRef<DayCycle>({ dusk: target, path: "set", running: false });
  const night = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  // Mennyire görgettek túl a nyitórészen (0–1); a fátyol ebből és a napszakváltásból áll össze.
  const scrolled = useRef(0);
  const shadeVeil = useRef(() => {});

  useEffect(() => {
    const state = cycle.current;
    const root = document.documentElement;
    let frame = 0;
    let last = 0;

    function paint() {
      root.dataset.sky = state.dusk < 0.5 ? "day" : "night";
      shadeVeil.current();
      if (!night.current) return;
      const shown = smoothstep(0.52, 0.96, state.dusk);
      night.current.style.opacity = String(shown);
      // Az égbolt befordul a helyére, ahogy a csillagok előjönnek.
      night.current.style.transform =
        shown < 1 ? `rotate(${(1 - shown) * -4}deg) scale(${1 + (1 - shown) * 0.14})` : "";
    }

    function finish() {
      state.dusk = target;
      state.running = false;
      delete root.dataset.cycling;
      paint();
      setSettled(theme);
    }

    function step(now: number) {
      // Az első képkocka csak indítja az órát: addigra a másik égbolt már fel van építve.
      const elapsed = last ? Math.min(now - last, 50) : 0;
      last = now;
      const travel = elapsed / CYCLE_MS;
      state.dusk = target ? Math.min(1, state.dusk + travel) : Math.max(0, state.dusk - travel);
      paint();
      if (state.dusk === target) finish();
      else frame = requestAnimationFrame(step);
    }

    paint();
    if (state.dusk !== target) {
      // Csökkentett mozgásnál vagy szüneteltetett animációknál a téma azonnal vált.
      if (stillMotion().matches) {
        frame = requestAnimationFrame(finish);
      } else {
        // Félbeszakított átmenetnél a nap ugyanazon az íven fordul vissza.
        if (!state.running) state.path = target ? "set" : "rise";
        state.running = true;
        root.dataset.cycling = "";
        frame = requestAnimationFrame(step);
      }
    }
    return () => cancelAnimationFrame(frame);
  }, [target, theme]);

  useEffect(
    () => () => {
      delete document.documentElement.dataset.sky;
      delete document.documentElement.dataset.cycling;
    },
    [],
  );

  // A nyitórész után az oldal háttérszíne halványan az égre borul, hogy a tartalom nyugodt
  // háttéren álljon. Napszakváltáskor felenged, így a naplemente lejjebb görgetve is látszik.
  useEffect(() => {
    let frame = 0;
    shadeVeil.current = () => {
      if (!veil.current) return;
      const { dusk } = cycle.current;
      const midway = smoothstep(0, 0.6, 4 * dusk * (1 - dusk));
      veil.current.style.opacity = String(scrolled.current * VEIL * (1 - midway));
    };
    const update = () => {
      frame = 0;
      scrolled.current = smoothstep(0.25, 0.95, window.scrollY / window.innerHeight);
      shadeVeil.current();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const moving = settled !== theme;
  return (
    <div
      aria-hidden="true"
      className="sky-root pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {(theme === "light" || moving) && <DaySky cycle={cycle} />}
      {(theme === "dark" || moving) && (
        <div ref={night} className="absolute inset-0 origin-bottom">
          <NightSky />
        </div>
      )}
      <div ref={veil} className="absolute inset-0 bg-bg opacity-0" />
    </div>
  );
}
