// The robustness check of section 13: each candidate headline finding is recomputed under the
// variants (10- and 30-year windows, K of 10 and 40, works weighted by level, each series as one
// work), and called robust only if its direction holds in every variant that bears on it.

import {
  associations,
  codesOf,
  prevalence,
  resonance,
  seriesAsOne,
  stanceByCode,
  weightByLevel,
  WINDOW,
  type Axis,
  type CodedWork,
  type WindowOptions,
} from "./metrics.ts";

export type Variant = { id: string; label: string; works: CodedWork[]; window: WindowOptions; k: number };

export function variants(works: CodedWork[]): Variant[] {
  return [
    { id: "base", label: "20-year windows, K = 20", works, window: WINDOW, k: 20 },
    { id: "window-10", label: "10-year windows", works, window: { ...WINDOW, width: 10 }, k: 20 },
    { id: "window-30", label: "30-year windows", works, window: { ...WINDOW, width: 30 }, k: 20 },
    { id: "k-10", label: "K = 10", works, window: WINDOW, k: 10 },
    { id: "k-40", label: "K = 40", works, window: WINDOW, k: 40 },
    { id: "level", label: "weighted by level", works: weightByLevel(works), window: WINDOW, k: 20 },
    { id: "series", label: "each series as one work", works: seriesAsOne(works), window: WINDOW, k: 20 },
  ];
}

export type Finding = {
  id: string;
  kind: "trend" | "peak" | "stance" | "resonance" | "association";
  subject: string;
  /** The finding in the base computation, in words. */
  statement: string;
  /** Per variant: true if it holds, false if not, null if the variant does not bear on it. */
  holds: Record<string, boolean | null>;
  robust: boolean;
};

const BEARS: Record<Finding["kind"], string[]> = {
  trend: ["window-10", "window-30", "level", "series"],
  peak: ["window-10", "window-30", "level", "series"],
  stance: ["level", "series"],
  resonance: ["k-10", "k-40", "series"],
  association: ["level", "series"],
};

/** Least-squares slope of the share over the window midpoints, on the windows that are not thin. */
function slope(works: CodedWork[], code: string, window: WindowOptions): number | null {
  const rows = prevalence(works, code, window).filter((r) => !r.thin);
  if (rows.length < 3) return null;
  const xs = rows.map((r) => (r.start + r.end) / 2);
  const ys = rows.map((r) => r.share);
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
  const my = ys.reduce((a, b) => a + b, 0) / ys.length;
  const num = xs.reduce((sum, x, i) => sum + (x - mx) * (ys[i]! - my), 0);
  const den = xs.reduce((sum, x) => sum + (x - mx) ** 2, 0);
  return den ? num / den : null;
}

/**
 * The window, with 20 works or more, where the code's share is highest, and its midpoint. A last
 * window cut at the present counts by the years it covers.
 */
function peak(works: CodedWork[], code: string, window: WindowOptions): { mid: number; start: number; end: number; partial: boolean } | null {
  const rows = prevalence(works, code, window).filter((r) => !r.thin && r.n >= 20);
  if (!rows.length) return null;
  const best = rows.reduce((a, b) => (b.share > a.share ? b : a));
  return { mid: (best.start + best.end) / 2, start: best.start, end: best.end, partial: best.partial };
}

/** The sign of a stance mean when it is at least two standard errors from 0, else 0. */
function stanceSign(works: CodedWork[], code: string, axis: Axis): number | null {
  const s = stanceByCode(works, code, axis, 10);
  if (!s) return null;
  return Math.abs(s.mean) >= 2 * s.se && s.se > 0 ? Math.sign(s.mean) : 0;
}

export type RobustnessOptions = {
  /** Codes need this many works for a trend or peak finding. */
  minWorks?: number;
  topResonance?: number;
  /** A top resonance work holds if it stays within this many places. */
  resonanceRank?: number;
  topAssociations?: number;
};

