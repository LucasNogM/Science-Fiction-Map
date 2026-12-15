// The metrics of docs/protocol.md, section 13, over coded works. Pure functions: callers load the
// records and decide what to print.

export type CodedWork = {
  id: string;
  year: number;
  series?: string;
  /** Position in the series, to pick its first volume. */
  seriesPosition?: number;
  /** In order: the first is the main novum. */
  novum: string[];
  /** The mode of each novum code, in the same order. */
  modes?: string[];
  questions: { code: string; weight: number }[];
  stance: { society: number; novum: number; horizon: number };
  /** No source tells the ending: the horizon is missing data, left out of horizon measures. */
  horizonUnknown?: boolean;
  /** Weight in the counts, 1 unless a variant or a book's reprints change it. */
  weight?: number;
  level?: "core" | "relevant" | "context";
  /** Primary tradition. */
  tradition?: string;
  /** Whether a woman is among the authors or editors. */
  woman?: boolean;
  movements?: string[];
};

const weightOf = (w: CodedWork) => w.weight ?? 1;
/** Kish's effective sample size, so that weighted shares keep an honest interval. */
const effectiveN = (weights: number[]) => {
  const sum = weights.reduce((a, b) => a + b, 0);
  const squares = weights.reduce((a, b) => a + b * b, 0);
  return squares ? (sum * sum) / squares : 0;
};

export type WindowOptions = { start: number; width: number; step: number; minWorks: number };
export const WINDOW: WindowOptions = { start: 1810, width: 20, step: 5, minWorks: 10 };

/** A question counts as present at weight 2 or more; a novum code whenever it is listed. */
export function codesOf(work: CodedWork): Set<string> {
  return new Set([...work.novum, ...work.questions.filter((q) => q.weight >= 2).map((q) => q.code)]);
}

/** 95% Wilson score interval for k successes in n trials. */
export function wilson(k: number, n: number, z = 1.96): [number, number] {
  if (n === 0) return [0, 1];
  const p = k / n;
  const denominator = 1 + (z * z) / n;
  const centre = (p + (z * z) / (2 * n)) / denominator;
  const margin = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / denominator;
  return [Math.max(0, centre - margin), Math.min(1, centre + margin)];
}

/** `partial`: the window runs past the last year with data, so its end is cut there. */
export type Window = { start: number; end: number; partial: boolean; works: CodedWork[] };

/**
 * Windows [start, start + width) advancing by step, up to the last work. The last windows end with
 * the data, after the last year, and are marked partial: a window of 2020 to 2040 holds only the
 * works up to the present, and is labelled by the years it covers.
 */
export function windows(works: CodedWork[], { start, width, step }: WindowOptions = WINDOW): Window[] {
  const last = Math.max(...works.map((w) => w.year));
  const result: Window[] = [];
  for (let from = start; from <= last; from += step) {
    const end = Math.min(from + width, last + 1);
    result.push({ start: from, end, partial: end - from < width, works: works.filter((w) => w.year >= from && w.year < end) });
  }
  return result;
}

export type Share = { n: number; k: number; share: number; ci: [number, number] };

/**
 * The share of the works that have a code. n and k count works; the share and its interval use the
 * weights, the interval over the effective sample size.
 */
export function share(works: CodedWork[], has: (w: CodedWork) => boolean): Share {
  const n = works.length;
  const k = works.filter(has).length;
  const total = works.reduce((sum, w) => sum + weightOf(w), 0);
  const p = total ? works.filter(has).reduce((sum, w) => sum + weightOf(w), 0) / total : 0;
  const neff = effectiveN(works.map(weightOf));
  return { n, k, share: p, ci: wilson(p * neff, neff) };
}

export type Prevalence = { start: number; end: number; partial: boolean; thin: boolean } & Share;

