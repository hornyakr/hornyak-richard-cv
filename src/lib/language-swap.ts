/**
 * Nyelvváltás „dekódolós” átmenettel: indulás előtt a látható szöveg betűi
 * véletlen jelekké bomlanak, az új nyelvű oldalon pedig a véletlen jelekből
 * állnak össze a végleges szövegre. Közben a görgetési helyzet is megmarad:
 * ugyanannak a fejezetnek ugyanarra a pontjára érkezünk.
 *
 * A két nyelv külön gyökér-layout, így a váltás teljes oldalbetöltés; az
 * átmenet adatai a sessionStorage-ben mennek át.
 */

export const SWAP_STORAGE_KEY = "language-swap";
/** Ennél régebbi jelzést nem veszünk figyelembe (pl. visszalépés a böngészőben). */
export const SWAP_MAX_AGE_MS = 4000;

const OUT_MS = 320;
const IN_MS = 720;
const FRAME_MS = 45;
const MAX_NODES = 700;

/*
 * Szélesség szerint csoportosított jelkészletek: a keskeny betű helyére keskeny, a széles
 * helyére széles kerül, így a sorok tördelése nem változik, és a szöveg nem mozog.
 */
const NARROW_LOWER = "fijlrt";
const WIDE_LOWER = "mw";
const MID_LOWER = "abcdeghknopqsuvxyz";
const NARROW_UPPER = "IJ";
const WIDE_UPPER = "MW";
const MID_UPPER = "ABCDEFGHKLNOPQRSTUVXYZ";
const DIGITS = "0123456789";

type Swap = { index: number; offset: number; at: number };

const pick = (set: string) => set[Math.floor(Math.random() * set.length)]!;

/** Betű helyett hasonló típusú véletlen jel, hogy a sorok szélessége alig változzon. */
function noise(char: string): string {
  if (/\d/.test(char)) return pick(DIGITS);
  const base = char.normalize("NFD")[0]!;
  if (char !== char.toLowerCase()) {
    if (NARROW_UPPER.includes(base)) return pick(NARROW_UPPER);
    return pick(WIDE_UPPER.includes(base) ? WIDE_UPPER : MID_UPPER);
  }
  if (char !== char.toUpperCase()) {
    if (NARROW_LOWER.includes(base)) return pick(NARROW_LOWER);
    return pick(WIDE_LOWER.includes(base) ? WIDE_LOWER : MID_LOWER);
  }
  return char;
}

const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "TITLE"]);

/** A képernyőn (és kicsit alatta-fölötte) látható, nem üres szövegcsomópontok. */
function visibleTextNodes(): Text[] {
  const nodes: Text[] = [];
  const margin = window.innerHeight * 0.15;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || !node.nodeValue?.trim()) return NodeFilter.FILTER_REJECT;
      if (SKIP.has(parent.tagName) || parent.closest("svg, [aria-hidden='true'], .sr-only"))
        return NodeFilter.FILTER_REJECT;
      const rect = parent.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -margin || rect.top > window.innerHeight + margin)
        return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  while (walker.nextNode() && nodes.length < MAX_NODES) nodes.push(walker.currentNode as Text);
  return nodes;
}

type Track = { node: Text; original: string; thresholds: number[]; written: string };

function track(nodes: Text[]): Track[] {
  return nodes.map((node) => {
    const original = node.nodeValue ?? "";
    // Balról jobbra halad, de szórással, hogy ne egyetlen „csík” fusson végig.
    const thresholds = Array.from(
      original,
      (_, i) => (i / original.length) * 0.55 + Math.random() * 0.45,
    );
    return { node, original, thresholds, written: original };
  });
}

/**
 * Egy képkocka: `revealed(t, küszöb)` dönti el, hogy egy betű már a végleges
 * alakjában látszik-e. Ha közben a React átírta a csomópontot, azt békén hagyjuk.
 */
function paint(tracks: Track[], t: number, revealed: (t: number, threshold: number) => boolean) {
  for (const item of tracks) {
    if (item.node.nodeValue !== item.written) continue;
    let next = "";
    let i = 0;
    for (const char of item.original) {
      next += revealed(t, item.thresholds[i]!) ? char : noise(char);
      i += 1;
    }
    item.node.nodeValue = next;
    item.written = next;
  }
}

function run(
  tracks: Track[],
  duration: number,
  revealed: (t: number, threshold: number) => boolean,
) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    let last = -Infinity;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      if (now - last >= FRAME_MS || t === 1) {
        paint(tracks, t, revealed);
        last = now;
      }
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

// A rendszer mozgáscsökkentése vagy az oldalon kért szüneteltetés (lásd motion-pause.ts).
const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.dataset.motion === "paused";

