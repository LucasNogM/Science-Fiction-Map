// The stance map's numbers, computed in the page over the works that pass the filters, by the rule
// of the metrics (scripts/lib/metrics.ts: codesOf, stanceMean). Over the whole corpus they are the
// numbers of metrics.json, but for the first period, which also takes the works before 1810;
// tests/unit/stance.test.ts holds them to it.

import type { AppWork } from "../../data/app-data.ts";
import type { Axis } from "../../data/app-metrics.ts";
import { DATA } from "../../data/store.ts";
import { WINDOWS } from "../timeline/mix.ts";

/**
 * A period: a window of the metrics (`i`), the years it holds, `from` included and `to` not, and
 * whether it is the first, which gathers every work before its end.
 */
export type Period = { i: number; start: number; from: number; to: number; early: boolean };

/**
 * The periods: the windows of 20 years that do not overlap, from 1810; the first, 1810–1829, also
 * takes the works before it, so that it reads "before 1830" and no work is left out of the periods.
 */
export const ALL_PERIODS: Period[] = WINDOWS.flatMap((w, i) => ((w[0] - WINDOWS[0]![0]) % 20 === 0 ? [{ i, start: w[0], from: i === 0 ? -Infinity : w[0], to: w[1], early: i === 0 }] : []));

export const inPeriod = (w: AppWork, p: Period) => w.year >= p.from && w.year < p.to;

export type Cell = { n: number; mean: number; se: number };

export type Table = {
  /** The periods shown: an empty one at either end is left out, an empty one between stays. */
  periods: Period[];
  /** The themes shown, by group: the novum groups first, then the questions. */
  groups: { g: (typeof DATA.groups)[number]; codes: string[] }[];
  /** A cell for every period with a work (with FEW works, unless the few are shown); null where none. */
  cells: Map<string, (Cell | null)[]>;
  /** The mean over every work with the theme. */
  all: Map<string, Cell | null>;
  /** Under a filter the robustness check, made on the whole corpus, says nothing. */
  filtered: boolean;
  unknownEndings: number;
};

/** The rules the metrics count by, shared with the other screens that follow the filters. */
import { codesOf, stat, weightOf } from "../../data/live.ts";
export { codesOf, stat, weightOf };

/**
 * Below this many works a mark is hatched, too few to read alone, on every screen
 * (docs/visual-system.md, "Uncertainty marks"). The metrics make their findings from more.
 */
export const FEW = 3;

/** A period of all the works: their number, and their mean on each axis (the horizon without unknown endings). */
export type Row = { p: Period; n: number; m: Record<Axis, Cell | null> };

const AXES: Axis[] = ["society", "novum", "horizon"];

/**
 * All the works, period by period (the view "All works"): each work counts once, weighted as the
 * metrics weigh it; the empty periods at either end are left out.
 */
export function overallRows(works: AppWork[]): Row[] {
  const rows = ALL_PERIODS.map((p) => {
    const ws = works.filter((w) => inPeriod(w, p));
    const m = Object.fromEntries(AXES.map((a) => [a, stat(ws.filter((w) => a !== "horizon" || !w.stance.horizonUnknown).map((w) => [w.stance[a], weightOf(w)] as [number, number]))])) as Record<Axis, Cell | null>;
    return { p, n: ws.length, m };
  });
  const first = rows.findIndex((r) => r.n);
  const last = rows.map((r) => r.n > 0).lastIndexOf(true);
  return first < 0 ? [] : rows.slice(first, last + 1);
}

/** Two groups of works, period by period: their number, and their mean on each axis. */
export type SplitRow = { p: Period; n: [number, number]; m: Record<Axis, [Cell | null, Cell | null]> };

/**
 * The works split in two by `inFirst` (the anglophone works and the rest, in Traditions), period by
 * period, each work counted once as in overallRows; the periods empty in both at either end are left
 * out. Over the whole corpus, from 1830, the numbers of the findings' Table 38.
 */
export function splitRows(works: AppWork[], inFirst: (w: AppWork) => boolean): SplitRow[] {
  const mean = (ws: AppWork[], a: Axis) => stat(ws.filter((w) => a !== "horizon" || !w.stance.horizonUnknown).map((w) => [w.stance[a], weightOf(w)] as [number, number]));
  const rows = ALL_PERIODS.map((p) => {
    const ws = works.filter((w) => inPeriod(w, p));
    const g: [AppWork[], AppWork[]] = [ws.filter(inFirst), ws.filter((w) => !inFirst(w))];
    const m = Object.fromEntries(AXES.map((a) => [a, [mean(g[0], a), mean(g[1], a)]])) as SplitRow["m"];
    return { p, n: [g[0].length, g[1].length] as [number, number], m };
  });
  const first = rows.findIndex((r) => r.n[0] + r.n[1]);
  const last = rows.map((r) => r.n[0] + r.n[1] > 0).lastIndexOf(true);
  return first < 0 ? [] : rows.slice(first, last + 1);
}

/**
 * The map over the given works, by the rule of the metrics: a work counts for its novum codes and
 * its questions of weight 2 or more, and the horizon leaves out unknown endings. Unless `few`, the
 * cells of fewer than FEW works are left out, and the periods and themes they leave empty with them.
 */
export function stanceTable(works: AppWork[], axis: Axis, filtered: boolean, few = false): Table {
  const per = new Map<string, [number, number][][]>();
  const all = new Map<string, [number, number][]>();
  let unknownEndings = 0;
  for (const w of works) {
    if (axis === "horizon" && w.stance.horizonUnknown) {
      unknownEndings++;
      continue;
    }
    const k = ALL_PERIODS.findIndex((p) => inPeriod(w, p));
    const v: [number, number] = [w.stance[axis], weightOf(w)];
    for (const c of codesOf(w)) {
      if (!all.has(c)) {
        all.set(c, []);
        per.set(c, ALL_PERIODS.map(() => []));
      }
      all.get(c)!.push(v);
      if (k >= 0) per.get(c)![k]!.push(v);
    }
  }
  const shown = (cell: Cell | null) => (cell && (few || cell.n >= FEW) ? cell : null);
  const cellsAll = new Map([...per].map(([c, ps]) => [c, ps.map((vs) => shown(stat(vs)))]));
  const used = ALL_PERIODS.map((_, k) => [...cellsAll.values()].some((cs) => cs[k]));
  const first = used.indexOf(true);
  const last = used.lastIndexOf(true);
  const keep = first < 0 ? [] : ALL_PERIODS.map((_, k) => k).slice(first, last + 1);
  const cells = new Map([...cellsAll].map(([c, cs]) => [c, keep.map((k) => cs[k]!)]));
  const means = new Map([...all].map(([c, vs]) => [c, shown(stat(vs))]));
  // A theme with no cell in the periods shown leaves the map, and a group with no theme with it.
  const groups = DATA.groups
    .map((g) => ({ g, codes: Object.keys(DATA.codes).filter((c) => DATA.codes[c]!.group === g.id && cells.get(c)?.some(Boolean)) }))
    .filter((x) => x.codes.length);
  return { periods: keep.map((k) => ALL_PERIODS[k]!), groups, cells, all: means, filtered, unknownEndings };
}
