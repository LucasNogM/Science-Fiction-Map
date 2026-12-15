// The metrics of docs/protocol.md, section 13, computed in the page over the works that pass the
// filters, by the rules of scripts/lib/metrics.ts. Over the whole corpus they give the numbers of
// metrics.json, which tests/unit/live.test.ts holds them to; under a filter they follow it, as every
// screen does. The robustness check, made over the whole corpus, stays the metrics'.

import type { AppEvent, AppWork } from "./app-data.ts";
import type { Axis, MetricMean, MetricShare } from "./app-metrics.ts";
import { CODE_GROUP, METRICS } from "./store.ts";

/**
 * A book that reprints works of the corpus counts for the share of its pieces that are not in the
 * corpus, so that each text counts once; with no count of pieces, for half (metrics-data.ts, reprintWeight).
 */
export const weightOf = (w: AppWork) => (w.reprints ? (w.reprints.contents ? (w.reprints.contents - w.reprints.works.length) / w.reprints.contents : 0.5) : 1);

/** Whether a work counts for a theme: its novum codes, and its questions of weight 2 or more (codesOf). */
export const codesOf = (w: AppWork) => new Set([...w.novum.map((n) => n.code), ...w.questions.filter((q) => q.weight >= 2).map((q) => q.code)]);

/** Each work's themes, read once: works are the same objects for the life of the page. */
const CODES = new WeakMap<AppWork, Set<string>>();
export const themesOf = (w: AppWork) => {
  let s = CODES.get(w);
  if (!s) CODES.set(w, (s = codesOf(w)));
  return s;
};

/** Kish's effective number of works, so that weighted shares keep an honest interval. */
const effectiveN = (weights: number[]) => {
  const sum = weights.reduce((a, b) => a + b, 0);
  const squares = weights.reduce((a, b) => a + b * b, 0);
  return squares ? (sum * sum) / squares : 0;
};

/** 95% Wilson score interval for k successes in n trials. */
export function wilson(k: number, n: number, z = 1.96): [number, number] {
  if (n === 0) return [0, 1];
  const p = k / n;
  const denominator = 1 + (z * z) / n;
  const centre = (p + (z * z) / (2 * n)) / denominator;
  const margin = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / denominator;
  return [Math.max(0, centre - margin), Math.min(1, centre + margin)];
}

/** The share of works that have something: n and k count works; the share and its interval use the weights. */
export function share(works: AppWork[], has: (w: AppWork) => boolean): MetricShare {
  const yes = works.filter(has);
  const total = works.reduce((a, w) => a + weightOf(w), 0);
  const p = total ? yes.reduce((a, w) => a + weightOf(w), 0) / total : 0;
  const neff = effectiveN(works.map(weightOf));
  return { n: works.length, k: yes.length, share: p, ci: wilson(p * neff, neff) };
}

/**
 * A weighted mean and its standard error from Kish's effective number of works (stanceMean), over
 * any number of values; null with none.
 */
export function stat(values: [number, number][]): { n: number; mean: number; se: number } | null {
  const n = values.length;
  if (!n) return null;
  const total = values.reduce((a, [, w]) => a + w, 0);
  if (!total) return null;
  const mean = values.reduce((a, [v, w]) => a + w * v, 0) / total;
  const variance = values.reduce((a, [v, w]) => a + w * (v - mean) ** 2, 0) / total;
  const squares = values.reduce((a, [, w]) => a + w * w, 0);
  const neff = squares ? (total * total) / squares : 0;
  return { n, mean, se: neff > 1 ? Math.sqrt((variance * neff) / (neff - 1) / neff) : 0 };
}

/** A group's mean on an axis, the unknown endings left out of the horizon, or null under `min` works. */
export function stanceMean(works: AppWork[], axis: Axis, min: number): MetricMean | null {
  const known = works.filter((w) => axis !== "horizon" || !w.stance.horizonUnknown);
  return known.length < min ? null : stat(known.map((w) => [w.stance[axis], weightOf(w)]));
}

/** The windows of the metrics: 20 years advancing by 5 from 1810, the last ones cut at the present. */
export const WINDOWS = METRICS.river.windows.map(([start, end, , cut]) => ({ start, end, cut: cut === 1 }));

