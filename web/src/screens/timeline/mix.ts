// The novum mix through time (metrics.river): for each 20-year window, the share of each novum group
// in the mix, stacked to 100%. The timeline's floor, the theme river and their data tables read the
// same numbers. Windows are [start, end): 1810 to 1830 holds the works of 1810 to 1829.

import type { AppWork } from "../../data/app-data.ts";
import { share } from "../../data/live.ts";
import { CODE_GROUP, DATA, METRICS, NOVUM_GROUPS } from "../../data/store.ts";
import { formatNumber, type Lang } from "../../i18n.ts";

export const river = METRICS.river;
/**
 * The windows, as [start, end, works, cut at the present, thin]. A window is thin with fewer than 3
 * works, the one line for "too few works" on every screen (docs/visual-system.md, "Uncertainty
 * marks"); the metrics make their findings from more.
 */
export const WINDOWS = river.windows.map(([start, end, n, cut]) => [start, end, n, cut, n < 3 ? 1 : 0] as (typeof river.windows)[number]);

/** The middle year of a window. */
export const cen = (i: number) => (WINDOWS[i]![0] + WINDOWS[i]![1]) / 2;

/** A window by the years it holds: "1810–1829". */
export const wlab = (i: number) => `${WINDOWS[i]![0]}–${WINDOWS[i]![1] - 1}`;

/** The last window that is not cut at the present, and the first that is. */
export const LAST_FULL = WINDOWS.map((w) => w[3]).lastIndexOf(0);
export const FIRST_CUT = WINDOWS.findIndex((w) => w[3]);

/** Whether a work falls in a window. */
export const inWindow = (w: AppWork, i: number) => w.year >= WINDOWS[i]![0] && w.year < WINDOWS[i]![1];

type Window = (typeof WINDOWS)[number];
/** Each group's share of the works in each window, as [share, ci low, ci high]. */
type GroupShares = Record<string, [number, number, number][]>;
/** The novum mix: the windows, each group's shares, and its band stacked to 100%. */
export type Mix = { windows: Window[]; groups: GroupShares; bands: { g: string; lo: number[]; hi: number[] }[] };

/** The groups' shares stacked to 100% in each window; a window with no share at all splits evenly. */
function stack(windows: Window[], groups: GroupShares): Mix["bands"] {
  const tot = windows.map((_, i) => NOVUM_GROUPS.reduce((a, g) => a + (groups[g.id]?.[i]?.[0] ?? 0), 0));
  let cum = windows.map(() => 0);
  return NOVUM_GROUPS.map((g) => {
    const lo = cum;
    const hi = cum.map((c, i) => c + (tot[i] ? (groups[g.id]?.[i]?.[0] ?? 0) / tot[i]! : 1 / NOVUM_GROUPS.length));
    cum = hi;
    return { g: g.id, lo, hi };
  });
}

export const MIX = stack(WINDOWS, river.groups);
/** The mix of the whole corpus, as the metrics wrote it. */
export const WHOLE_MIX: Mix = { windows: WINDOWS, groups: river.groups, bands: MIX };

/**
 * The mix over the works given, by the rule of the metrics (scripts/export-metrics.ts, theme river):
 * in each window, the weighted share of its works with a novum code of the group, stacked to 100%.
 * Over the whole corpus it gives the metrics' numbers. A window with no work is marked thin, and the
 * timeline covers it rather than show an even split.
 */
export function mixOf(works: AppWork[]): Mix {
  const inWin = WINDOWS.map(([start, end]) => works.filter((w) => w.year >= start && w.year < end));
  const windows = WINDOWS.map(([start, end, , cut], i) => [start, end, inWin[i]!.length, cut, inWin[i]!.length < 3 ? 1 : 0] as Window);
  const groups: GroupShares = Object.fromEntries(
    NOVUM_GROUPS.map((g) => [
      g.id,
      inWin.map((ws) => {
        const s = share(ws, (w) => w.novum.some((n) => CODE_GROUP.get(n.code) === g.id));
        return [s.share, s.ci[0], s.ci[1]] as [number, number, number];
      }),
    ]),
  );
  return { windows, groups, bands: stack(windows, groups) };
}

/** The novum codes of each group, in the codebook's order, that some work carries. */
export const GROUP_CODES = new Map(NOVUM_GROUPS.map((g) => [g.id, Object.keys(DATA.codes).filter((c) => CODE_GROUP.get(c) === g.id && METRICS.prevalence[c])]));

/** A code's share in each river window, as [share, ci low, ci high]; zero where no work falls. */
export function codeShares(code: string): [number, number, number][] {
  const byStart = new Map((METRICS.prevalence[code] ?? []).map((p) => [p[0], p]));
  return WINDOWS.map((w) => {
    const p = byStart.get(w[0]);
    return p ? [p[4], p[5], p[6]] : [0, 0, 0];
  });
}

/** A code's share in each river window over the works given, by the metrics' rule; over the whole corpus it gives codeShares. */
export function codeSharesOf(works: AppWork[], code: string): [number, number, number][] {
  return WINDOWS.map(([start, end]) => {
    const ws = works.filter((w) => w.year >= start && w.year < end);
    if (!ws.length) return [0, 0, 0];
    const s = share(ws, (w) => w.novum.some((n) => n.code === code));
    return [s.share, s.ci[0], s.ci[1]];
  });
}

export type Trend = { sign: 1 | -1; perDecade: number; robust: boolean };
export type Peak = { start: number; end: number; robust: boolean };

/** The trend and the peak the robustness check found for each code, with whether they held. */
export const FINDINGS = (() => {
  const trend = new Map<string, Trend>();
  const peak = new Map<string, Peak>();
  for (const f of METRICS.robustness.findings) {
    if (f.kind === "trend") {
      const m = /(rises|falls) over time, by ([\d.]+) percentage points/.exec(f.statement);
      if (m) trend.set(f.subject, { sign: m[1] === "rises" ? 1 : -1, perDecade: Number(m[2]), robust: f.robust });
    } else if (f.kind === "peak") {
      const m = /peaks in (\d+)–(\d+)/.exec(f.statement);
      if (m) peak.set(f.subject, { start: Number(m[1]), end: Number(m[2]), robust: f.robust });
    }
  }
  return { trend, peak };
})();

export const pct = (x: number, lang: Lang) => {
  const v = Math.round(x * 1000) / 10;
  return `${formatNumber(v, lang, v % 1 ? 1 : 0)}%`;
};
