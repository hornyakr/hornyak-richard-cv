"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

import { useMotionPaused } from "@/lib/motion-pause";

/**
 * LazyMotion: csak a szükséges Motion-funkciók kerülnek a bundle-be (`m.*` komponensek).
 * `domAnimation`, nem `domMax`: a layout- és drag-funkciók minden `m` elemhez layout-mérést
 * kapcsolnának; a csúszó kiemeléseket a `useSlideFromPrevious` oldja meg nélkülük.
 * reducedMotion="user": a `prefers-reduced-motion` beállítást minden animáció tiszteletben tartja;
 * az oldalon kért szüneteltetésnél ("always") ugyanígy viselkednek.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const paused = useMotionPaused();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={paused ? "always" : "user"}>{children}</MotionConfig>
    </LazyMotion>
  );
}
