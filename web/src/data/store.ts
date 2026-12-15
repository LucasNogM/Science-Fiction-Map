// The embedded data and the indexes the screens share, built once when the page opens.

import rawData from "../generated/app-data.json";
import rawMetrics from "../generated/metrics.json";
import type { Lang } from "../i18n.ts";
import type { Filters } from "../state/address.ts";
import { searchIndex } from "../state/filters.ts";
import type { AppData, AppEra, AppEvent, AppLineage, AppRelation, AppWork } from "./app-data.ts";
import type { AppMetrics } from "./app-metrics.ts";

// JSON tuples read as plain arrays, so the types the export writes are asserted here.
export const DATA = rawData as unknown as AppData;
export const METRICS = rawMetrics as unknown as AppMetrics;

export const WORKS = DATA.works;
export const WORK = new Map(WORKS.map((w) => [w.id, w]));
export const CODE_GROUP = new Map(Object.entries(DATA.codes).map(([id, c]) => [id, c.group]));
export const NOVUM_GROUPS = DATA.groups.filter((g) => g.family === "novum");

/** The novum groups' inks (docs/visual-system.md, "Novum groups"). */
export const GROUP_INK: Record<string, string> = {
  "minds-machines": "#3d8fe0",
  "life-body": "#2bb98f",
  "space-contact": "#e69f00",
  "time-reality": "#d88fc0",
  "social-orders": "#e8603c",
  catastrophe: "#f0e442",
  "other-novum": "#c4cad0",
};
export const NEUTRAL_INK = "#b3bfcb";

/** The modes of a novum, in the order of an idea's life, and their inks (docs/visual-system.md, "Modes of a novum"). */
export const MODES = ["originates", "develops", "conventional", "subverts", "satirizes"] as const;
export const MODE_INK: Record<string, string> = { originates: "#f0e442", develops: "#e69f00", conventional: "#6b7785", subverts: "#5ec4c0", satirizes: "#9e7bd8" };

/**
 * The scale against chance on the gaps matrix (docs/visual-system.md, "Pairs of codes"): green where a
 * pair meets more often than chance, full at 10 times or more; magenta where less often, full at a
 * third or less, where the gaps are; faint near chance either way, the ground showing through.
 */
export const CHANCE_INK = { more: "#8cd05a", less: "#d01c8b" };
/** A stance gap's outline: the gaps' magenta made lighter, so that a dashed line shows on the bars and the ground. */
export const STANCE_GAP_INK = "#ff5cc0";
export const chanceInk = (ratio: number) => (ratio >= 1 ? CHANCE_INK.more : CHANCE_INK.less);
export const chanceOpacity = (ratio: number) => 0.12 + 0.88 * Math.min(1, ratio >= 1 ? Math.log(ratio) / Math.log(10) : ratio > 0 ? Math.log(1 / ratio) / Math.log(3) : 1);

/** The stance scale, from −2 to +2, and the same inks mixed 20% into the panel. */
export const STANCE_INK = ["#e8603c", "#f0a487", "#c9d1d9", "#9cc9ee", "#4aa3e6"];
const mix = (a: string, b: string, t: number) =>
  `#${[1, 3, 5]
    .map((i) => Math.round(parseInt(b.slice(i, i + 2), 16) + (parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)) * t).toString(16).padStart(2, "0"))
    .join("")}`;
export const STANCE_TINT = STANCE_INK.map((c) => mix(c, "#18212c", 0.2));

/** The group of a work's main novum, which places it on the timeline. */
export const mainGroup = (w: AppWork) => CODE_GROUP.get(w.novum[0]?.code ?? "") ?? "other-novum";

const byYear = (a: AppWork, b: AppWork) => a.year - b.year || a.id.localeCompare(b.id);

/** Relations of each work: the earlier works it draws on and the later works that draw on it. */
export const RELATIONS = new Map<string, { earlier: AppRelation[]; later: AppRelation[] }>();
for (const r of DATA.relations) {
  for (const [id, side] of [
    [r.target, "earlier"],
    [r.source, "later"],
  ] as const) {
    if (!RELATIONS.has(id)) RELATIONS.set(id, { earlier: [], later: [] });
    RELATIONS.get(id)![side].push(r);
  }
}
for (const list of RELATIONS.values()) {
  const year = (r: AppRelation, end: "source" | "target") => WORK.get(r[end])?.year ?? 0;
  list.earlier.sort((a, b) => year(a, "source") - year(b, "source"));
  list.later.sort((a, b) => year(a, "target") - year(b, "target"));
}

export const LINEAGES_OF = new Map<string, AppLineage[]>();
const pushLINEAGES_OF = (k: string, v: AppLineage) => { const l = LINEAGES_OF.get(k); if (l) l.push(v); else LINEAGES_OF.set(k, [v]); };
for (const l of DATA.lineages) for (const s of l.steps) pushLINEAGES_OF(s.work, l);

