"use client";

import { type RefObject, useEffect, useRef } from "react";

import { type DayCycle, onControl, sunPosition } from "@/lib/day-cycle";
import { stillMotion } from "@/lib/motion-pause";

/** A felhők kis felbontásban számolódnak; lágyak, ezért a nagyítás nem látszik rajtuk. */
const RENDER_SCALE = 0.5;
const FRAME_MS = 1000 / 30;

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

/**
 * Nappali égbolt: gomolyfelhők két mélységben, a nap felőli oldalukon megvilágítva.
 * Az egér körül a felhők szétnyílnak, és a résen melegebb fény süt át.
 */
const FRAGMENT = `
precision highp float;
uniform vec2 view;
uniform float scale;
uniform float time;
uniform float travel;
uniform vec2 gaze;
uniform vec2 pointer;
uniform float presence;
uniform vec2 sun;
uniform float dusk;

float hash(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x * 7.13);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
const mat2 TURN = mat2(1.62, 1.2, -1.2, 1.62);
float fbm(vec2 p) {
  float sum = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += noise(p) * weight;
    p = TURN * p + 17.3;
    weight *= 0.5;
  }
  return sum;
}
// Gömbölyű dudorok: a legközelebbi cellaközéptől mért távolság fordítottja.
float puff(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float nearest = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = vec2(float(x), float(y));
      vec2 seed = vec2(hash(i + cell), hash(i + cell + 57.0));
      vec2 d = cell + 0.15 + seed * 0.7 - f;
      nearest = min(nearest, dot(d, d));
    }
  }
  return 1.0 - sqrt(nearest);
}
// A felhő vastagsága: nagy foltok, rajtuk egyre apróbb gomolyok.
float heap(vec2 p) {
  float mass = fbm(p * 0.75);
  vec2 q = p + 0.12 * vec2(noise(p * 5.0), noise(p * 5.0 + 19.0));
  float bumps = puff(q * 2.3) * 0.55 + puff(q * 5.1 + 3.0) * 0.29 + puff(q * 11.0 + 8.0) * 0.16;
  return mass * 0.68 + bumps * 0.34;
}

// Négy napszak színe között vált: nappal, aranyóra, alkony, éjszaka.
vec3 hour(vec3 day, vec3 gold, vec3 ember, vec3 night) {
  vec3 color = mix(day, gold, smoothstep(0.0, 0.3, dusk));
  color = mix(color, ember, smoothstep(0.28, 0.58, dusk));
  return mix(color, night, smoothstep(0.55, 0.95, dusk));
}

void main() {
  // Képpont a nézet bal felső sarkától, CSS-pixelben.
  vec2 px = vec2(gl_FragCoord.x, view.y * scale - gl_FragCoord.y) / scale;
  float height = px.y / view.y;

  float daylight = 1.0 - smoothstep(0.0, 0.4, dusk);
  float glowing = smoothstep(0.04, 0.3, dusk) * (1.0 - smoothstep(0.55, 0.85, dusk));
  vec3 zenith = hour(vec3(0.815, 0.910, 0.950), vec3(0.470, 0.640, 0.800), vec3(0.185, 0.205, 0.400), vec3(0.030, 0.070, 0.110));
  vec3 horizon = hour(vec3(0.957, 0.975, 0.976), vec3(1.000, 0.810, 0.580), vec3(0.930, 0.450, 0.370), vec3(0.030, 0.065, 0.080));
  vec3 color = mix(zenith, horizon, smoothstep(-0.05, 1.0, height));

  vec2 toSun = px - sun - gaze * 6.0;
  float away = length(toSun);
  vec3 sunColor = hour(vec3(1.0, 0.985, 0.90), vec3(1.0, 0.93, 0.70), vec3(1.0, 0.62, 0.36), vec3(0.8, 0.3, 0.25));
  vec3 haloColor = hour(vec3(1.0, 0.972, 0.89), vec3(1.0, 0.82, 0.50), vec3(1.0, 0.44, 0.28), vec3(0.3, 0.12, 0.2));
  // Nappal puha sarokfény, alkonyatkor az egész égaljat beragyogja.
  color = mix(color, haloColor, 0.72 * exp(-away / (260.0 + glowing * 240.0)) * (daylight + glowing));
  float radius = 30.0 + glowing * 22.0;
  float disc = (1.0 - smoothstep(radius - 2.5, radius + 2.5, away)) * (1.0 - smoothstep(0.7, 0.85, dusk));

  vec2 away2 = px - pointer;
  float near = presence * exp(-dot(away2, away2) / 26000.0);
  vec2 part = away2 / (length(away2) + 40.0) * near * 20.0;

  // Távoli, elnyúlt fátyolfelhők.
  vec2 high = (px - gaze * -10.0 + vec2(time * 3.0, travel * 0.25)) / vec2(620.0, 230.0);
  float veil = smoothstep(0.42, 0.78, fbm(high + 40.0)) * 0.55;
  color = mix(color, hour(vec3(1.0), vec3(1.0, 0.86, 0.70), vec3(0.86, 0.40, 0.46), vec3(0.07, 0.10, 0.15)), veil * (1.0 - near * 0.6));

  // Közeli gomolyfelhők, a nap felé vett második minta adja az árnyékukat.
  vec2 low = (px - part + gaze * 26.0 + vec2(time * 7.0, travel)) / vec2(430.0, 330.0);
  // Nappal kevés és halvány a felhő, a bal oldali szöveg mögött pedig tiszta az ég;
  // az átmenet idejére visszajön a teljes felhőzet.
  float quiet = 1.0 - glowing;
  float open = view.x < 900.0 ? 0.35 : smoothstep(0.42, 0.82, px.x / view.x);
  float presenceOfClouds = mix(1.0, 0.8 * open, quiet);
  float cover = 0.505 + quiet * 0.035 + near * 0.2;
  float depth = heap(low);
  float body = smoothstep(cover, cover + 0.055, depth);
  if (body > 0.001) {
    vec2 lightDir = normalize(sun - px + 0.001);
    // A nap felé lejtő oldal világos, az ellentétes és a vastag alj árnyékos.
    float slope = (depth - heap(low + lightDir * 0.075)) * 5.2;
    float thick = smoothstep(cover + 0.02, cover + 0.3, depth);
    float lit = clamp(0.66 + slope - thick * 0.3, 0.0, 1.0);
    vec3 shaded = hour(vec3(0.765, 0.855, 0.910), vec3(0.690, 0.640, 0.740), vec3(0.290, 0.215, 0.400), vec3(0.035, 0.065, 0.095));
    vec3 bright = hour(vec3(1.0), vec3(1.0, 0.900, 0.760), vec3(1.0, 0.540, 0.430), vec3(0.070, 0.110, 0.150));
    vec3 white = mix(shaded, bright, smoothstep(0.05, 0.85, lit));
    white = mix(white, haloColor, exp(-away / 320.0) * 0.5 * (daylight + glowing));
    color = mix(color, white, body * 0.95 * presenceOfClouds);
  }

  // A résen átsütő fény.
  color = mix(color, vec3(1.0, 0.965, 0.865), near * 0.34 * daylight);

  // A nap a felhőkön is átdereng.
  float core = exp(-away * away / (5200.0 + glowing * 9000.0)) * (daylight + glowing);
  color = mix(color, sunColor, max(disc * 0.92, core * 0.45));

  // Finom szemcse a színsávok ellen.
  color += (hash(gl_FragCoord.xy + 7.0) - 0.5) / 160.0;
  gl_FragColor = vec4(color, 1.0);
}
`;

