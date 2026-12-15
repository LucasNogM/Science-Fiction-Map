// The timeline's geometry, as the approved template draws it (review/interface/system/template.html):
// the year axis with its compressed past, text measured in the embedded fonts, and the swarm that
// places the works along the axis without overlap.

export const r1 = (v: number) => Math.round(v * 10) / 10;

export const FAMILY = {
  sans: 'Poppins, "Segoe UI", sans-serif',
  num: '"Barlow Semi Condensed", "Segoe UI", sans-serif',
  display: "Literata, Georgia, serif",
} as const;

let ctx: CanvasRenderingContext2D | null = null;
const widths = new Map<string, number>();

/**
 * The width of a text in one of the page's fonts; the fonts are loaded before the page draws, so
 * each width is measured once and kept.
 */
export function textWidth(s: string, size: number, family: keyof typeof FAMILY = "sans", weight = 400): number {
  if (typeof document === "undefined") return s.length * size * 0.55;
  const font = `${weight} ${size}px ${FAMILY[family]}`;
  const key = `${font}|${s}`;
  let v = widths.get(key);
  if (v === undefined) {
    ctx ??= document.createElement("canvas").getContext("2d");
    if (!ctx) return s.length * size * 0.55;
    ctx.font = font;
    v = ctx.measureText(s).width;
    widths.set(key, v);
  }
  return v;
}

/** Lines of at most `max` pixels, broken at spaces. */
export function wrap(s: string, max: number, size: number, family: keyof typeof FAMILY = "sans", weight = 400): string[] {
  const out: string[] = [];
  let line = "";
  for (const word of s.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (!line || textWidth(next, size, family, weight) <= max) line = next;
    else {
      out.push(line);
      line = word;
    }
  }
  if (line) out.push(line);
  return out;
}

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const FIRST = 160;
export const LAST = 2025;
export const PROVISIONAL_FROM = 2022;

/**
 * A year's place on the axis from 0 to 1. The years before 1800 are compressed into a band of
 * `pre` of the width: a fifth of it up to 1500, the rest for 1500 to 1800.
 */
export function axisUnit(year: number, pre: number): number {
  if (year < 1500) return ((year - FIRST) / 1340) * pre * 0.2;
  if (year < 1800) return pre * 0.2 + ((year - 1500) / 300) * pre * 0.8;
  return pre + ((year - 1800) / (LAST + 1 - 1800)) * (1 - pre);
}

/** The axis from xL to xR, over the whole span or, when the reader has chosen one, over a range of years. */
export function axis(xL: number, xR: number, prePx: number, range?: [number, number] | null) {
  const pre = prePx / (xR - xL);
  const [a, b] = range ? [axisUnit(range[0], pre), axisUnit(range[1] + 1, pre)] : [0, 1];
  const x = (year: number) => xL + ((axisUnit(year, pre) - a) / (b - a)) * (xR - xL);
  // The inverse, for the brush: the year at a pixel, by bisection over the monotone scale.
  const year = (px: number) => {
    let lo = FIRST;
    let hi = LAST;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (x(mid) <= px) lo = mid;
      else hi = mid;
    }
    return Math.abs(x(lo) - px) <= Math.abs(x(hi) - px) ? lo : hi;
  };
  return { x, year };
}

export type Tick = [number, "start" | "middle" | "end"];

/** The year labels of the axis; those that would touch the one before give way, the first and the last stay. */
export function fitTicks(ticks: Tick[], x: (y: number) => number): Tick[] {
  const w = textWidth("0000", 12, "num");
  const box = (t: Tick): [number, number] => {
    const px = x(t[0]);
    return t[1] === "start" ? [px, px + w] : t[1] === "end" ? [px - w, px] : [px - w / 2, px + w / 2];
  };
  const keep: Tick[] = [];
  ticks.forEach((t, i) => {
    const b = box(t);
    if (i === ticks.length - 1) {
      while (keep.length > 1 && box(keep[keep.length - 1]!)[1] + 6 > b[0]) keep.pop();
      keep.push(t);
    } else if (!keep.length || box(keep[keep.length - 1]!)[1] + 6 <= b[0]) keep.push(t);
  });
  return keep;
}

/** Ticks for a chosen range of years: a round step that leaves room for the labels. */
export function rangeTicks(range: [number, number], widthPx: number): Tick[] {
  const span = range[1] - range[0];
  if (span <= 0) return [[range[0], "start"]];
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find((s) => (widthPx / span) * s >= 48) ?? 500;
  const ticks: Tick[] = [[range[0], "start"]];
  for (let y = Math.ceil((range[0] + 1) / step) * step; y < range[1]; y += step) ticks.push([y, "middle"]);
  ticks.push([range[1], "end"]);
  return ticks;
}