export const ANTICIPATED = new Map<string, AppEvent[]>();
const pushANTICIPATED = (k: string, v: AppEvent) => { const l = ANTICIPATED.get(k); if (l) l.push(v); else ANTICIPATED.set(k, [v]); };
for (const e of DATA.events) for (const id of e.anticipatedBy ?? []) pushANTICIPATED(id, e);

export const WORKS_BY_PERSON = new Map<string, AppWork[]>();
const pushWORKS_BY_PERSON = (k: string, v: AppWork) => { const l = WORKS_BY_PERSON.get(k); if (l) l.push(v); else WORKS_BY_PERSON.set(k, [v]); };
for (const w of WORKS) for (const p of [...w.authors, ...(w.editors ?? [])]) pushWORKS_BY_PERSON(p, w);
for (const list of WORKS_BY_PERSON.values()) list.sort(byYear);

export const SUBGENRE = new Map(DATA.subgenres.map((s) => [s.id, s]));

export const ERAS = DATA.eras.filter((e) => e.kind === "era");
export const MOVEMENTS = DATA.eras.filter((e) => e.kind === "movement");
export const MOVEMENT = new Map(MOVEMENTS.map((m) => [m.id, m]));

/** How many works each filter value has: primary traditions, movements and subgenres. */
export const PRIMARY_COUNT = new Map<string, number>();
export const MOVEMENT_COUNT = new Map<string, number>();
export const SUBGENRE_COUNT = new Map<string, number>();
for (const w of WORKS) {
  const primary = w.traditions[0] ?? "";
  PRIMARY_COUNT.set(primary, (PRIMARY_COUNT.get(primary) ?? 0) + 1);
  for (const m of w.movements ?? []) MOVEMENT_COUNT.set(m, (MOVEMENT_COUNT.get(m) ?? 0) + 1);
  for (const s of w.subgenres ?? []) SUBGENRE_COUNT.set(s.id, (SUBGENRE_COUNT.get(s.id) ?? 0) + 1);
}

/** The filters with only the values a reader can see and turn off; the rest of an old link is dropped. */
export function knownFilters(f: Filters): Filters {
  return {
    ...f,
    t: f.t.filter((id) => PRIMARY_COUNT.has(id)),
    g: f.g.filter((id) => DATA.groups.some((g) => g.id === id)),
    c: f.c.filter((id) => id in DATA.codes),
    m: f.m && MOVEMENT_COUNT.has(f.m) ? f.m : null,
    sg: f.sg.filter((id) => SUBGENRE_COUNT.has(id)),
  };
}

/** The era a year falls in: the last one to start on or before it. */
export function eraOf(year: number): AppEra | undefined {
  let found: AppEra | undefined;
  for (const e of ERAS) if (e.start <= year) found = e;
  return found;
}

/** Resonance: each measured work's rank, and whether the robustness check holds it. */
const measured = METRICS.resonance.filter((r) => r[3] !== null).sort((a, b) => b[3]! - a[3]!);
const robustness = new Map(METRICS.robustness.findings.filter((f) => f.kind === "resonance").map((f) => [f.subject, f.robust]));
export const RESONANCE = new Map(measured.map((r, i) => [r[0], { rank: i + 1, robust: robustness.get(r[0]) ?? null }]));
export const MEASURED = measured.length;

export const SEARCH = searchIndex(WORKS, DATA.authors);

/**
 * The title readers of each language know. In English, the English title or the original. In
 * Portuguese and Spanish, the title of an edition in the language (the Brazilian one in
 * Portuguese); else the work's own, when written in the language; else, for an original in the
 * Latin alphabet, the original, in its short form if it has one; else the English title.
 */
export function displayTitle(work: AppWork, lang: Lang): string {
  if (lang !== "en") {
    const own = work.titles[lang];
    if (own) return own;
    if (work.language === lang) return work.titles.main;
    if (!work.titles.mainLatin && work.language !== "en") return work.titles.short ?? work.titles.main;
  }
  return work.titles.en ?? work.titles.main;
}

/** Whether a title shown is the original's, whole or short, and so carries the original's language. */
export const isOriginalTitle = (work: AppWork, title: string) => title === work.titles.main || title === work.titles.short;

/** A person's name in the language: its own name for the person where it has one, else the record's. */
export function personName(id: string, lang: Lang): string {
  const a = DATA.authors[id];
  return (lang === "en" ? undefined : a?.nameIn?.[lang]) ?? a?.name ?? id;
}

/** The authors, or the editors of a book with none, as one line. */
export function authorLine(work: AppWork, lang: Lang): string {
  const people = work.authors.length ? work.authors : (work.editors ?? []);
  return people.map((id) => personName(id, lang)).join(", ");
}
