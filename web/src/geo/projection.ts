// The Equal Earth projection (Šavrič, Patterson and Jenny, 2018), an equal-area map of the world,
// shared by the script that draws the countries (scripts/world-map.ts) and the page, which places
// the capitals with it. The world map's frame comes from the drawn countries (the `frame` of
// world-110m.json).

const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;

/** Longitude and latitude in degrees to the projection's own units (x within ±2.71, y within ±1.32, north up). */
export function equalEarth(lon: number, lat: number): [number, number] {
  const l = (lon * Math.PI) / 180;
  const p = (lat * Math.PI) / 180;
  const t = Math.asin(M * Math.sin(p));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  const x = (2 * Math.sqrt(3) * l * Math.cos(t)) / (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1));
  const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [x, y];
}

/** The frame the countries are drawn in: units per projection unit, and the top left corner. */
export type Frame = { scale: number; left: number; top: number; width: number; height: number };

/** A point in the frame's pixels, y down. */
export function toFrame(frame: Frame, lon: number, lat: number): [number, number] {
  const [x, y] = equalEarth(lon, lat);
  return [(x - frame.left) * frame.scale, (frame.top - y) * frame.scale];
}