export function prevalence(works: CodedWork[], code: string, options: WindowOptions = WINDOW): Prevalence[] {
  return windows(works, options).map(({ start, end, partial, works: inWindow }) => ({
    start,
    end,
    partial,
    ...share(inWindow, (w) => codesOf(w).has(code)),
    thin: inWindow.length < options.minWorks,
  }));
}

export type Association = { a: string; b: string; together: number; expected: number; lift: number; pmi: number };

/**
 * Lift and PMI (base 2) for every pair of codes that co-occur in at least `minTogether` works. The
 * threshold counts works; lift uses the weights, so the level variant can reweigh it.
 */
export function associations(works: CodedWork[], minTogether = 3): Association[] {
  const total = works.reduce((sum, w) => sum + weightOf(w), 0);
  const sets = works.map(codesOf);
  const count = new Map<string, number>();
  sets.forEach((set, i) => {
    for (const code of set) count.set(code, (count.get(code) ?? 0) + weightOf(works[i]!));
  });
  const codes = [...count.keys()].sort();
  const result: Association[] = [];
  for (let i = 0; i < codes.length; i++) {
    for (let j = i + 1; j < codes.length; j++) {
      const a = codes[i]!;
      const b = codes[j]!;
      const both = sets.map((s, x) => (s.has(a) && s.has(b) ? x : -1)).filter((x) => x >= 0);
      if (both.length < minTogether) continue;
      const weighted = both.reduce((sum, x) => sum + weightOf(works[x]!), 0);
      const expected = (count.get(a)! * count.get(b)!) / total;
      const lift = weighted / expected;
      result.push({ a, b, together: both.length, expected, lift, pmi: Math.log2(lift) });
    }
  }
  return result.sort((x, y) => y.pmi - x.pmi);
}

/** Pairs expected in at least `minExpected` works that occur in no more than a third of that. */
export function gaps(works: CodedWork[], minExpected = 3): Omit<Association, "lift" | "pmi">[] {
  const n = works.length;
  const sets = works.map(codesOf);
  const count = new Map<string, number>();
  for (const set of sets) for (const code of set) count.set(code, (count.get(code) ?? 0) + 1);
  const codes = [...count.keys()].sort();
  const result: Omit<Association, "lift" | "pmi">[] = [];
  for (let i = 0; i < codes.length; i++) {
    for (let j = i + 1; j < codes.length; j++) {
      const a = codes[i]!;
      const b = codes[j]!;
      const expected = (count.get(a)! * count.get(b)!) / n;
      if (expected < minExpected) continue;
      const together = sets.filter((s) => s.has(a) && s.has(b)).length;
      if (together <= expected / 3) result.push({ a, b, together, expected });
    }
  }
  return result;
}

/** A work as a distribution over codes: main novum 3, other novum codes 2, questions their weight. */
export function profile(work: CodedWork): Map<string, number> {
  const raw = new Map<string, number>();
  work.novum.forEach((code, i) => raw.set(code, (raw.get(code) ?? 0) + (i === 0 ? 3 : 2)));
  for (const q of work.questions) raw.set(q.code, (raw.get(q.code) ?? 0) + q.weight);
  const total = [...raw.values()].reduce((sum, v) => sum + v, 0);
  return new Map([...raw].map(([code, v]) => [code, v / total]));
}

/** Jensen–Shannon divergence, base 2, so it lies in [0, 1]. */
export function jensenShannon(p: Map<string, number>, q: Map<string, number>): number {
  const keys = new Set([...p.keys(), ...q.keys()]);
  let divergence = 0;
  for (const key of keys) {
    const a = p.get(key) ?? 0;
    const b = q.get(key) ?? 0;
    const m = (a + b) / 2;
    if (a > 0) divergence += 0.5 * a * Math.log2(a / m);
    if (b > 0) divergence += 0.5 * b * Math.log2(b / m);
  }
  return Math.max(0, divergence);
}

export type Resonance = { id: string; year: number; novelty: number | null; transience: number | null; resonance: number | null };

