// The page's state lives in the address, so any view can be linked and reopened
// (docs/interface.md, "Addresses and navigation"):
//
//   #/<lang>[/<screen>[/<sub>]][?q=&t=&lv=&g=&c=&y=&w=&m=&sg=&sel=&by=&axis=&few=]
//
// `#/<lang>` alone is the home page, which the page opens on. `#/<lang>/work/<id>` opens the work
// panel over the timeline; on any other screen the panel is `sel`. Values are checked here only for
// their form; ids that lead nowhere are dropped by the page.

import { DEFAULT_LANG, LANGS, type Lang } from "../i18n.ts";

/** The screens of the menu; the home page has no name in the address. */
export const SCREENS = ["essay", "timeline", "catalog", "river", "stance", "lineages", "events", "gaps", "tropes", "traditions", "method"] as const;
export type Screen = (typeof SCREENS)[number] | "home";

export const LEVELS = ["core", "relevant", "context"] as const;
export type LevelId = (typeof LEVELS)[number];

export const AXES = ["society", "novum", "horizon"] as const;
export type AxisId = (typeof AXES)[number];

export type ColourBy = "group" | "tradition";

export type Filters = {
  /** Primary traditions. */
  t: string[];
  lv: LevelId[];
  /** Codebook groups. */
  g: string[];
  /** Codebook codes. */
  c: string[];
  /** Year range, both ends included. */
  y: [number, number] | null;
  /** A woman among the authors. */
  w: boolean;
  /** Movement. */
  m: string | null;
  /** Subgenres: a work passes with any of them. */
  sg: string[];
};

export type Address = {
  lang: Lang;
  screen: Screen;
  /** The lineage, the trope, the methodology section or the essay's part a screen opens on. */
  sub: string | null;
  q: string;
  filters: Filters;
  /** The selected work, shown in the panel. */
  sel: string | null;
  by: ColourBy;
  axis: AxisId;
  /** The stance's cells of fewer than 3 works, shown hatched; hidden by default. */
  few: boolean;
};

export const NO_FILTERS: Filters = { t: [], lv: [], g: [], c: [], y: null, w: false, m: null, sg: [] };

export const HOME: Address = { lang: DEFAULT_LANG, screen: "home", sub: null, q: "", filters: NO_FILTERS, sel: null, by: "group", axis: "society", few: false };

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ids = (value: string | null) => (value ?? "").split(",").filter((s) => ID.test(s));
const id = (value: string | null) => (value && ID.test(value) ? value : null);
const oneOf = <T extends string>(list: readonly T[], value: string | null | undefined): value is T => list.includes(value as T);

function years(value: string | null): [number, number] | null {
  const match = /^(\d{3,4})(?:-(\d{3,4}))?$/.exec(value ?? "");
  if (!match) return null;
  const from = Number(match[1]);
  const to = Number(match[2] ?? match[1]);
  return from <= to ? [from, to] : [to, from];
}

export function parseAddress(hash: string): Address {
  const [pathPart = "", query = ""] = hash.replace(/^#/, "").split("?", 2);
  const parts = pathPart.split("/").filter(Boolean);
  const lang: Lang = oneOf(LANGS, parts[0]) ? parts[0] : DEFAULT_LANG;
  const rest = oneOf(LANGS, parts[0]) ? parts.slice(1) : parts;
  const params = new URLSearchParams(query);
  let screen: Screen = "home";
  let sub: string | null = null;
  let sel = id(params.get("sel"));
  if (rest[0] === "work") {
    sel = id(rest[1] ?? null) ?? sel;
    screen = "timeline";
  } else if (oneOf(SCREENS, rest[0])) {
    screen = rest[0];
    sub = id(rest[1] ?? null);
  }
  const by = params.get("by");
  const axis = params.get("axis");
  return {
    lang,
    screen,
    sub,
    q: params.get("q") ?? "",
    filters: {
      t: ids(params.get("t")),
      lv: ids(params.get("lv")).filter((v): v is LevelId => oneOf(LEVELS, v)),
      g: ids(params.get("g")),
      c: ids(params.get("c")),
      y: years(params.get("y")),
      w: params.get("w") === "1",
      m: id(params.get("m")),
      sg: ids(params.get("sg")),
    },
    sel,
    by: by === "tradition" ? "tradition" : "group",
    axis: oneOf(AXES, axis) ? axis : "society",
    few: params.get("few") === "1",
  };
}

/** The address of a state; parameters at their default are left out. */
export function formatAddress(a: Address): string {
  const f = a.filters;
  const params: [string, string][] = [];
  if (a.q) params.push(["q", encodeURIComponent(a.q)]);
  if (f.t.length) params.push(["t", f.t.join(",")]);
  if (f.lv.length) params.push(["lv", f.lv.join(",")]);
  if (f.g.length) params.push(["g", f.g.join(",")]);
  if (f.c.length) params.push(["c", f.c.join(",")]);
  if (f.y) params.push(["y", f.y[0] === f.y[1] ? `${f.y[0]}` : `${f.y[0]}-${f.y[1]}`]);
  if (f.w) params.push(["w", "1"]);
  if (f.m) params.push(["m", f.m]);
  if (f.sg.length) params.push(["sg", f.sg.join(",")]);
  if (a.sel) params.push(["sel", a.sel]);
  if (a.by !== "group") params.push(["by", a.by]);
  if (a.axis !== "society") params.push(["axis", a.axis]);
  if (a.few) params.push(["few", "1"]);
  const query = params.map(([k, v]) => `${k}=${v}`).join("&");
  const where = a.screen === "home" ? "" : `/${a.screen}${a.sub ? `/${a.sub}` : ""}`;
  return `#/${a.lang}${where}${query ? `?${query}` : ""}`;
}

/** The short link to a work: its panel over the timeline. */
export function workAddress(lang: Lang, workId: string): string {
  return `#/${lang}/work/${workId}`;
}

export function filtersActive(f: Filters): number {
  return f.t.length + f.lv.length + f.g.length + f.c.length + (f.y ? 1 : 0) + (f.w ? 1 : 0) + (f.m ? 1 : 0) + f.sg.length;
}