type Bird = { dx: number; dy: number; phase: number; size: number; pace: number };
type Flock = { x: number; y: number; dir: number; start: number; birds: Bird[] };

const FLOCK_LIFE = 9;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Halvány, felhős égbolt a világos témához; kattintásra madárraj száll fel. WebGL nélkül a CSS-színátmenet marad. */
export function DaySky({ cycle }: { cycle: RefObject<DayCycle> }) {
  const cloudsRef = useRef<HTMLCanvasElement>(null);
  const birdsRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const clouds = cloudsRef.current;
    const birds = birdsRef.current;
    const ctx = birds?.getContext("2d");
    if (!clouds || !birds || !ctx) return;

    const gl = clouds.getContext("webgl", { alpha: false, antialias: false });
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      view: at("view"),
      scale: at("scale"),
      time: at("time"),
      travel: at("travel"),
      gaze: at("gaze"),
      pointer: at("pointer"),
      presence: at("presence"),
      sun: at("sun"),
      dusk: at("dusk"),
    };

    // Rendszerszintű mozgáscsökkentés vagy az oldalon kért szüneteltetés.
    const reducedMotion = stillMotion();
    const pointer = { x: 0, y: 0, active: false, until: Infinity };
    const glide = { x: 0, y: 0, presence: 0 };
    const gaze = { x: 0, y: 0 };
    let flocks: Flock[] = [];
    let birdsDrawn = false;
    let width = 0;
    let height = 0;
    let travel = 0;
    let lastDraw = 0;
    let frame = 0;

    function resize() {
      if (!clouds || !birds || !ctx || !gl) return;
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      clouds.width = Math.round(width * RENDER_SCALE);
      clouds.height = Math.round(height * RENDER_SCALE);
      gl.viewport(0, 0, clouds.width, clouds.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      birds.width = Math.round(width * dpr);
      birds.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
      schedule();
    }

    function draw(now: number) {
      if (!gl) return;
      const sun = sunPosition(cycle.current);
      gl.uniform2f(uniforms.view, width, height);
      gl.uniform1f(uniforms.scale, RENDER_SCALE);
      gl.uniform1f(uniforms.time, reducedMotion.matches ? 40 : 40 + ((now / 1000) % 3600));
      gl.uniform1f(uniforms.travel, travel);
      gl.uniform2f(uniforms.gaze, gaze.x, gaze.y);
      gl.uniform2f(uniforms.pointer, glide.x, glide.y);
      gl.uniform1f(uniforms.presence, glide.presence);
      gl.uniform2f(uniforms.sun, width * sun.x, height * sun.y);
      gl.uniform1f(uniforms.dusk, cycle.current.dusk);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function release(x: number, y: number, now: number) {
      const dir = x > width * 0.6 ? -1 : 1;
      const count = 7 + Math.floor(Math.random() * 5);
      flocks.push({
        x,
        y,
        dir,
        start: now,
        birds: Array.from({ length: count }, (_, i) => {
          // Laza V alak: a vezér mögött két szárnyban követik egymást.
          const row = Math.ceil(i / 2);
          const side = i % 2 === 0 ? 1 : -1;
          return {
            dx: -row * (17 + Math.random() * 7),
            dy: side * row * (9 + Math.random() * 5),
            phase: Math.random() * 6.283,
            size: 5 + Math.random() * 2.6,
            pace: 7 + Math.random() * 2.5,
          };
        }),
      });
    }

    function drawBirds(now: number) {
      if (!ctx) return;
      if (flocks.length === 0 && !birdsDrawn) return;
      ctx.clearRect(0, 0, width, height);
      birdsDrawn = flocks.length > 0;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgb(32 56 74)";
      for (const flock of flocks) {
        const age = (now - flock.start) / 1000;
        const fade = Math.min(1, age * 2.2) * Math.min(1, (FLOCK_LIFE - age) / 2);
        // Induláskor gyorsabban emelkednek, közben szétterülnek, és távolodva kisebbek lesznek.
        const spread = 0.25 + 0.75 * (1 - Math.exp(-age * 1.1));
        const depth = 1 - Math.min(0.45, age * 0.05);
        const cx = flock.x + flock.dir * (age * 62 + 34 * (1 - Math.exp(-age)));
        const cy = flock.y - age * 23 - 46 * (1 - Math.exp(-age * 1.2));
        for (const bird of flock.birds) {
          const x = cx + flock.dir * bird.dx * spread * depth;
          const y = cy + bird.dy * spread * depth + Math.sin(age * 1.3 + bird.phase) * 4;
          // Néhány csapás után siklanak.
          const glideMix = 0.35 + 0.65 * Math.max(0, Math.sin(age * 0.9 + bird.phase));
          const flap = Math.sin(age * bird.pace + bird.phase) * glideMix;
          const wing = bird.size * depth;
          const tip = -wing * (0.28 + flap * 0.62);
          ctx.globalAlpha = Math.max(0, fade) * 0.62;
          ctx.lineWidth = 1.35 * depth;
          ctx.beginPath();
          ctx.moveTo(x - wing, y + tip);
          ctx.quadraticCurveTo(x - wing * 0.42, y + tip * 0.9 - wing * 0.2, x, y);
          ctx.quadraticCurveTo(x + wing * 0.42, y + tip * 0.9 - wing * 0.2, x + wing, y + tip);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now: number) {
      frame = 0;
      if (reducedMotion.matches || document.hidden) return;
      schedule();
      // Az átmenet alatt minden képkocka számít, nyugalomban elég a fele.
      if (!cycle.current.running && now - lastDraw < FRAME_MS - 4) return;
      lastDraw = now;
      if (now > pointer.until) pointer.active = false;

      const goalX = pointer.active ? (pointer.x / width) * 2 - 1 : 0;
      const goalY = pointer.active ? (pointer.y / height) * 2 - 1 : 0;
      gaze.x += (goalX - gaze.x) * 0.07;
      gaze.y += (goalY - gaze.y) * 0.07;
      if (pointer.active) {
        glide.x += (pointer.x - glide.x) * 0.13;
        glide.y += (pointer.y - glide.y) * 0.13;
      }
      glide.presence += ((pointer.active ? 1 : 0) - glide.presence) * 0.07;

      flocks = flocks.filter((flock) => now - flock.start < FLOCK_LIFE * 1000);
      draw(now);
      drawBirds(now);
    }

    function schedule() {
      if (!frame && !reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function onScroll() {
      if (reducedMotion.matches) return;
      travel = window.scrollY * 0.12;
    }

    function wake(event: PointerEvent, until: number) {
      if (!pointer.active && glide.presence < 0.05) {
        glide.x = event.clientX;
        glide.y = event.clientY;
      }
      Object.assign(pointer, { x: event.clientX, y: event.clientY, active: true, until });
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "touch") wake(event, Infinity);
    }

    function onPointerDown(event: PointerEvent) {
      if (reducedMotion.matches) return;
      const now = performance.now();
      if (flocks.length < 3 && !onControl(event)) release(event.clientX, event.clientY, now);
      if (event.pointerType === "touch") wake(event, now + 2600);
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onMotionChange() {
      flocks = [];
      pointer.active = false;
      glide.presence = 0;
      travel = 0;
      drawBirds(performance.now());
      resize();
    }

    onScroll();
    resize();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", schedule);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [cycle]);

  return (
    <div className="absolute inset-0 bg-linear-to-b from-[#d0e8f2] to-[#f4f9f9]">
      <canvas ref={cloudsRef} className="absolute inset-0 size-full" />
      <canvas ref={birdsRef} className="absolute inset-0 size-full" />
    </div>
  );
}