export type SwarmItem = { key: string; t: number; c: number; hw: number; r: number; o?: number };

/**
 * A beeswarm along the axis: each item, in the order given (core works first), takes the nearest
 * free place to its lane's centre line, within the lane's half height `hw`.
 */
export function swarm(list: SwarmItem[], step: number): void {
  const B = 13;
  const grid = new Map<number, SwarmItem[]>();
  for (const it of list) {
    const k = Math.floor(it.t / B);
    const near: SwarmItem[] = [];
    for (let j = k - 1; j <= k + 1; j++) for (const p of grid.get(j) ?? []) if (p.c === it.c) near.push(p);
    let o: number | null = null;
    for (let i = 0; i < 800; i++) {
      const d = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * step;
      if (Math.abs(d) + it.r > it.hw) break;
      if (near.every((p) => {
        const a = p.t - it.t;
        const b = p.o! - d;
        const q = p.r + it.r + 0.5;
        return a * a + b * b >= q * q;
      })) {
        o = d;
        break;
      }
    }
    // A lane too full for a free place: a fixed spot within it, from the work's id.
    it.o = o ?? ((hash(it.key) % 2001) / 1000 - 1) * Math.max(0, it.hw - it.r);
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k)!.push(it);
  }
}

/** A monotone cubic through the points, for shares: it never overshoots a value between two windows. */
export function mono(p: [number, number][], move: boolean): string {
  const n = p.length;
  if (!n) return "";
  let s = `${move ? "M" : "L"}${r1(p[0]![0])},${r1(p[0]![1])}`;
  if (n === 1) return s;
  const d: number[] = [];
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) d[i] = (p[i + 1]![1] - p[i]![1]) / (p[i + 1]![0] - p[i]![0]);
  m[0] = d[0]!;
  m[n - 1] = d[n - 2]!;
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1]! * d[i]! <= 0 ? 0 : 2 / (1 / d[i - 1]! + 1 / d[i]!);
  for (let i = 0; i < n - 1; i++) {
    const h = (p[i + 1]![0] - p[i]![0]) / 3;
    s += `C${r1(p[i]![0] + h)},${r1(p[i]![1] + m[i]! * h)} ${r1(p[i + 1]![0] - h)},${r1(p[i + 1]![1] - m[i + 1]! * h)} ${r1(p[i + 1]![0])},${r1(p[i + 1]![1])}`;
  }
  return s;
}

/** Labels at their wanted `y`, pushed apart to `gap` and kept within lo..hi. */
export function spread<T extends { y: number }>(a: T[], gap: number, lo: number, hi: number): T[] {
  a.sort((p, q) => p.y - q.y);
  a.forEach((q, i) => (q.y = Math.max(q.y, i ? a[i - 1]!.y + gap : lo)));
  if (a.length && a[a.length - 1]!.y > hi) for (let i = a.length - 1; i >= 0; i--) a[i]!.y = Math.min(a[i]!.y, i < a.length - 1 ? a[i + 1]!.y - gap : hi);
  return a;
}

/** A B-spline through the points, which keeps the order of stacked bands. */
export function basis(p: [number, number][], move: boolean): string {
  let s = "";
  let k = 0;
  let x0 = 0, y0 = 0, x1 = 0, y1 = 0;
  const bz = (x: number, y: number) => {
    s += `C${r1((2 * x0 + x1) / 3)},${r1((2 * y0 + y1) / 3)} ${r1((x0 + 2 * x1) / 3)},${r1((y0 + 2 * y1) / 3)} ${r1((x0 + 4 * x1 + x) / 6)},${r1((y0 + 4 * y1 + y) / 6)}`;
  };
  for (const [x, y] of p) {
    if (k === 0) {
      s += `${move ? "M" : "L"}${r1(x)},${r1(y)}`;
      k = 1;
    } else if (k === 1) k = 2;
    else {
      if (k === 2) {
        s += `L${r1((5 * x0 + x1) / 6)},${r1((5 * y0 + y1) / 6)}`;
        k = 3;
      }
      bz(x, y);
    }
    x0 = x1;
    y0 = y1;
    x1 = x;
    y1 = y;
  }
  if (k === 3) {
    bz(x1, y1);
    s += `L${r1(x1)},${r1(y1)}`;
  } else if (k === 2) s += `L${r1(x1)},${r1(y1)}`;
  return s;
}
