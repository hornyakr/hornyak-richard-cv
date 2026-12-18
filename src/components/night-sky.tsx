"use client";

import { useEffect, useRef } from "react";

import { useContent } from "@/components/content-provider";
import { constellations, project, type ProjectedStar, type StarTone } from "@/lib/constellations";
import { onControl } from "@/lib/day-cycle";
import { stillMotion } from "@/lib/motion-pause";

/** Ennyivel nyúlnak túl a rétegek a nézeten, hogy az egérkövetés alatt se látsszon a szélük (px). */
const BLEED = 48;
/**
 * A rétegek mélysége: `drift` az egérrel ellentétes legnagyobb elmozdulás, `travel` a teljes
 * oldal végiggörgetése alatt megtett út (px). A közelebbi réteg többet mozog.
 */
const FAR = { drift: 8, travel: 70 };
const MID = { drift: 20, travel: 200 };
const NEAR = { drift: 38, travel: 620 };
/** Ekkora távolságon belül ébrednek fel a csillagok és a csillagképek (px). */
const REACH = 190;
/** Görgetés közben az élő réteg nem rajzolódik újra, csak a CSS-eltolás változik (ms). */
const SCROLL_REST = 140;
const FRAME_MS = 1000 / 40;
const METEOR_LIFE = 1.1;

type LiveStar = {
  x: number;
  y: number;
  radius: number;
  tone: StarTone;
  phase: number;
  speed: number;
  wake: number;
};
type Figure = {
  name: string;
  stars: LiveStar[];
  lines: { from: LiveStar; to: LiveStar }[];
  labelX: number;
  labelY: number;
  progress: number;
};
type Meteor = { x: number; y: number; angle: number; length: number; start: number };

const TONES: Record<StarTone, string> = {
  blue: "176 208 255",
  white: "240 246 255",
  gold: "255 221 176",
};
const LINE = "140 222 212";
const LABEL = "178 224 218";

/** Ismételhető véletlen: az égbolt minden látogatáskor ugyanaz. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function makeNoise(random: () => number) {
  const size = 64;
  const grid = Float32Array.from({ length: size * size }, random);
  const at = (x: number, y: number) => grid[(y & (size - 1)) * size + (x & (size - 1))] ?? 0;
  const single = (x: number, y: number) => {
    const [ix, iy] = [Math.floor(x), Math.floor(y)];
    const [fx, fy] = [smooth(x - ix), smooth(y - iy)];
    const top = at(ix, iy) * (1 - fx) + at(ix + 1, iy) * fx;
    const bottom = at(ix, iy + 1) * (1 - fx) + at(ix + 1, iy + 1) * fx;
    return top * (1 - fy) + bottom * fy;
  };
  // Minden oktáv elforgatva: így a rács vízszintes és függőleges élei nem látszanak a felhőkben.
  const fractal = (x: number, y: number) => {
    let [u, v, sum, weight] = [x, y, 0, 0.5];
    for (let octave = 0; octave < 5; octave += 1) {
      sum += single(u, v) * weight;
      [u, v] = [u * 1.62 - v * 1.2 + 17, u * 1.2 + v * 1.62 + 5];
      weight *= 0.5;
    }
    return sum * 1.03;
  };
  // A mezőt önmagával torzítjuk: gomolygó, szálas szerkezet lesz belőle.
  return (x: number, y: number) =>
    fractal(
      x + (single(x * 1.3 + 9, y * 1.3 + 31) - 0.5) * 1.5,
      y + (single(x * 1.3 + 47, y * 1.3 + 3) - 0.5) * 1.5,
    );
}

/** A Tejút tengelyétől mért előjeles távolság (0 = közép), a sáv átlósan fut. */
function bandDistance(x: number, y: number, width: number, height: number) {
  const angle = -0.62;
  const dx = x - width * 0.62;
  const dy = y - height * 0.42;
  return (
    (-Math.sin(angle) * dx + Math.cos(angle) * dy + Math.sin(dx / 340) * 26) /
    Math.max(170, Math.min(width, height) * 0.24)
  );
}