/** The share of the works given that `has` picks out, in each of those windows. */
export const sharesByWindow = (works: AppWork[], has: (w: AppWork) => boolean): MetricShare[] => WINDOWS.map(({ start, end }) => share(works.filter((w) => w.year >= start && w.year < end), has));

// --- Anticipation and reaction ------------------------------------------------------------------

export type Anticipation = { earliest: AppWork | null; lead: number | null; before: MetricShare; after: MetricShare };

/**
 * An event's earliest work, up to its year, with one of its novum codes, the lead time, and the share
 * of works with one of them in the 20 years before it and in the 20 from it (anticipation).
 */
export function anticipationOf(works: AppWork[], ev: AppEvent, span = 20): Anticipation {
  const codes = ev.novum ?? [];
  const has = (w: AppWork) => codes.some((c) => themesOf(w).has(c));
  const earliest = works.filter((w) => w.year <= ev.year && w.novum.some((n) => codes.includes(n.code))).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id))[0] ?? null;
  return {
    earliest,
    lead: earliest ? ev.year - earliest.year : null,
    before: share(works.filter((w) => w.year >= ev.year - span && w.year < ev.year), has),
    after: share(works.filter((w) => w.year >= ev.year && w.year < ev.year + span), has),
  };
}

// --- Pairs of codes ----------------------------------------------------------------------------

export type Pair = { a: string; b: string; together: number; expected: number; lift: number };
export type Gap = { a: string; b: string; together: number; expected: number };
export const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

/**
 * The pairs of codes: lift for every pair in 3 works or more (associations, the counts by works and
 * the lift by weights), and the gaps, pairs expected in 3 works or more that meet in a third of that
 * or fewer (gaps, by works). `below` holds the pairs in fewer than 3 works that chance would put in
 * 3 or more, the gaps among them, for the matrix's scale.
 */
export function pairsOf(works: AppWork[]): { pairs: Pair[]; gaps: Gap[]; below: Gap[] } {
  const total = works.reduce((a, w) => a + weightOf(w), 0);
  const n = works.length;
  const count = new Map<string, number>();
  const weight = new Map<string, number>();
  const together = new Map<string, number>();
  const weighted = new Map<string, number>();
  for (const w of works) {
    const cs = [...themesOf(w)].sort();
    const wt = weightOf(w);
    for (const c of cs) {
      count.set(c, (count.get(c) ?? 0) + 1);
      weight.set(c, (weight.get(c) ?? 0) + wt);
    }
    for (let i = 0; i < cs.length; i++)
      for (let j = i + 1; j < cs.length; j++) {
        const k = `${cs[i]}|${cs[j]}`;
        together.set(k, (together.get(k) ?? 0) + 1);
        weighted.set(k, (weighted.get(k) ?? 0) + wt);
      }
  }
  const codes = [...count.keys()].sort();
  const pairs: Pair[] = [];
  const gaps: Gap[] = [];
  const below: Gap[] = [];
  for (let i = 0; i < codes.length; i++)
    for (let j = i + 1; j < codes.length; j++) {
      const a = codes[i]!;
      const b = codes[j]!;
      const k = `${a}|${b}`;
      const t = together.get(k) ?? 0;
      if (t >= 3) {
        const expected = (weight.get(a)! * weight.get(b)!) / total;
        pairs.push({ a, b, together: t, expected, lift: weighted.get(k)! / expected });
      }
      const expectedN = (count.get(a)! * count.get(b)!) / n;
      if (expectedN >= 3 && t <= expectedN / 3) gaps.push({ a, b, together: t, expected: expectedN });
      if (expectedN >= 3 && t < 3) below.push({ a, b, together: t, expected: expectedN });
    }
  return { pairs: pairs.sort((x, y) => y.lift - x.lift), gaps, below };
}

export type StanceGap = { code: string; axis: Axis; sign: -1 | 0 | 1; observed: number; expected: number };

/**
 * A code and a stance sign expected in 3 works or more that occur in 1 or fewer: the expected count
 * is the code's works times the share of that sign on the axis (stanceGaps).
 */
