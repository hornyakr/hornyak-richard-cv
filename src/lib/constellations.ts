/**
 * Valódi csillagképek a háttérhez: rektaszcenzió (óra), deklináció (fok), látszó fényesség.
 * A vetítés a csillagkép közepére állított érintősík, ezért az alakjuk az égen láthatóval egyezik.
 */

export type StarTone = "blue" | "white" | "gold";

type CatalogStar = readonly [ra: number, dec: number, magnitude: number, tone?: StarTone];

type Constellation = {
  name: { hu: string; en: string };
  /** A középpont helye a háttérmező arányában, és a csillagkép átmérője képpontban. */
  place: { x: number; y: number; size: number };
  stars: readonly CatalogStar[];
  lines: readonly (readonly [number, number])[];
};

export type ProjectedStar = { x: number; y: number; magnitude: number; tone: StarTone };

export const constellations: readonly Constellation[] = [
  {
    name: { hu: "Nagy Göncöl", en: "The Plough" },
    place: { x: 0.45, y: 0.135, size: 250 },
    stars: [
      [11.062, 61.75, 1.8, "gold"],
      [11.031, 56.38, 2.4],
      [11.897, 53.69, 2.4],
      [12.257, 57.03, 3.3],
      [12.9, 55.96, 1.8, "blue"],
      [13.399, 54.93, 2.2],
      [13.792, 49.31, 1.9, "blue"],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    name: { hu: "Cassiopeia", en: "Cassiopeia" },
    place: { x: 0.91, y: 0.1, size: 170 },
    stars: [
      [0.153, 59.15, 2.3],
      [0.675, 56.54, 2.2, "gold"],
      [0.945, 60.72, 2.5, "blue"],
      [1.43, 60.24, 2.7],
      [1.907, 63.67, 3.4, "blue"],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    name: { hu: "Lant", en: "Lyra" },
    place: { x: 0.06, y: 0.31, size: 130 },
    stars: [
      [18.616, 38.78, 0, "blue"],
      [18.746, 37.61, 4.3],
      [18.835, 33.36, 3.5, "blue"],
      [18.982, 32.69, 3.2, "blue"],
      [18.908, 36.9, 4.3, "gold"],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
    ],
  },
  {
    name: { hu: "Hattyú", en: "Cygnus" },
    place: { x: 0.54, y: 0.46, size: 300 },
    stars: [
      [20.69, 45.28, 1.25, "blue"],
      [20.37, 40.26, 2.2],
      [20.77, 33.97, 2.5, "gold"],
      [19.75, 45.13, 2.9, "blue"],
      [19.938, 35.08, 3.9, "gold"],
      [19.512, 27.96, 3.1, "gold"],
    ],
    lines: [
      [0, 1],
      [1, 4],
      [4, 5],
      [3, 1],
      [1, 2],
    ],
  },
  {
    name: { hu: "Oroszlán", en: "Leo" },
    place: { x: 0.16, y: 0.67, size: 290 },
    stars: [
      [10.14, 11.97, 1.4, "blue"],
      [10.122, 16.76, 3.5],
      [10.333, 19.84, 2, "gold"],
      [10.278, 23.42, 3.4],
      [9.879, 26, 3.9, "gold"],
      [9.764, 23.77, 3, "gold"],
      [11.235, 20.52, 2.6],
      [11.818, 14.57, 2.1],
      [11.237, 15.43, 3.3],
    ],
    lines: [
      [5, 4],
      [4, 3],
      [3, 2],
      [2, 1],
      [1, 0],
      [2, 6],
      [6, 7],
      [7, 8],
      [8, 0],
      [6, 8],
    ],
  },
  {
    name: { hu: "Orion", en: "Orion" },
    place: { x: 0.84, y: 0.81, size: 330 },
    stars: [
      [5.919, 7.41, 0.5, "gold"],
      [5.419, 6.35, 1.6, "blue"],
      [5.533, -0.3, 2.2, "blue"],
      [5.604, -1.2, 1.7, "blue"],
      [5.679, -1.94, 1.8, "blue"],
      [5.242, -8.2, 0.1, "blue"],
      [5.796, -9.67, 2.1, "blue"],
      [5.585, 9.93, 3.4],
    ],
    lines: [
      [7, 0],
      [7, 1],
      [0, 4],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
    ],
  },
];

const RAD = Math.PI / 180;

/** Érintősíkra vetített csillagok a középpont körül; a nagyobbik kiterjedés `size` képpont. */
export function project(stars: readonly CatalogStar[], size: number): ProjectedStar[] {
  const ra0 = (stars.reduce((sum, [ra]) => sum + ra, 0) / stars.length) * 15 * RAD;
  const dec0 = (stars.reduce((sum, [, dec]) => sum + dec, 0) / stars.length) * RAD;

  const flat = stars.map(([ra, dec, magnitude, tone = "white"]) => {
    const a = ra * 15 * RAD - ra0;
    const d = dec * RAD;
    const c = Math.sin(dec0) * Math.sin(d) + Math.cos(dec0) * Math.cos(d) * Math.cos(a);
    return {
      // Az égre felnézve kelet balra esik.
      x: (-Math.cos(d) * Math.sin(a)) / c,
      y: -(Math.cos(dec0) * Math.sin(d) - Math.sin(dec0) * Math.cos(d) * Math.cos(a)) / c,
      magnitude,
      tone,
    };
  });

  const xs = flat.map((star) => star.x);
  const ys = flat.map((star) => star.y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = size / Math.max(right - left, bottom - top);
  return flat.map((star) => ({
    ...star,
    x: (star.x - (left + right) / 2) * scale,
    y: (star.y - (top + bottom) / 2) * scale,
  }));
}
