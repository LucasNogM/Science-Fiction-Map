// The map's logo (docs/visual-system.md, "Logo"): a galaxy of two arms, each a turn and a half,
// tapering out of a bright core in a halo, in paper. Large, the arms wind a turn and a half; for
// 32 px and less a cut of its own winds them less and draws them thicker, so that they stay a pixel
// and a half wide; as the favicon that cut sits on a dark rounded tile, which holds on a light tab
// and on a dark one.

export const LOGO_INK = "#ece3d0";
const TILE = "#121a23";

/** A spiral arm as a closed path: a band along a radius growing with the angle, narrowing to its tip. */
function arm(c: number, r0: number, rN: number, w0: number, rot: number, turn: number, digits: number): string {
  const k = 10 ** digits;
  const q = (v: number) => Math.round(v * k) / k;
  const n = Math.ceil(48 * Math.max(1, turn / Math.PI));
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = rot + t * turn;
    const r = r0 + (rN - r0) * t ** 0.92;
    pts.push([c + r * Math.cos(a), c + r * Math.sin(a), w0 * (1 - t) ** 0.8 + w0 * 0.04]);
  }
  const left: string[] = [];
  const right: string[] = [];
  pts.forEach(([x, y, w], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)]!;
    const [bx, by] = pts[Math.min(n, i + 1)]!;
    const tx = bx - ax;
    const ty = by - ay;
    const len = Math.hypot(tx, ty) || 1;
    left.push(`${q(x - ((ty / len) * w) / 2)} ${q(y + ((tx / len) * w) / 2)}`);
    right.push(`${q(x + ((ty / len) * w) / 2)} ${q(y - ((tx / len) * w) / 2)}`);
  });
  return `M${[...left, ...right.reverse()].join("L")}Z`;
}

export type LogoShape = { box: number; arms: string[]; core: number; halo: number };

/** The logo at large sizes, in a box of 100. */
export const LOGO_LARGE: LogoShape = { box: 100, arms: [0, Math.PI].map((rot) => arm(50, 6, 47, 9, rot, 3 * Math.PI, 1)), core: 7.5, halo: 13 };
/** The cut for 32 px and less, in a box of 16: fewer turns, thicker arms, no halo. */
export const LOGO_SMALL: LogoShape = { box: 16, arms: [0, Math.PI].map((rot) => arm(8, 0.96, 7.2, 2.4, rot, 2.3 * Math.PI, 2)), core: 1.6, halo: 0 };

/** The logo's shapes as SVG markup, in its box. */
export function logoMarkup(shape: LogoShape, ink = LOGO_INK): string {
  const c = shape.box / 2;
  return [
    ...shape.arms.map((d) => `<path d="${d}" fill="${ink}"/>`),
    shape.halo ? `<circle cx="${c}" cy="${c}" r="${shape.halo}" fill="${ink}" fill-opacity=".25"/>` : "",
    `<circle cx="${c}" cy="${c}" r="${shape.core}" fill="${ink}"/>`,
  ].join("");
}

/** The favicon: the small cut on its dark tile, as a data address. */
export const FAVICON = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3.5" fill="${TILE}"/>${logoMarkup(LOGO_SMALL)}</svg>`)}`;