export function stanceGapsOf(works: AppWork[]): StanceGap[] {
  // One pass counts each theme's works by sign on each axis; the rule reads them off.
  const { all, themes } = stanceSignsOf(works);
  const out: StanceGap[] = [];
  const codes = [...themes.keys()].sort();
  for (const axis of ["society", "novum", "horizon"] as const) {
    const poolN = all[axis][0] + all[axis][1] + all[axis][2];
    for (const sign of [-1, 0, 1] as const) {
      const rate = poolN ? all[axis][sign + 1]! / poolN : 0;
      for (const code of codes) {
        const s = themes.get(code)![axis];
        const expected = (s[0] + s[1] + s[2]) * rate;
        const observed = s[sign + 1]!;
        if (expected >= 3 && observed <= 1) out.push({ code, axis, sign, observed, expected });
      }
    }
  }
  return out.sort((a, b) => b.expected - a.expected);
}

/** Works by sign on an axis, below 0, at 0 and above 0. */
export type Signs = [number, number, number];

/**
 * Each theme's works on each axis by sign, and all the works', as the stance gaps count them: a work
 * counts for its themes, and the unknown endings are left out of the horizon.
 */
export function stanceSignsOf(works: AppWork[]): { all: Record<Axis, Signs>; themes: Map<string, Record<Axis, Signs>> } {
  const axes = ["society", "novum", "horizon"] as const;
  const all = { society: [0, 0, 0], novum: [0, 0, 0], horizon: [0, 0, 0] } as Record<Axis, Signs>;
  const themes = new Map<string, Record<Axis, Signs>>();
  for (const w of works)
    for (const axis of axes) {
      if (axis === "horizon" && w.stance.horizonUnknown) continue;
      const k = Math.sign(w.stance[axis]) + 1;
      all[axis][k] = all[axis][k]! + 1;
      for (const c of themesOf(w)) {
        let t = themes.get(c);
        if (!t) themes.set(c, (t = { society: [0, 0, 0], novum: [0, 0, 0], horizon: [0, 0, 0] }));
        t[axis][k] = t[axis][k]! + 1;
      }
    }
  return { all, themes };
}

// --- Life cycle of a novum ----------------------------------------------------------------------

export type CycleWindow = { start: number; end: number; cut: boolean; n: number; modes: Record<string, number> };

/** The first work with a novum code, and the modes the code takes in each window that has one (lifeCycle). */
export function lifeCycleOf(works: AppWork[], code: string): { first: AppWork | null; windows: CycleWindow[] } {
  const carriers = works.filter((w) => w.novum.some((n) => n.code === code)).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const modeOf = (w: AppWork) => w.novum.find((n) => n.code === code)!.mode;
  return {
    first: carriers[0] ?? null,
    windows: WINDOWS.map(({ start, end, cut }) => {
      const inWin = carriers.filter((w) => w.year >= start && w.year < end);
      const modes: Record<string, number> = {};
      for (const w of inWin) modes[modeOf(w)] = (modes[modeOf(w)] ?? 0) + 1;
      return { start, end, cut, n: inWin.length, modes };
    }).filter((w) => w.n),
  };
}

// --- Groups: traditions, women, movements -------------------------------------------------------

export type Kind = "traditions" | "women" | "movements";

/** The groups a work is in, by the rule of the metrics (scripts/export-metrics.ts, groupTable). */
export const groupsOfWork = (kind: Kind, w: AppWork): string[] => (kind === "traditions" ? [w.traditions[0]!] : kind === "women" ? [w.woman ? "woman" : "no-woman"] : (w.movements ?? []));

export type Group = { id: string; works: AppWork[]; stance: Record<Axis, MetricMean | null> };

/** The groups of 10 works or more, the largest first, with their stance on each axis (groupTable). */
export function groupsOf(works: AppWork[], kind: Kind, min = 10): Group[] {
  const m = new Map<string, AppWork[]>();
  for (const w of works)
    for (const g of groupsOfWork(kind, w)) {
      const list = m.get(g);
      if (list) list.push(w);
      else m.set(g, [w]);
    }
  return [...m]
    .filter(([, list]) => list.length >= min)
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
    .map(([id, list]) => ({ id, works: list, stance: { society: stanceMean(list, "society", min), novum: stanceMean(list, "novum", min), horizon: stanceMean(list, "horizon", min) } }));
}

/** The novum group of a code, for the river's rule (a work in a group carries one of its novum codes). */
export const groupOfCode = (code: string) => CODE_GROUP.get(code);