/**
 * Novelty is the mean divergence from the K works just before, transience from the K just after;
 * resonance is novelty minus transience (Barron et al., PNAS 2018). Works of the same series are
 * left out of each other's windows, which extend to keep K works. Works in the same year are
 * ordered by id, so the order is stable.
 */
export function resonance(works: CodedWork[], k = 20): Resonance[] {
  const ordered = [...works].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const profiles = ordered.map(profile);
  const neighbours = (i: number, direction: -1 | 1): number[] => {
    const picked: number[] = [];
    for (let j = i + direction; j >= 0 && j < ordered.length && picked.length < k; j += direction) {
      const series = ordered[i]!.series;
      if (series && ordered[j]!.series === series) continue;
      picked.push(j);
    }
    return picked.length === k ? picked : [];
  };
  const mean = (i: number, others: number[]) =>
    others.length ? others.reduce((sum, j) => sum + jensenShannon(profiles[i]!, profiles[j]!), 0) / others.length : null;
  return ordered.map((work, i) => {
    const novelty = mean(i, neighbours(i, -1));
    const transience = mean(i, neighbours(i, 1));
    return {
      id: work.id,
      year: work.year,
      novelty,
      transience,
      resonance: novelty !== null && transience !== null ? novelty - transience : null,
    };
  });
}

export type Axis = keyof CodedWork["stance"];
export type StanceMean = { n: number; mean: number; se: number };

/** The works whose value on an axis is known: an unknown horizon is missing data. */
const known = (works: CodedWork[], axis: Axis) => works.filter((w) => axis !== "horizon" || !w.horizonUnknown);

/** Weighted mean and standard error of a stance axis over a group of works, or null under minWorks. */
export function stanceMean(works: CodedWork[], axis: Axis, minWorks = 5): StanceMean | null {
  const group = known(works, axis);
  if (group.length < minWorks) return null;
  const weights = group.map(weightOf);
  const total = weights.reduce((a, b) => a + b, 0);
  const mean = group.reduce((sum, w, i) => sum + weights[i]! * w.stance[axis], 0) / total;
  const variance = group.reduce((sum, w, i) => sum + weights[i]! * (w.stance[axis] - mean) ** 2, 0) / total;
  const neff = effectiveN(weights);
  return { n: group.length, mean, se: neff > 1 ? Math.sqrt((variance * neff) / (neff - 1) / neff) : 0 };
}

/** Mean and standard error of a stance axis over the works that have a code. */
export function stanceByCode(works: CodedWork[], code: string, axis: Axis, minWorks = 5): StanceMean | null {
  return stanceMean(
    works.filter((w) => codesOf(w).has(code)),
    axis,
    minWorks,
  );
}

/** Stance by theme over the windows (protocol, section 13): null where fewer than minWorks. */
export function stanceByCodeWindows(works: CodedWork[], code: string, axis: Axis, options: WindowOptions = WINDOW, minWorks = 5) {
  return windows(works, options).map(({ start, end, works: inWindow }) => ({ start, end, value: stanceByCode(inWindow, code, axis, minWorks) }));
}

// --- Gaps of code and stance sign -------------------------------------------------------------

export type StanceGap = { code: string; axis: Axis; sign: -1 | 0 | 1; observed: number; expected: number };

/**
 * Combinations of a code and a stance sign (negative, zero, positive) expected in `minExpected`
 * works or more that occur in `maxObserved` or fewer: the expected count is the code's works times
 * the share of that sign on that axis in the whole set.
 */
