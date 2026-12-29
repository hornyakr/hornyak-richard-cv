"use client";

import { useEffect } from "react";

/** A `reveal` animáció hossza (globals.css), kis ráhagyással. */
const SETTLE_MS = 700;

/**
 * Egyszeri megjelenés görgetéskor: a `.reveal` elem akkor tűnik fel, amikor először a nézetbe
 * ér, és utána úgy marad. (A görgetéshez kötött CSS-animáció navigálás vagy ugrás után egyes
 * böngészőkben félig átlátszó állapotban ragadt.) Ami betöltéskor már látszik, az azonnal,
 * animáció nélkül jelenik meg; JavaScript nélkül minden látható marad.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const { target } = entry;
          target.setAttribute("data-shown", "in");
          // Utána az animáció lekerül az elemről, így félúton beragadva sem maradhat halvány.
          setTimeout(() => target.setAttribute("data-shown", "now"), SETTLE_MS);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const inView = (element: Element) => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };
    const track = (element: Element) => {
      if (element.hasAttribute("data-shown")) return;
      if (inView(element)) element.setAttribute("data-shown", "now");
      else io.observe(element);
    };

    document.querySelectorAll(".reveal").forEach(track);
    root.dataset.reveal = "";

    // Később megjelenő elemek (például a projektek nézetváltása után).
    const mutations = new MutationObserver((records) => {
      for (const record of records)
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(".reveal")) track(node);
          node.querySelectorAll(".reveal").forEach(track);
        }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mutations.disconnect();
      delete root.dataset.reveal;
    };
  }, []);

  return null;
}
