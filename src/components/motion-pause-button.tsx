"use client";

import { setMotionPaused, useMotionPaused } from "@/lib/motion-pause";

/** Az égbolt, a portré és a munkafolyamat-kártya folyamatos mozgásának leállítása (WCAG 2.2.2). */
export function MotionPauseButton({ pause, resume }: { pause: string; resume: string }) {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      className="underline-offset-4 transition-colors hover:text-accent hover:underline"
    >
      {paused ? resume : pause}
    </button>
  );
}
