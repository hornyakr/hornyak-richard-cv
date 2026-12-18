/** A napszak állása: 0 = nappal, 1 = éjszaka; közte alkony vagy hajnal. */
export type DayCycle = {
  dusk: number;
  /** Merre jár a nap: napnyugtakor jobbra bukik le, napkeltekor balról emelkedik. */
  path: "set" | "rise";
  running: boolean;
};

export const CYCLE_MS = 2000;

const bezier = (a: number, b: number, c: number, t: number) =>
  (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;

/**
 * A nap helye a nézet arányában. Nappal a jobb felső sarkon kívül áll, csak a fénye látszik;
 * a korongja az átmenet alatt úszik végig az égen.
 */
export function sunPosition({ dusk, path }: DayCycle) {
  const t = Math.min(1, dusk / 0.74);
  return path === "set"
    ? { x: bezier(0.97, 0.94, 0.74, t), y: bezier(-0.12, 0.3, 1.12, t) }
    : { x: bezier(0.97, 0.42, 0.16, t), y: bezier(-0.12, 0.02, 1.12, t) };
}

/** Gombra vagy linkre kattintva nem indul madárraj vagy hullócsillag. */
export function onControl(event: Event) {
  return event.target instanceof Element && event.target.closest("a, button, input") !== null;
}
