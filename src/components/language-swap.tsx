"use client";

import { useEffect } from "react";

import { arriveFromLanguageSwap, swapArrivalScript, swapScrollScript } from "@/lib/language-swap";

/** A nyelvváltásból érkező oldal: helyzet visszaállítása és a szöveg „összeállása”. */
export function LanguageSwapArrival() {
  useEffect(() => {
    void arriveFromLanguageSwap();
  }, []);
  return null;
}

/** Első festés előtti jelzés a <head>-ben (lásd `swapArrivalScript`). */
export function LanguageSwapScript() {
  return <script dangerouslySetInnerHTML={{ __html: swapArrivalScript }} />;
}

/** A tartalom utáni, első festés előtti görgetés (lásd `swapScrollScript`). */
export function LanguageSwapScrollScript() {
  return <script dangerouslySetInnerHTML={{ __html: swapScrollScript }} />;
}