export function robustness(works: CodedWork[], options: RobustnessOptions = {}): { variants: { id: string; label: string }[]; findings: Finding[] } {
  const { minWorks = 30, topResonance = 20, resonanceRank = 50, topAssociations = 15 } = options;
  const all = variants(works);
  const base = all[0]!;
  const others = all.slice(1);
  const findings: Finding[] = [];
  const finish = (f: Omit<Finding, "robust">) => {
    const bearing = BEARS[f.kind].map((v) => f.holds[v]).filter((h) => h !== null);
    findings.push({ ...f, robust: bearing.length > 0 && bearing.every(Boolean) });
  };

  const counts = new Map<string, number>();
  for (const w of works) for (const c of codesOf(w)) counts.set(c, (counts.get(c) ?? 0) + 1);
  const frequent = [...counts].filter(([, n]) => n >= minWorks).map(([c]) => c).sort();

  for (const code of frequent) {
    const s = slope(base.works, code, base.window);
    // A trend of at least half a percentage point a decade.
    if (s !== null && Math.abs(s) * 1000 >= 0.5) {
      const holds: Record<string, boolean | null> = {};
      for (const v of others) holds[v.id] = BEARS.trend.includes(v.id) ? Math.sign(slope(v.works, code, v.window) ?? 0) === Math.sign(s) : null;
      finish({ id: `trend:${code}`, kind: "trend", subject: code, statement: `${s > 0 ? "rises" : "falls"} over time, by ${(Math.abs(s) * 1000).toFixed(1)} percentage points a decade`, holds });
    }
    const p = peak(base.works, code, base.window);
    if (p !== null) {
      const holds: Record<string, boolean | null> = {};
      for (const v of others) {
        const q = BEARS.peak.includes(v.id) ? peak(v.works, code, v.window) : undefined;
        holds[v.id] = q === undefined ? null : q !== null && Math.abs(q.mid - p.mid) <= 15;
      }
      finish({
        id: `peak:${code}`,
        kind: "peak",
        subject: code,
        statement: `peaks in ${p.start}–${p.end - 1}${p.partial ? " (the latest window, cut at the present)" : ""}`,
        holds,
      });
    }
    for (const axis of ["society", "horizon"] as const) {
      const sign = stanceSign(base.works, code, axis);
      if (!sign) continue;
      const holds: Record<string, boolean | null> = {};
      for (const v of others) holds[v.id] = BEARS.stance.includes(v.id) ? stanceSign(v.works, code, axis) === sign : null;
      finish({ id: `stance:${code}:${axis}`, kind: "stance", subject: code, statement: `${axis} stance is ${sign > 0 ? "positive" : "negative"}`, holds });
    }
  }

  const rank = (list: ReturnType<typeof resonance>) =>
    new Map(
      list
        .filter((r) => r.resonance !== null)
        .sort((a, b) => b.resonance! - a.resonance!)
        .map((r, i) => [r.id, i + 1]),
    );
  const baseRank = rank(resonance(base.works, base.k));
  const variantRanks = new Map(others.filter((v) => BEARS.resonance.includes(v.id)).map((v) => [v.id, rank(resonance(v.works, v.k))]));
  for (const [id, r] of baseRank) {
    if (r > topResonance) continue;
    const holds: Record<string, boolean | null> = {};
    for (const v of others) {
      const ranks = variantRanks.get(v.id);
      // A work the series variant leaves out (a later volume) does not bear on it.
      holds[v.id] = !ranks ? null : v.id === "series" && !v.works.some((w) => w.id === id) ? null : (ranks.get(id) ?? Infinity) <= resonanceRank;
    }
    finish({ id: `resonance:${id}`, kind: "resonance", subject: id, statement: `ranks ${r} in resonance`, holds });
  }

  const baseAssoc = associations(base.works, 5).filter((a) => a.lift >= 1.5).slice(0, topAssociations);
  const variantAssoc = new Map(others.filter((v) => BEARS.association.includes(v.id)).map((v) => [v.id, new Map(associations(v.works, 3).map((a) => [`${a.a}|${a.b}`, a.lift]))]));
  for (const a of baseAssoc) {
    const holds: Record<string, boolean | null> = {};
    for (const v of others) {
      const lifts = variantAssoc.get(v.id);
      holds[v.id] = lifts ? (lifts.get(`${a.a}|${a.b}`) ?? 0) >= 1.5 : null;
    }
    finish({ id: `association:${a.a}|${a.b}`, kind: "association", subject: `${a.a} + ${a.b}`, statement: `occur together ${a.lift.toFixed(1)} times as often as chance`, holds });
  }
  return { variants: all.map(({ id, label }) => ({ id, label })), findings };
}