/** A fejezet, amelyben most állunk, és hogy mennyire vagyunk benne (px). */
function currentPosition(): Pick<Swap, "index" | "offset"> {
  const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
  const y = window.scrollY;
  let index = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top + y <= y + 1) index = i;
  });
  const top = index >= 0 ? sections[index]!.getBoundingClientRect().top + y : 0;
  return { index, offset: y - top };
}

/** Ugyanannak a fejezetnek ugyanarra a pontjára görget (ha már ott vagyunk, nem mozdul). */
function restorePosition(swap: Pick<Swap, "index" | "offset">) {
  if (swap.index < 0) return;
  const section = document.querySelectorAll<HTMLElement>("main section[id]")[swap.index];
  if (!section) return;
  const top = section.getBoundingClientRect().top + window.scrollY + swap.offset;
  if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" });
}

/** Ráközelítéskor (egér, fókusz, érintés) előre letölti a másik nyelvű oldalt, így váltáskor nincs várakozás. */
export function prefetchLanguage(path: string) {
  if (document.head.querySelector(`link[rel="prefetch"][href="${path}"]`)) return;
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = path;
  document.head.append(link);
}

/** Kattintásra: szétbontja a látható szöveget, majd betölti a másik nyelvű oldalt. */
export async function leaveForLanguage(path: string) {
  const swap: Swap = { ...currentPosition(), at: Date.now() };
  try {
    sessionStorage.setItem(SWAP_STORAGE_KEY, JSON.stringify(swap));
  } catch {
    // Privát mód vagy tiltott tároló: átmenet és helymegtartás nélkül váltunk.
  }
  if (!reducedMotion()) {
    document.documentElement.dataset.langSwap = "out";
    await run(track(visibleTextNodes()), OUT_MS, (t, threshold) => t < threshold);
  }
  window.location.assign(path);
}

/** Érkezéskor: visszaáll a görgetési helyzet, majd a szöveg „összeáll”. */
export async function arriveFromLanguageSwap() {
  const root = document.documentElement;
  if (root.dataset.langSwap !== "in") return;
  let swap: Swap | null = null;
  try {
    swap = JSON.parse(sessionStorage.getItem(SWAP_STORAGE_KEY) ?? "null") as Swap | null;
    sessionStorage.removeItem(SWAP_STORAGE_KEY);
  } catch {
    swap = null;
  }

  // A React a késleltetett (Suspense) részeket a betöltés után hidratálja: ha előbb írnánk
  // át a szöveget, eltérést látna, és az egészet újrarajzolná. Megvárjuk, hogy végezzen.
  await new Promise<void>((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });
  await new Promise<void>((resolve) => setTimeout(resolve, 0));

  if (swap) restorePosition(swap);
  // A kézi mód csak az érkezésre szólt: egy projektoldalról visszalépve a böngésző állítsa vissza
  // a görgetési helyzetet.
  history.scrollRestoration = "auto";

  const tracks = reducedMotion() ? [] : track(visibleTextNodes());
  paint(tracks, 0, (t, threshold) => t >= threshold);
  delete root.dataset.langSwap;
  await run(tracks, IN_MS, (t, threshold) => t >= threshold);
}

/**
 * Még az első festés előtt fut (a <head>-ben): ha nyelvváltásból érkezünk, a szöveg
 * átlátszó marad (a keret, a kártyák és a háttér látszik), amíg a dekódolás el nem indul.
 */
export const swapArrivalScript = `(() => {
  try {
    const raw = sessionStorage.getItem("${SWAP_STORAGE_KEY}");
    if (!raw) return;
    const swap = JSON.parse(raw);
    if (Date.now() - swap.at > ${SWAP_MAX_AGE_MS}) { sessionStorage.removeItem("${SWAP_STORAGE_KEY}"); return; }
    const root = document.documentElement;
    root.dataset.langSwap = "in";
    root.dataset.langArrived = "";
    history.scrollRestoration = "manual";
    setTimeout(() => { delete root.dataset.langSwap; }, 2500);
  } catch {}
})();`;

/**
 * A <body> végén, a tartalom után, de még az első festés előtt fut: rögtön a helyes
 * pontra görget, így az oldal nem a tetején jelenik meg, hogy aztán leugorjon.
 */
export const swapScrollScript = `(() => {
  try {
    if (document.documentElement.dataset.langSwap !== "in") return;
    const swap = JSON.parse(sessionStorage.getItem("${SWAP_STORAGE_KEY}") || "null");
    if (!swap || swap.index < 0) return;
    const section = document.querySelectorAll("main section[id]")[swap.index];
    if (section) window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + swap.offset, behavior: "instant" });
  } catch {}
})();`;