export function stanceGaps(works: CodedWork[], minExpected = 3, maxObserved = 1): StanceGap[] {
  const result: StanceGap[] = [];
  const codes = [...new Set(works.flatMap((w) => [...codesOf(w)]))].sort();
  for (const axis of ["society", "novum", "horizon"] as const) {
    const pool = known(works, axis);
    for (const sign of [-1, 0, 1] as const) {
      const rate = pool.filter((w) => Math.sign(w.stance[axis]) === sign).length / pool.length;
      for (const code of codes) {
        const withCode = pool.filter((w) => codesOf(w).has(code));
        const expected = withCode.length * rate;
        const observed = withCode.filter((w) => Math.sign(w.stance[axis]) === sign).length;
        if (expected >= minExpected && observed <= maxObserved) result.push({ code, axis, sign, observed, expected });
      }
    }
  }
  return result.sort((a, b) => b.expected - a.expected);
}

// --- Life cycle of a novum --------------------------------------------------------------------

export type LifeCycle = {
  code: string;
  first: { id: string; year: number } | null;
  windows: { start: number; end: number; n: number; modes: Record<string, number> }[];
};

/** The first work with a novum code, and the modes the code takes in each window of the whole set. */
export function lifeCycle(works: CodedWork[], code: string, options: WindowOptions = WINDOW): LifeCycle {
  const carriers = works.filter((w) => w.novum.includes(code)).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const modeOf = (w: CodedWork) => w.modes?.[w.novum.indexOf(code)] ?? "unknown";
  return {
    code,
    first: carriers[0] ? { id: carriers[0].id, year: carriers[0].year } : null,
    windows: windows(works, options)
      .map((w) => ({ ...w, works: w.works.filter((x) => x.novum.includes(code)) }))
      .filter((w) => w.works.length)
      .map(({ start, end, works: inWindow }) => ({
        start,
        end,
        n: inWindow.length,
        modes: inWindow.reduce<Record<string, number>>((acc, w) => ({ ...acc, [modeOf(w)]: (acc[modeOf(w)] ?? 0) + 1 }), {}),
      })),
  };
}

// --- Anticipation and reaction ----------------------------------------------------------------

export type ContextEvent = { id: string; year: number; novum?: string[]; anticipatedBy?: string[] };
export type Anticipation = {
  event: string;
  year: number;
  codes: string[];
  earliest: { id: string; year: number } | null;
  lead: number | null;
  before: Share;
  after: Share;
  anticipatedBy: string[];
};

/**
 * For each event with novum codes: the earliest work, up to the event, with one of them as a novum
 * code; the lead time; and the share of works with one of them in the `span` years before the
 * event and in the `span` years from it.
 */
export function anticipation(events: ContextEvent[], works: CodedWork[], span = 20): Anticipation[] {
  return events
    .filter((e) => e.novum?.length)
    .map((e) => {
      const codes = e.novum!;
      const has = (w: CodedWork) => codes.some((c) => codesOf(w).has(c));
      const earliest = works
        .filter((w) => w.year <= e.year && w.novum.some((c) => codes.includes(c)))
        .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id))[0];
      return {
        event: e.id,
        year: e.year,
        codes,
        earliest: earliest ? { id: earliest.id, year: earliest.year } : null,
        lead: earliest ? e.year - earliest.year : null,
        before: share(works.filter((w) => w.year >= e.year - span && w.year < e.year), has),
        after: share(works.filter((w) => w.year >= e.year && w.year < e.year + span), has),
        anticipatedBy: e.anticipatedBy ?? [],
      };
    });
}

// --- Groups: traditions, women, movements -----------------------------------------------------

export type GroupRow = { group: string; share: Share; stance: Record<Axis, StanceMean | null> };

/**
 * Prevalence of a code and the stance over each group of at least `minWorks` works. A work can be
 * in several groups (movements); `groupsOf` returns the groups of a work.
 */
