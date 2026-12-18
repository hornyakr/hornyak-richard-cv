"use client";

import { useEffect, useRef } from "react";
import { isMotionPaused } from "@/lib/motion-pause";

/**
 * Rajzolt portré a fejléc logójaként, egy fotó kimért arányaira rajzolva. Időnként pislog, néha kacsint vagy elmosolyodik;
 * egérrel fölé állva kacsint. Csökkentett mozgásnál nyugalomban marad.
 */
export function Avatar() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = new Set<number>();
    const later = (ms: number, run: () => void) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        run();
      }, ms);
      timers.add(id);
    };
    const show = (mood: string, ms: number) => {
      svg.dataset.mood = mood;
      later(ms, () => delete svg.dataset.mood);
    };

    let turn = 0;
    function next() {
      if (!document.hidden && !svg?.dataset.mood && !isMotionPaused()) {
        turn += 1;
        if (turn % 4 === 0) show(turn % 8 === 0 ? "smile" : "wink", 1300);
        else show("blink", 150);
      }
      later(3500 + Math.random() * 3500, next);
    }
    later(2500, next);
    return () => timers.forEach((id) => clearTimeout(id));
  }, []);

  return (
    <svg ref={ref} viewBox="46 14 268 268" aria-hidden="true" className="avatar size-full">
      <defs>
        <radialGradient id="av-skin" cx="46%" cy="36%" r="72%">
          <stop offset="0" stopColor="#f4c9ab" />
          <stop offset=".65" stopColor="#e9b495" />
          <stop offset="1" stopColor="#d49878" />
        </radialGradient>
        <linearGradient id="av-jacket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2e3438" />
          <stop offset="1" stopColor="#15181a" />
        </linearGradient>
        <linearGradient id="av-hood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8d0db" />
          <stop offset="1" stopColor="#c8a8b8" />
        </linearGradient>
        <filter id="av-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="4" />
          <feColorMatrix values="0 0 0 0 .32  0 0 0 0 .24  0 0 0 0 .2  0 0 0 -2.2 1.35" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id="av-face">
          <path d="M90 116c0-56 38-90 88-90s88 34 88 90v58c0 70-40 124-88 124s-88-54-88-124z" />
        </clipPath>
      </defs>
      {/* Dzseki a két szélen. */}
      <path
        d="M-10 370V306c26-10 52-10 74 6l-2 58zM370 370V306c-26-10-52-10-74 6l2 58z"
        fill="url(#av-jacket)"
      />
      <path
        d="M30 326c10-6 20-8 30-6M330 326c-10-6-20-8-30-6"
        stroke="#444b50"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* A kapucni belseje a nyak mögött. */}
      <path d="M104 226c-10 34-6 70 14 114h124c20-44 24-80 14-114z" fill="#b394a4" />
      {/* Pulóver eleje, a nyaknál kerek kivágással. */}
      <path
        d="M58 370v-50c10-20 40-30 62-22 16 20 38 30 60 30s44-10 60-30c22-8 52 2 62 22v50z"
        fill="url(#av-hood)"
      />
      {/* Nyak. */}
      <path d="M130 256c8 40 28 66 50 68 22-2 42-28 50-68z" fill="#c98f71" />
      {/* Kapucni a nyak körül. */}
      <path d="M62 322c-8-40 8-80 44-100 8 14 12 28 12 40-12 16-14 36-6 58z" fill="url(#av-hood)" />
      <path d="M298 320c8-44-8-84-42-106 0 14-4 26-10 38 12 18 14 40 4 66z" fill="url(#av-hood)" />
      <path
        d="M110 300c20 28 44 40 70 40s50-12 70-40"
        stroke="#b693a4"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M106 232c-10 22-12 50-2 76M254 226c12 24 14 54 2 80"
        stroke="#b693a4"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity=".7"
      />
      <path d="M152 338v32M208 338v32" stroke="#1d1f21" strokeWidth="5" strokeLinecap="round" />
      {/* Fülek. */}
      <ellipse cx="86" cy="182" rx="11" ry="25" fill="#e2a98a" />
      <ellipse cx="270" cy="180" rx="12" ry="27" fill="#e2a98a" />
      <path
        d="M272 166c4 8 4 22 0 30M84 168c-3 8-3 20 0 28"
        stroke="#c4876a"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* Fej. */}
      <path
        d="M90 116c0-56 38-90 88-90s88 34 88 90v58c0 70-40 124-88 124s-88-54-88-124z"
        fill="url(#av-skin)"
      />
      {/* Borosta szemcsés textúrával, a száj körül sűrűbb. */}
      <g clipPath="url(#av-face)">
        <path
          d="M86 196c2 66 40 106 92 106s90-40 92-106c-10 14-22 20-34 22-14-12-34-18-58-18s-44 6-58 18c-12-2-24-8-34-22z"
          fill="#7a5e4d"
          opacity=".26"
        />
        <path
          d="M86 196c2 66 40 106 92 106s90-40 92-106c-10 14-22 20-34 22-14-12-34-18-58-18s-44 6-58 18c-12-2-24-8-34-22z"
          fill="#000"
          filter="url(#av-grain)"
          opacity=".55"
        />
        <path
          d="M140 216c10-8 24-11 38-11s28 3 38 11c-2 6-6 8-12 8-8-4-16-5-26-5s-18 1-26 5c-6 0-10-2-12-8z"
          fill="#5a4437"
          opacity=".2"
        />
      </g>
      {/* Haj. */}
      <path
        d="M88 142c-8-66 28-122 90-124 64-2 100 50 94 122-4-20-10-36-18-46-8-14-22-22-36-24-16-6-28-8-40-8-14 0-28 2-42 8-12 4-24 14-32 26-8 12-14 26-16 46z"
        fill="#2a2421"
      />
      <path
        d="M120 44c18-10 44-14 66-10M150 32c22-4 46 0 62 10M108 62c10-10 24-16 38-18"
        stroke="#4a403b"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity=".7"
      />
      <linearGradient id="av-fadeL" x1="0" x2="1">
        <stop offset="0" stopColor="#4b423d" />
        <stop offset="1" stopColor="#4b423d" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="av-fadeR" x1="1" x2="0">
        <stop offset="0" stopColor="#4b423d" />
        <stop offset="1" stopColor="#4b423d" stopOpacity="0" />
      </linearGradient>
      <path d="M88 100c-6 24-6 48-1 70l14-2c-4-22-2-46 6-70z" fill="url(#av-fadeL)" opacity=".85" />
      <path d="M270 100c6 24 6 48 1 70l-14-2c4-22 2-46-6-70z" fill="url(#av-fadeR)" opacity=".85" />
      {/* Szemöldök. */}
      <path d="M104 139c12-9 34-12 56-7l-1 7c-20-3-38-1-52 6z" fill="#382c26" />
      <path
        className="avatar-brow"
        d="M184 132c20-5 40-5 52 4l-3 7c-12-7-30-7-48-3z"
        fill="#382c26"
      />
      {/* Szemek: keskenyek, a felső szemhéj ráül az íriszre. */}
      <g className="avatar-eye">
        <path d="M117 152c9-6 26-7 35-1-9 5-26 6-35 1z" fill="#efe7df" />
        <clipPath id="av-eyeL">
          <path d="M117 152c9-6 26-7 35-1-9 5-26 6-35 1z" />
        </clipPath>
        <g clipPath="url(#av-eyeL)">
          <circle cx="135" cy="152.5" r="5.4" fill="#5d6a6b" />
          <circle cx="135" cy="152.5" r="2.4" fill="#1c1917" />
        </g>
        <path
          d="M116 152c10-8 28-9 37-1"
          stroke="#2f2622"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M118 146c10-5 24-6 34-1"
          stroke="#cf9475"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity=".7"
        />
      </g>
      <g className="avatar-eye avatar-eye-right">
        <path d="M185 151c9-6 26-6 35 1-9 5-26 5-35-1z" fill="#efe7df" />
        <clipPath id="av-eyeR">
          <path d="M185 151c9-6 26-6 35 1-9 5-26 5-35-1z" />
        </clipPath>
        <g clipPath="url(#av-eyeR)">
          <circle cx="203" cy="152" r="5.4" fill="#5d6a6b" />
          <circle cx="203" cy="152" r="2.4" fill="#1c1917" />
        </g>
        <path
          d="M184 152c10-9 28-9 37 0"
          stroke="#2f2622"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M186 145c10-5 24-5 34 1"
          stroke="#cf9475"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity=".7"
        />
      </g>
      <path
        d="M121 161c8 4 19 5 29 1M188 160c10 4 21 4 29-1"
        stroke="#cf9576"
        strokeWidth="2"
        fill="none"
        opacity=".5"
        strokeLinecap="round"
      />
      <path
        className="avatar-wink"
        d="M185 152c10 5 26 5 35 0"
        stroke="#2f2622"
        strokeWidth="2.8"
        fill="none"
        strokeLinecap="round"
      />
      {/* Orr. */}
      <ellipse cx="178" cy="189" rx="18" ry="11" fill="#e3a586" opacity=".55" />
      <path
        d="M157 186c-5 6-3 13 6 14M199 186c5 6 3 13-6 14"
        stroke="#c08066"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M170 162c-1 8-2 14-4 20"
        stroke="#d59577"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        opacity=".6"
      />
      <ellipse cx="167" cy="199" rx="4.5" ry="2.1" fill="#9c614a" />
      <ellipse cx="189" cy="199" rx="4.5" ry="2.1" fill="#9c614a" />
      <path
        d="M150 204c-8 10-10 20-6 30M206 204c8 10 10 20 6 30"
        stroke="#c88a6c"
        strokeWidth="2"
        fill="none"
        opacity=".35"
        strokeLinecap="round"
      />
      {/* Száj. */}
      <path className="avatar-lip" d="M152 231c14 8 38 8 52 0-14 2-38 2-52 0z" fill="#c27c6d" />
      <path
        className="avatar-mouth"
        d="M146 229c14-3 24-2 32-1 8-1 18-2 32 1"
        stroke="#7a4135"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        className="avatar-smirk"
        d="M148 230c14 3 34 3 46 0 6-1 12-4 16-8"
        stroke="#7a4135"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <g className="avatar-grin">
        <path d="M146 225c12 12 52 12 64 0-4 14-16 20-32 20s-28-6-32-20z" fill="#6e2f27" />
        <path
          d="M150 228c10 6 46 6 56 0-2 6-6 8-10 9-10 2-26 2-36 0-4-1-8-3-10-9z"
          fill="#f6f1ea"
        />
        <path
          d="M142 223c14 6 58 6 72 0"
          stroke="#7a4135"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