/** A Tejút derengése: kis felbontásban számolt zaj, finom szemcsével a sávosodás ellen. */
function paintMilkyWay(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const step = 4;
  const w = Math.ceil(width / step);
  const h = Math.ceil(height / step);
  const tile = document.createElement("canvas");
  tile.width = w;
  tile.height = h;
  const tileCtx = tile.getContext("2d");
  if (!tileCtx) return;
  const image = tileCtx.createImageData(w, h);
  const random = seeded(11);
  const noise = makeNoise(random);

  for (let py = 0; py < h; py += 1) {
    for (let px = 0; px < w; px += 1) {
      const x = px * step;
      const y = py * step;
      const d = bandDistance(x, y, width, height);
      const cloud = noise(x / 150, y / 150);
      const dust = noise(x / 95 + 50, y / 95 + 50);
      const halo = Math.exp(-d * d * 0.9);
      const core = Math.exp(-d * d * 5);
      // Sötét porsávok a fényes mag mentén, mint a valódi Tejúton.
      const lane = smooth(clamp((dust - 0.42) * 3.6)) * Math.exp(-((d - 0.08) ** 2) * 9);
      const light = (halo * 0.34 + core * 0.62) * clamp(cloud * 1.9 - 0.42) * (1 - lane * 0.78);
      const warm = core * clamp(cloud * 1.5 - 0.35);
      const rose = halo * clamp(noise(x / 210 + 90, y / 210) * 2.4 - 1.25);
      const i = (py * w + px) * 4;
      image.data[i] = 96 + warm * 116 + rose * 70;
      image.data[i + 1] = 148 + warm * 46 - rose * 34;
      image.data[i + 2] = 190 - warm * 16 + rose * 14;
      image.data[i + 3] = clamp(light * 92 + rose * 9 + (random() - 0.5) * 2.4, 0, 120);
    }
  }
  tileCtx.putImageData(image, 0, 0);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(tile, 0, 0, w * step, h * step);
}