export function byGroup(works: CodedWork[], groupsOf: (w: CodedWork) => string[], code: string, minWorks = 10): GroupRow[] {
  const groups = new Map<string, CodedWork[]>();
  for (const w of works) for (const g of groupsOf(w)) groups.set(g, [...(groups.get(g) ?? []), w]);
  return [...groups.entries()]
    .filter(([, list]) => list.length >= minWorks)
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
    .map(([group, list]) => {
      const withCode = list.filter((w) => codesOf(w).has(code));
      return {
        group,
        share: share(list, (w) => codesOf(w).has(code)),
        stance: { society: stanceMean(withCode, "society"), novum: stanceMean(withCode, "novum"), horizon: stanceMean(withCode, "horizon") },
      };
    });
}

// --- Canon and acclaim ------------------------------------------------------------------------

/** The share of each code over a set of works, by works (not weights). */
export function codeShares(works: CodedWork[]): Map<string, number> {
  const count = new Map<string, number>();
  for (const w of works) for (const c of codesOf(w)) count.set(c, (count.get(c) ?? 0) + 1);
  return new Map([...count].map(([c, k]) => [c, works.length ? k / works.length : 0]));
}

/** The mean profile of a set of works: its distribution over the codes. */
export function meanProfile(works: CodedWork[]): Map<string, number> {
  const sum = new Map<string, number>();
  for (const w of works) for (const [c, v] of profile(w)) sum.set(c, (sum.get(c) ?? 0) + v / works.length);
  return sum;
}

export type CanonWindow = { start: number; end: number; corpus: number; control: number; divergence: number | null };

/**
 * The corpus against the control sample over the same windows: the Jensen–Shannon divergence
 * between their mean profiles, where both have at least `minWorks` works.
 */
export function canonDivergence(corpus: CodedWork[], control: CodedWork[], options: WindowOptions, minWorks = 10): CanonWindow[] {
  const a = windows(corpus, options);
  const b = windows(control, options);
  return a
    .map((w, i) => ({ w, c: b[i]?.works ?? [] }))
    .filter(({ w, c }) => w.works.length || c.length)
    .map(({ w, c }) => ({
      start: w.start,
      end: w.end,
      corpus: w.works.length,
      control: c.length,
      divergence: w.works.length >= minWorks && c.length >= minWorks ? jensenShannon(meanProfile(w.works), meanProfile(c)) : null,
    }));
}

// --- Descent ----------------------------------------------------------------------------------

export type Link = { source: string; target: string; evidence: string };
export type DescentRow = { id: string; in: number; out: number; inferredIn: number; inferredOut: number };

/** Incoming and outgoing documented and contested relations per work; inferred ones apart. */
export function descent(ids: string[], relations: Link[]): DescentRow[] {
  const rows = new Map(ids.map((id) => [id, { id, in: 0, out: 0, inferredIn: 0, inferredOut: 0 }]));
  for (const r of relations) {
    const inferred = r.evidence === "inferred";
    const s = rows.get(r.source);
    const t = rows.get(r.target);
    if (s) inferred ? s.inferredOut++ : s.out++;
    if (t) inferred ? t.inferredIn++ : t.in++;
  }
  return [...rows.values()];
}

// --- Variants ---------------------------------------------------------------------------------

export const LEVEL_WEIGHT = { core: 3, relevant: 2, context: 1 } as const;

/** Works weighted by level (core 3, relevant 2, context 1), on top of any weight they carry. */
export function weightByLevel(works: CodedWork[]): CodedWork[] {
  return works.map((w) => ({ ...w, weight: weightOf(w) * (w.level ? LEVEL_WEIGHT[w.level] : 1) }));
}

/** Each series counted as a single work: its first volume in the set stands for it. */
export function seriesAsOne(works: CodedWork[]): CodedWork[] {
  const first = new Map<string, CodedWork>();
  for (const w of works) {
    if (!w.series) continue;
    const kept = first.get(w.series);
    const earlier = !kept || (w.seriesPosition ?? Infinity) < (kept.seriesPosition ?? Infinity) || (w.seriesPosition === kept.seriesPosition && w.year < kept.year);
    if (earlier) first.set(w.series, w);
  }
  return works.filter((w) => !w.series || first.get(w.series) === w);
}