function paintStaticStars(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  layer: "far" | "mid",
) {
  const random = seeded(layer === "far" ? 101 : 202);
  const far = layer === "far";
  const count = Math.round((width * height) / (far ? 620 : 5200));
  const pickTone = (): StarTone => {
    const roll = random();
    return roll < 0.3 ? "blue" : roll < 0.86 ? "white" : "gold";
  };
  for (let i = 0; i < count; i += 1) {
    const x = random() * width;
    const y = random() * height;
    // A halvány csillagok a Tejút felé sűrűsödnek.
    const density = 0.26 + 0.74 * Math.exp(-(bandDistance(x, y, width, height) ** 2) * 1.5);
    if (far && random() > density) continue;
    const bright = random() ** (far ? 3.2 : 2);
    const radius = far ? 0.35 + bright * 0.5 : 0.55 + bright * 0.65;
    const alpha = far ? 0.16 + bright * 0.5 : 0.38 + bright * 0.5;
    ctx.fillStyle = `rgb(${TONES[pickTone()]} / ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Előre kirajzolt fényudvar színenként: rajzoláskor csak képet kell másolni. */
function makeGlow(color: string) {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgb(${color} / 0.9)`);
  gradient.addColorStop(0.12, `rgb(${color} / 0.42)`);
  gradient.addColorStop(0.35, `rgb(${color} / 0.11)`);
  gradient.addColorStop(1, `rgb(${color} / 0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Csillagos égbolt a tartalom mögött. Három mélységi réteg mozdul el az egérrel ellentétesen,
 * mintha körülnéznénk; az egér közelében felfénylenek a csillagok és kirajzolódnak a csillagképek.
 * Kattintásra hullócsillag indul. Csökkentett mozgásnál álló égbolt.
 */
export function NightSky() {
  const { locale } = useContent().cv;
  const farRef = useRef<HTMLCanvasElement>(null);
  const midRef = useRef<HTMLCanvasElement>(null);
  const nearRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const far = farRef.current;
    const mid = midRef.current;
    const near = nearRef.current;
    const light = lightRef.current;
    const ctx = near?.getContext("2d");
    if (!far || !mid || !near || !light || !ctx) return;
    const sky = { far, mid, near, light, ctx };

    // Rendszerszintű mozgáscsökkentés vagy az oldalon kért szüneteltetés.
    const reducedMotion = stillMotion();
    const labelFont = `500 11px ${getComputedStyle(document.documentElement).getPropertyValue("--font-code") || "monospace"}, monospace`;
    // Az egér helye a nézetben, és a rugóval követő „tekintet” (−1 … 1).
    const pointer = { x: 0, y: 0, active: false, until: Infinity };
    const gaze = { x: 0, y: 0 };
    const glide = { x: 0, y: 0, alpha: 0 };
    let glows: Record<StarTone, HTMLCanvasElement>;
    let stars: LiveStar[] = [];
    let figures: Figure[] = [];
    let meteors: Meteor[] = [];
    let viewWidth = 0;
    let viewHeight = 0;
    let fieldHeight = 0;
    let progress = 0;
    let nearY = 0;
    let lastScroll = 0;
    let lastDraw = 0;
    let frame = 0;

    function size(canvas: HTMLCanvasElement, height: number, maxDpr = 2) {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const width = viewWidth + BLEED * 2;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const target = canvas.getContext("2d");
      target?.setTransform(dpr, 0, 0, dpr, 0, 0);
      return target;
    }

    function liveStar(x: number, y: number, radius: number, tone: StarTone, random: () => number) {
      return { x, y, radius, tone, phase: random() * 6.283, speed: 0.5 + random() * 1.3, wake: 0 };
    }

    function build() {
      glows = {
        blue: makeGlow(TONES.blue),
        white: makeGlow(TONES.white),
        gold: makeGlow(TONES.gold),
      };
      viewWidth = document.documentElement.clientWidth;
      viewHeight = window.innerHeight;
      const width = viewWidth + BLEED * 2;

      const farHeight = viewHeight + BLEED * 2 + FAR.travel;
      const farCtx = size(sky.far, farHeight);
      if (farCtx) {
        paintMilkyWay(farCtx, width, farHeight);
        paintStaticStars(farCtx, width, farHeight, "far");
      }
      const midHeight = viewHeight + BLEED * 2 + MID.travel;
      const midCtx = size(sky.mid, midHeight);
      if (midCtx) paintStaticStars(midCtx, width, midHeight, "mid");

      fieldHeight = viewHeight + BLEED * 2 + NEAR.travel;
      size(sky.near, fieldHeight);

      const random = seeded(303);
      stars = Array.from({ length: Math.round((width * fieldHeight) / 21000) }, () => {
        const roll = random();
        const tone: StarTone = roll < 0.35 ? "blue" : roll < 0.8 ? "white" : "gold";
        return liveStar(
          random() * width,
          random() * fieldHeight,
          0.7 + random() ** 4 * 1.1,
          tone,
          random,
        );
      });

      // A nyitószöveg mögött nincs fényes csillag, mert ékezetnek látszana.
      const textRight = BLEED + viewWidth * (viewWidth < 1024 ? 1 : 0.54);
      stars = stars.filter(
        (star) =>
          star.x > textRight ||
          star.y < BLEED + viewHeight * 0.14 ||
          star.y > BLEED + viewHeight * 0.68,
      );

      const scale = clamp(viewWidth / 1280, 0.62, 1.15);
      figures = constellations.map(({ name, place, stars: catalog, lines }) => {
        const points: ProjectedStar[] = project(catalog, place.size * scale);
        const half = Math.max(...points.map((point) => Math.abs(point.x))) + 24;
        const cx = clamp(place.x * width, BLEED + half, width - BLEED - half);
        const cy = place.y * fieldHeight;
        const own = points.map((point) =>
          liveStar(
            cx + point.x,
            cy + point.y,
            clamp(2.5 - point.magnitude * 0.36, 0.95, 2.5),
            point.tone,
            random,
          ),
        );
        return {
          name: name[locale].toLocaleUpperCase(locale),
          stars: own,
          lines: lines.flatMap(([a, b]) => {
            const from = own[a];
            const to = own[b];
            return from && to ? [{ from, to }] : [];
          }),
          labelX: cx,
          labelY: Math.max(...own.map((star) => star.y)) + 26,
          progress: 0,
        };
      });
      measureScroll();
      place();
      draw(performance.now());
      schedule();
    }

    function measureScroll() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progress = range > 0 ? clamp(window.scrollY / range) : 0;
    }

    /** A rétegek helye. Csak transzform változik, ezt a böngésző újrarajzolás nélkül mozgatja. */
    function place() {
      const shift = (layer: { drift: number; travel: number }) =>
        `translate3d(${-gaze.x * layer.drift}px, ${-gaze.y * layer.drift - progress * layer.travel}px, 0)`;
      sky.far.style.transform = shift(FAR);
      sky.mid.style.transform = shift(MID);
      sky.near.style.transform = shift(NEAR);
      nearY = -gaze.y * NEAR.drift - progress * NEAR.travel;
      sky.light.style.transform = `translate3d(${glide.x}px, ${glide.y}px, 0)`;
      sky.light.style.opacity = String(glide.alpha);
    }

    function drawStar(star: LiveStar, time: number, boost: number) {
      const c = sky.ctx;
      const twinkle = reducedMotion.matches
        ? 0.8
        : 0.72 +
          0.2 * Math.sin(time * star.speed + star.phase) +
          0.08 * Math.sin(time * star.speed * 2.7 + star.phase * 3);
      const lift = Math.max(star.wake, boost);
      const radius = star.radius * (1 + lift * 0.45);
      const glow = radius * (7 + lift * 7);
      c.globalAlpha = clamp(twinkle * (0.62 + lift * 0.38));
      c.drawImage(glows[star.tone], star.x - glow, star.y - glow, glow * 2, glow * 2);
      c.globalAlpha = clamp(twinkle * 0.9 + lift * 0.4);
      c.fillStyle = `rgb(${TONES[star.tone]})`;
      c.beginPath();
      c.arc(star.x, star.y, radius * 0.8, 0, Math.PI * 2);
      c.fill();

      // A legfényesebbek finom fénykeresztet kapnak, mint távcsőben.
      if (star.radius > 1.75) {
        const arm = radius * (4.5 + lift * 6) * (0.8 + twinkle * 0.3);
        c.globalAlpha = 0.16 + lift * 0.34;
        c.strokeStyle = `rgb(${TONES[star.tone]})`;
        c.lineWidth = 0.6;
        c.beginPath();
        c.moveTo(star.x - arm, star.y);
        c.lineTo(star.x + arm, star.y);
        c.moveTo(star.x, star.y - arm);
        c.lineTo(star.x, star.y + arm);
        c.stroke();
      }
    }

    function drawFigure(figure: Figure, time: number) {
      const c = sky.ctx;
      const eased = smooth(figure.progress);
      c.lineCap = "round";
      c.lineWidth = 1;
      c.strokeStyle = `rgb(${LINE})`;
      figure.lines.forEach(({ from, to }, index) => {
        const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
        const gap = Math.min(7, length * 0.2);
        const ux = (to.x - from.x) / length;
        const uy = (to.y - from.y) / length;
        const x0 = from.x + ux * gap;
        const y0 = from.y + uy * gap;
        const span = length - gap * 2;
        // Halvány vázlat mindig látszik, így fel lehet fedezni.
        c.globalAlpha = 0.1;
        c.beginPath();
        c.moveTo(x0, y0);
        c.lineTo(x0 + ux * span, y0 + uy * span);
        c.stroke();
        // A vonalak egymás után futnak ki csillagtól csillagig.
        const own = clamp(eased * (figure.lines.length * 0.45 + 1) - index * 0.45);
        if (own <= 0) return;
        c.globalAlpha = 0.62 * own;
        c.beginPath();
        c.moveTo(x0, y0);
        c.lineTo(x0 + ux * span * own, y0 + uy * span * own);
        c.stroke();
      });
      for (const star of figure.stars) drawStar(star, time, eased * 0.8);
      const labelAlpha = clamp((eased - 0.55) / 0.45);
      if (labelAlpha > 0) {
        c.globalAlpha = labelAlpha * 0.85;
        c.fillStyle = `rgb(${LABEL})`;
        c.font = labelFont;
        c.letterSpacing = "3px";
        c.textAlign = "center";
        c.fillText(figure.name, figure.labelX, figure.labelY);
      }
    }

    function drawMeteor(meteor: Meteor, now: number) {
      const c = sky.ctx;
      const age = (now - meteor.start) / 1000 / METEOR_LIFE;
      if (age < 0 || age > 1) return;
      const head = meteor.length * (1 - (1 - age) ** 2);
      const tail = Math.min(head, 170) * (1 - age * 0.5);
      const hx = meteor.x + Math.cos(meteor.angle) * head;
      const hy = meteor.y + Math.sin(meteor.angle) * head;
      const tx = hx - Math.cos(meteor.angle) * tail;
      const ty = hy - Math.sin(meteor.angle) * tail;
      const fade = Math.sin(Math.PI * Math.min(1, age * 1.02)) ** 0.7;
      const gradient = c.createLinearGradient(tx, ty, hx, hy);
      const color = TONES.white;
      gradient.addColorStop(0, `rgb(${color} / 0)`);
      gradient.addColorStop(1, `rgb(${color} / 0.95)`);
      c.globalAlpha = fade;
      c.strokeStyle = gradient;
      c.lineWidth = 1.6;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(tx, ty);
      c.lineTo(hx, hy);
      c.stroke();
      c.drawImage(glows.white, hx - 14, hy - 14, 28, 28);
    }

    function draw(now: number) {
      const c = sky.ctx;
      const time = now / 1000;
      const top = -nearY;
      c.clearRect(0, top - BLEED, viewWidth + BLEED * 2, viewHeight + BLEED * 3);
      const visible = (y: number, margin: number) =>
        y > top - margin && y < top + viewHeight + BLEED * 2 + margin;

      // Az egér helye az élő réteg saját koordinátáiban.
      const px = pointer.x + BLEED + gaze.x * NEAR.drift;
      const py = pointer.y + BLEED - nearY;
      const wakeOf = (star: LiveStar) =>
        pointer.active ? smooth(clamp(1 - Math.hypot(star.x - px, star.y - py) / REACH)) : 0;

      for (const star of stars) {
        star.wake += (wakeOf(star) - star.wake) * 0.14;
        if (visible(star.y, 20)) drawStar(star, time, 0);
      }
      for (const figure of figures) {
        const closest = Math.min(
          ...figure.stars.map((star) => Math.hypot(star.x - px, star.y - py)),
        );
        const goal = pointer.active && closest < REACH * 0.75 ? 1 : 0;
        const pace = goal ? 0.032 : 0.02;
        figure.progress = clamp(figure.progress + clamp(goal - figure.progress, -pace, pace));
        for (const star of figure.stars) star.wake += (wakeOf(star) - star.wake) * 0.14;
        if (visible(figure.labelY, 420)) drawFigure(figure, time);
      }
      for (const meteor of meteors) drawMeteor(meteor, now);
      c.globalAlpha = 1;
    }

    function launch(x: number, y: number, now: number) {
      const angle = 0.42 + Math.random() * 0.35;
      meteors.push({
        x: x + BLEED,
        y: y + BLEED - nearY,
        angle: Math.random() < 0.5 ? angle : Math.PI - angle,
        length: 320 + Math.random() * 260,
        start: now,
      });
    }

    function tick(now: number) {
      frame = 0;
      if (reducedMotion.matches || document.hidden) return;
      if (now > pointer.until) pointer.active = false;

      // Lassú, lágy követés: a tekintet úszik az egér után.
      const goalX = pointer.active ? (pointer.x / viewWidth) * 2 - 1 : 0;
      const goalY = pointer.active ? (pointer.y / viewHeight) * 2 - 1 : 0;
      gaze.x += (goalX - gaze.x) * 0.045;
      gaze.y += (goalY - gaze.y) * 0.045;
      if (pointer.active) {
        glide.x += (pointer.x - glide.x) * 0.09;
        glide.y += (pointer.y - glide.y) * 0.09;
      }
      glide.alpha += ((pointer.active ? 1 : 0) - glide.alpha) * 0.06;
      place();

      meteors = meteors.filter((meteor) => now - meteor.start < METEOR_LIFE * 1000);
      if (now - lastScroll > SCROLL_REST && now - lastDraw > FRAME_MS - 4) {
        lastDraw = now;
        draw(now);
      }
      schedule();
    }

    function schedule() {
      if (!frame && !reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function onScroll() {
      if (reducedMotion.matches) return;
      lastScroll = performance.now();
      measureScroll();
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      if (!pointer.active && glide.alpha < 0.05) {
        glide.x = event.clientX;
        glide.y = event.clientY;
      }
      Object.assign(pointer, {
        x: event.clientX,
        y: event.clientY,
        active: true,
        until: Infinity,
      });
    }

    function onPointerDown(event: PointerEvent) {
      if (reducedMotion.matches) return;
      const now = performance.now();
      if (meteors.length < 4 && !onControl(event)) launch(event.clientX, event.clientY, now);
      // Érintésnél a koppintás helyén ébred fel az ég néhány másodpercre.
      if (event.pointerType === "touch") {
        Object.assign(pointer, {
          x: event.clientX,
          y: event.clientY,
          active: true,
          until: now + 3200,
        });
      }
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    let resizeTimer = 0;
    function onResize() {
      // Mobilon a címsor el-eltűnése csak a magasságot változtatja; azért nem építjük újra az eget.
      const sameWidth = document.documentElement.clientWidth === viewWidth;
      if (sameWidth && Math.abs(window.innerHeight - viewHeight) < 120) return;
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 120);
    }

    function onMotionChange() {
      Object.assign(pointer, { active: false });
      Object.assign(gaze, { x: 0, y: 0 });
      glide.alpha = 0;
      build();
    }

    build();

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", schedule);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [locale]);

  const layer = "absolute -top-12 -left-12 max-w-none will-change-transform";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_90%_at_70%_0%,#0b1b2b_0%,#07131b_45%,var(--bg)_100%)]">
      <canvas ref={farRef} className={layer} />
      <div
        ref={lightRef}
        className="glow-spot absolute -top-80 -left-80 size-[40rem] opacity-0 will-change-transform [--glow-strength:11%]"
      />
      <canvas ref={midRef} className={layer} />
      <canvas ref={nearRef} className={layer} />
    </div>
  );
}
