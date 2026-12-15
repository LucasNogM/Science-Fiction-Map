// Writes the numbers behind the findings (docs/findings.md) as readable, numbered tables, so that
// each claim can cite a table and a reviewer can check it without running code. The numbers come
// from data/ through the same functions as the page's metrics; the robustness marks come from
// src/generated/metrics.json, so run export-metrics.ts first.
//
//   node scripts/findings-tables.ts

import fs from "node:fs";
import path from "node:path";

import type { AppMetrics } from "../src/data/app-metrics.ts";
import { Author, Codebook, Era, Event, Lineage, Relation, Tradition } from "../src/data/schema.ts";
import {
  associations,
  canonDivergence,
  codeShares,
  codesOf,
  gaps,
  prevalence,
  resonance,
  seriesAsOne,
  share,
  stanceByCode,
  stanceByCodeWindows,
  stanceGaps,
  stanceMean,
  weightByLevel,
  windows,
  type Axis,
  type CodedWork,
  type StanceMean,
} from "./lib/metrics.ts";
import { loadMetricsData } from "./lib/metrics-data.ts";
import { withToc } from "./lib/toc.ts";

const root = path.join(import.meta.dirname, "..", "..");
const dataDir = path.join(root, "data");
const outFile = path.join(root, "review", "metrics", "findings-tables.md");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
const metrics = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "..", "src", "generated", "metrics.json"), "utf8")) as AppMetrics;

const codebook = Codebook.parse(read("codebook.json"));
const { works, control, finalists, records } = loadMetricsData(dataDir);
const relations = Relation.array().parse(read("relations.json"));
const events = Event.array().parse(read("events.json"));
const lineages = Lineage.array().parse(read("lineages.json"));
const traditionName = new Map(Tradition.array().parse(read("traditions.json")).map((t) => [t.id, t.name.en]));
const eraName = new Map(Era.array().parse(read("eras.json")).map((e) => [e.id, e.name.en]));
const authorName = new Map(Author.array().parse(read("authors.json")).map((a) => [a.id, a.name]));
const record = new Map(records.map((w) => [w.id, w]));
const eventLabel = new Map(events.map((e) => [e.id, e.label.en]));

// --- Formatting -----------------------------------------------------------------------------------

const cell = (s: string) => s.replace(/\|/g, "\\|");
const title = (id: string) => {
  const w = record.get(id);
  return w ? `*${cell(w.titles.en ?? w.titles.main)}*` : id;
};
const byline = (id: string) => {
  const w = record.get(id);
  if (!w) return id;
  const names = [...w.authors, ...(w.editors ?? [])].map((a) => authorName.get(a) ?? a);
  return `${title(id)} (${cell(names[0] ?? "anonymous")}${names.length > 1 ? " et al." : ""}, ${w.year})`;
};
const codeLabel = new Map(codebook.codes.map((c) => [c.id, c.label.en]));
const label = (code: string) => codeLabel.get(code) ?? code;
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const signed = (x: number, digits = 2) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toFixed(digits)}`;
const mean = (m: StanceMean | null) => (m ? `${signed(m.mean)} ± ${m.se.toFixed(2)} (${m.n})` : "–");
const span = (start: number, end: number) => `${start}–${end - 1}`;
const AXES: Axis[] = ["society", "novum", "horizon"];

const finding = new Map(metrics.robustness.findings.map((f) => [f.id, f]));
const robustMark = (id: string) => {
  const f = finding.get(id);
  return f ? (f.robust ? "robust" : "not robust") : "–";
};

// Non-overlapping 20-year eras for the tables (the metrics use windows advancing by 5).
const ERA = { start: 1810, width: 20, step: 20, minWorks: 10 };
const eras = windows(works, ERA);
const precursors = works.filter((w) => w.year < ERA.start);
const eraHead = eras.map((e) => `${span(e.start, e.end)}${e.partial ? "*" : ""}`);

const used = new Set(works.flatMap((w) => [...w.novum, ...w.questions.map((q) => q.code)]));
const groupOrder = new Map(codebook.groups.map((g, i) => [g.id, i]));
const codes = codebook.codes
  .filter((c) => used.has(c.id))
  .sort((a, b) => (a.family === b.family ? 0 : a.family === "novum" ? -1 : 1) || groupOrder.get(a.group)! - groupOrder.get(b.group)!)
  .map((c) => c.id);
const groupLabel = new Map(codebook.groups.map((g) => [g.id, g.label.en]));
const codeGroup = new Map(codebook.codes.map((c) => [c.id, c.group]));
const carriers = (list: CodedWork[], code: string) => list.filter((w) => codesOf(w).has(code));
const has = (code: string) => (w: CodedWork) => codesOf(w).has(code);

// --- Document -------------------------------------------------------------------------------------

const lines: string[] = [];
let tableCount = 0;
const section = (heading: string, intro?: string) => {
  lines.push(`## ${heading}`, "");
  if (intro) lines.push(intro, "");
};
const table = (caption: string, note: string | null, head: string[], rows: (string | number)[][]) => {
  tableCount += 1;
  lines.push(`**Table ${tableCount}. ${caption}**`, "");
  if (note) lines.push(note, "");
  lines.push(`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`);
  for (const row of rows) lines.push(`| ${row.join(" | ")} |`);
  lines.push("");
};

const unknownHorizon = works.filter((w) => w.horizonUnknown).length;
lines.push(
  "# Tables behind the findings (phase 6)",
  "",
  "**Contents**",
  "",
  "<!-- toc -->",
  "<!-- /toc -->",
  "",
  "## Introduction",
  "",
  `The numbers that [the findings](../../docs/findings.md) cite, as numbered tables. Written by \`web/scripts/findings-tables.ts\` from \`data/\`, with the functions of the page's metrics (\`web/scripts/lib/metrics.ts\`); the robustness marks come from [the robustness check](robustness.md).`,
  "",
  `- **The corpus:** ${works.length} works. Each work counts once; a collection, anthology or fix-up that reprints works of the corpus counts for its other pieces, so shares are weighted. Counts (n, k) are works.`,
  `- **Codes:** a question counts at weight 2 or more; a novum code whenever it is listed.`,
  `- **Stance:** means from −2 to +2, as mean ± standard error (works). Horizon means leave out the ${unknownHorizon} works whose ending no accessible source tells.`,
  `- **Eras:** to keep the tables short they use 20-year eras that do not overlap, from 1810; the metrics and the robustness check use windows advancing by 5 years. An era marked * is cut at the present. A share over fewer than 10 works is shown as ·. The ${precursors.length} works before 1810 fall outside the windows.`,
  `- **Robust:** the finding holds in every variant that bears on it (protocol, section 13); "–" means it was not a candidate.`,
  "",
);

// --- The corpus -----------------------------------------------------------------------------------

section("The corpus");
const levelCount = (list: CodedWork[], l: string) => list.filter((w) => w.level === l).length;
const eraRow = (name: string, list: CodedWork[]) => [
  name,
  list.length,
  list.reduce((s, w) => s + (w.weight ?? 1), 0).toFixed(1),
  levelCount(list, "core"),
  levelCount(list, "relevant"),
  levelCount(list, "context"),
  list.length ? pct(list.filter((w) => w.tradition === "anglophone").length / list.length) : "–",
  new Set(list.map((w) => w.tradition)).size,
  list.length ? pct(list.filter((w) => w.woman).length / list.length) : "–",
  list.filter((w) => w.horizonUnknown).length,
];
table(
  "Works per era",
  "Weighted: the works as the shares count them. Anglophone: primary tradition. Women: a woman among the authors or editors.",
  ["Era", "Works", "Weighted", "Core", "Relevant", "Context", "Anglophone", "Traditions", "Women", "Horizon unknown"],
  [eraRow("before 1810", precursors), ...eras.map((e) => eraRow(`${span(e.start, e.end)}${e.partial ? "*" : ""}`, e.works)), eraRow("all", works)],
);

const byTradition = new Map<string, CodedWork[]>();
for (const w of works) byTradition.set(w.tradition!, [...(byTradition.get(w.tradition!) ?? []), w]);
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2]! : Math.round((s[s.length / 2 - 1]! + s[s.length / 2]!) / 2);
};
table(
  "Works per primary tradition",
  null,
  ["Tradition", "Works", "Share", "Core", "First", "Median year", "Since 1950", "Women"],
  [...byTradition.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([t, list]) => [
      traditionName.get(t) ?? t,
      list.length,
      pct(list.length / works.length),
      levelCount(list, "core"),
      Math.min(...list.map((w) => w.year)),
      median(list.map((w) => w.year)),
      list.filter((w) => w.year >= 1950).length,
      list.filter((w) => w.woman).length,
    ]),
);

const formats = new Map<string, number>();
for (const w of records) formats.set(w.format, (formats.get(w.format) ?? 0) + 1);
table(
  "Works per format",
  null,
  ["Format", "Works", "Share"],
  [...formats.entries()].sort((a, b) => b[1] - a[1]).map(([f, n]) => [f, n, pct(n / records.length)]),
);

// --- 1. Themes ------------------------------------------------------------------------------------

section("1. Themes", "Question 1: when each idea and question appears, how widespread it becomes, and when it fades.");

const firstCarrier = (code: string) => [...works].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id)).find(has(code));
const trendText = (code: string) => {
  const f = finding.get(`trend:${code}`);
  const m = f?.statement.match(/^(rises|falls) over time, by ([\d.]+)/);
  return m ? `${m[1] === "rises" ? "+" : "−"}${m[2]} (${f!.robust ? "robust" : "not robust"})` : "–";
};
const peakText = (code: string) => {
  const f = finding.get(`peak:${code}`);
  const m = f?.statement.match(/^peaks in (\d+–\d+)( \(the latest)?/);
  return m ? `${m[1]}${m[2] ? "*" : ""} (${f!.robust ? "robust" : "not robust"})` : "–";
};
table(
  "Each code: how many works carry it, its first work, its peak and its trend",
  "Share: of the whole corpus, weighted. Peak: the 20-year window (advancing by 5, with 20 works or more) where the share is highest. Trend: the slope of the share over the windows, in percentage points a decade. Peak and trend are computed for codes in 30 works or more.",
  ["Code", "Family", "Group", "Works", "Share", "First work", "Peak", "Trend (pp a decade)"],
  codes.map((code) => {
    const first = firstCarrier(code);
    return [
      label(code),
      codebook.codes.find((c) => c.id === code)!.family,
      groupLabel.get(codeGroup.get(code)!) ?? "",
      carriers(works, code).length,
      pct(share(works, has(code)).share),
      first ? byline(first.id) : "–",
      peakText(code),
      trendText(code),
    ];
  }),
);

table(
  "Share of each code per era",
  `Works per era: ${eras.map((e) => `${span(e.start, e.end)} ${e.works.length}`).join(", ")}.`,
  ["Code", ...eraHead],
  codes.map((code) => [label(code), ...prevalence(works, code, ERA).map((p) => (p.n < ERA.minWorks ? "·" : pct(p.share)))]),
);

const MODES = ["originates", "develops", "conventional", "subverts", "satirizes"] as const;
const novumCodes = codes.filter((c) => codebook.codes.find((x) => x.id === c)!.family === "novum");
table(
  "Life cycle of each novum: its modes over time",
  "The modes of the works that carry the code as a novum, in all and per period. Per period: originates or develops / conventional / subverts or satirizes. Conventional from: the first era in which conventional uses are half or more of the code's works (5 works or more).",
  ["Novum", "First work", ...MODES, "Before 1900", "1900–1949", "1950–1989", "1990 on", "Conventional from"],
  novumCodes.map((code) => {
    const list = works.filter((w) => w.novum.includes(code)).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
    const modeOf = (w: CodedWork) => w.modes?.[w.novum.indexOf(code)] ?? "unknown";
    const count = (sub: CodedWork[], ms: string[]) => sub.filter((w) => ms.includes(modeOf(w))).length;
    const period = (from: number, to: number) => {
      const sub = list.filter((w) => w.year >= from && w.year < to);
      return sub.length ? `${count(sub, ["originates", "develops"])} / ${count(sub, ["conventional"])} / ${count(sub, ["subverts", "satirizes"])}` : "–";
    };
    const conventional = eras.find((e) => {
      const sub = e.works.filter((w) => w.novum.includes(code));
      return sub.length >= 5 && count(sub, ["conventional"]) * 2 >= sub.length;
    });
    return [
      label(code),
      list[0] ? byline(list[0].id) : "–",
      ...MODES.map((m) => count(list, [m])),
      period(0, 1900),
      period(1900, 1950),
      period(1950, 1990),
      period(1990, 3000),
      conventional ? span(conventional.start, conventional.end) : "–",
    ];
  }),
);

const assoc = associations(works, 5)
  .filter((a) => a.lift >= 1.5)
  .sort((a, b) => b.lift - a.lift);
table(
  "Strongest associations between codes",
  "Pairs in 5 works or more with a lift of 1.5 or more: how many times more often they occur together than chance would give. The first 15 were tested for robustness.",
  ["Code", "Code", "Together", "Expected", "Lift", "Robust"],
  assoc.slice(0, 40).map((a) => [label(a.a), label(a.b), a.together, a.expected.toFixed(1), a.lift.toFixed(2), robustMark(`association:${a.a}|${a.b}`)]),
);

const commonPairs = associations(works, 15).sort((a, b) => b.together - a.together);
table(
  "Most frequent pairs of codes",
  "The pairs that occur together most often, whatever the lift.",
  ["Code", "Code", "Together", "Expected", "Lift"],
  commonPairs.slice(0, 20).map((a) => [label(a.a), label(a.b), a.together, a.expected.toFixed(1), a.lift.toFixed(2)]),
);

const allGaps = gaps(works);
const bigGaps = allGaps.filter((g) => g.expected >= 6).sort((a, b) => b.expected - a.expected);
const familyOf = (code: string) => codebook.codes.find((c) => c.id === code)!.family;
table(
  "Gaps: pairs of codes that seldom meet",
  `Pairs expected in 3 works or more that occur in no more than a third of that: ${allGaps.length} pairs in all, ${allGaps.filter((g) => familyOf(g.a) === "novum" && familyOf(g.b) === "novum").length} of them two novum codes (a work has at most three, so such pairs are rare by construction). ${bigGaps.length} are expected in 6 works or more; shown, the 40 expected in most.`,
  ["Code", "Code", "Families", "Together", "Expected"],
  bigGaps.slice(0, 40).map((g) => [label(g.a), label(g.b), `${familyOf(g.a)} + ${familyOf(g.b)}`, g.together, g.expected.toFixed(1)]),
);

const signName = (s: number) => (s < 0 ? "negative" : s > 0 ? "positive" : "zero");
table(
  "Gaps of stance: a code that seldom takes a sign",
  "Combinations of code and stance sign expected in 3 works or more that occur in 1 or none.",
  ["Code", "Axis", "Sign", "Observed", "Expected"],
  stanceGaps(works).map((g) => [label(g.code), g.axis, signName(g.sign), g.observed, g.expected.toFixed(1)]),
);

// --- 2. Stance ------------------------------------------------------------------------------------

section("2. Stance", "Question 2: where science fiction expressed fear and where hope, by theme and by period.");

const stanceRow = (name: string, list: CodedWork[]) => [name, list.length, ...AXES.map((a) => mean(stanceMean(list, a, 5)))];
table(
  "Stance of the corpus per era",
  "Society: how the work judges the society it shows. Novum: how it judges its speculative element. Horizon: where its ending points.",
  ["Era", "Works", "Society", "Novum", "Horizon"],
  [stanceRow("before 1810", precursors), ...eras.map((e) => stanceRow(`${span(e.start, e.end)}${e.partial ? "*" : ""}`, e.works)), stanceRow("all", works)],
);

const variantSets: [string, CodedWork[]][] = [
  ["base", works],
  ["weighted by level", weightByLevel(works)],
  ["each series as one work", seriesAsOne(works)],
];
table(
  "Society and horizon per era, under the variants",
  "The era means of the table above recomputed with works weighted by level (core 3, relevant 2, context 1) and with each series counted as its first volume. Means only; eras with fewer than 5 works are shown as ·.",
  ["Era", ...variantSets.flatMap(([name]) => [`Society, ${name}`, `Horizon, ${name}`])],
  eras.map((e) => [
    `${span(e.start, e.end)}${e.partial ? "*" : ""}`,
    ...variantSets.flatMap(([, list]) => {
      const inEra = list.filter((w) => w.year >= e.start && w.year < e.end);
      return (["society", "horizon"] as const).map((a) => {
        const m = stanceMean(inEra, a, 5);
        return m ? signed(m.mean) : "·";
      });
    }),
  ]),
);

table(
  "Stance per level of relevance",
  "Core works are those the histories treat as landmarks; context works represent their time and place (protocol, section 4).",
  ["Level", "Works", "Society", "Novum", "Horizon"],
  (["core", "relevant", "context"] as const).map((l) => stanceRow(l, works.filter((w) => w.level === l))),
);

const stanceCodes = codes.filter((c) => stanceByCode(works, c, "society"));
table(
  "Stance by code over the whole corpus",
  "Codes in 5 works or more, sorted by the horizon mean. Robust: tested for codes in 30 works or more whose mean is at least two standard errors from 0; \"–\" for the others.",
  ["Code", "Works", "Society", "Novum", "Horizon", "Society robust", "Horizon robust"],
  stanceCodes
    .map((c) => ({ c, s: AXES.map((a) => stanceByCode(works, c, a)) }))
    .sort((a, b) => (b.s[2]?.mean ?? -9) - (a.s[2]?.mean ?? -9))
    .map(({ c, s }) => [label(c), carriers(works, c).length, ...s.map(mean), robustMark(`stance:${c}:society`), robustMark(`stance:${c}:horizon`)]),
);

const frequent = [...codes].sort((a, b) => carriers(works, b).length - carriers(works, a).length).slice(0, 30);
for (const axis of ["horizon", "society"] as const) {
  table(
    `${axis === "horizon" ? "Horizon" : "Society"} by code per era`,
    `The 30 most frequent codes; the mean over the era's works with the code, when they are 5 or more.`,
    ["Code", ...eraHead],
    frequent.map((c) => {
      const rows = stanceByCodeWindows(works, c, axis, ERA, 5);
      return [label(c), ...eras.map((e) => {
        const v = rows.find((r) => r.start === e.start)?.value;
        return v ? `${signed(v.mean)} (${v.n})` : "·";
      })];
    }),
  );
}

const inEra = (list: CodedWork[], e: { start: number; end: number }) => list.filter((w) => w.year >= e.start && w.year < e.end);
const utopias = (list: CodedWork[]) => list.filter(has("alternative-society"));
table(
  "The alternative society: how its works judge their society, per era, under the variants",
  "The works with an alternative society as a novum. Base: mean ± standard error (works); the variants weight works by level and count each series as one work. Eras with fewer than 5 such works are shown as ·.",
  ["Era", "Base", "Weighted by level", "Each series as one work"],
  eras.map((e) => [
    `${span(e.start, e.end)}${e.partial ? "*" : ""}`,
    ...variantSets.map(([name, list]) => {
      const m = stanceMean(utopias(inEra(list, e)), "society", 5);
      return name === "base" ? mean(m) : m ? signed(m.mean) : "·";
    }),
  ]),
);

// --- 3. Turning points ----------------------------------------------------------------------------

section("3. Turning points", `Question 3: which works changed what came after them. Novelty: how far a work departs from the ${metrics.k} works before it; transience: from the ${metrics.k} after it; resonance: novelty minus transience (protocol, section 13).`);

const rankOf = (list: ReturnType<typeof resonance>) =>
  new Map(
    list
      .filter((r) => r.resonance !== null)
      .sort((a, b) => b.resonance! - a.resonance!)
      .map((r, i) => [r.id, i + 1]),
  );
const base = resonance(works, metrics.k);
const baseRank = rankOf(base);
const rank10 = rankOf(resonance(works, 10));
const rank40 = rankOf(resonance(works, 40));
const rankSeries = rankOf(resonance(seriesAsOne(works), metrics.k));
const byId = new Map(base.map((r) => [r.id, r]));
const measured = base.filter((r) => r.resonance !== null);
table(
  "The most resonant works",
  `Of ${works.length} works, ${measured.length} can be measured; the first ${metrics.k} have no novelty and the last ${metrics.k} (from ${Math.min(...base.filter((r) => r.transience === null && r.novelty !== null).map((r) => r.year))}) no transience. Ranks under K = 10, K = 40 and with each series as one work; "–" where the variant leaves the work out. The first 20 were tested for robustness (they hold if they stay among the first 50).`,
  ["Rank", "Work", "Novelty", "Transience", "Resonance", "K = 10", "K = 40", "Series as one", "Robust"],
  [...baseRank.entries()].slice(0, 30).map(([id, r]) => {
    const x = byId.get(id)!;
    return [r, byline(id), x.novelty!.toFixed(3), x.transience!.toFixed(3), x.resonance!.toFixed(3), rank10.get(id) ?? "–", rank40.get(id) ?? "–", rankSeries.get(id) ?? "–", robustMark(`resonance:${id}`)];
  }),
);

table(
  "The most novel works",
  "Novelty alone: the works that departed most from the works just before them, whether or not later works followed.",
  ["Rank", "Work", "Novelty", "Resonance"],
  base
    .filter((r) => r.novelty !== null)
    .sort((a, b) => b.novelty! - a.novelty!)
    .slice(0, 20)
    .map((r, i) => [i + 1, byline(r.id), r.novelty!.toFixed(3), r.resonance === null ? "too recent" : r.resonance.toFixed(3)]),
);
const quantile = (xs: number[], q: number) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * (s.length - 1)))]!;
};
const novelties = base.filter((r) => r.novelty !== null).map((r) => r.novelty!);
const resonances = measured.map((r) => r.resonance!);
lines.push(
  `Over all ${novelties.length} works with a novelty, it ranges from ${Math.min(...novelties).toFixed(3)} to ${Math.max(...novelties).toFixed(3)}, with a median of ${quantile(novelties, 0.5).toFixed(3)} (10th percentile ${quantile(novelties, 0.1).toFixed(3)}). Over the ${resonances.length} works with a resonance, it ranges from ${Math.min(...resonances).toFixed(3)} to ${Math.max(...resonances).toFixed(3)}, with a median of ${signed(quantile(resonances, 0.5), 3)}; ${resonances.filter((x) => Math.abs(x) <= 0.05).length} lie within 0.05 of zero.`,
  "",
);

const resonanceByEra = eras.map((e) => {
  const list = e.works.map((w) => byId.get(w.id)!).filter((r) => r.resonance !== null);
  const top = list.filter((r) => (baseRank.get(r.id) ?? Infinity) <= 50).length;
  return [`${span(e.start, e.end)}${e.partial ? "*" : ""}`, list.length, list.length ? signed(list.reduce((s, r) => s + r.resonance!, 0) / list.length, 3) : "–", top];
});
table("Resonance per era", "Measured works, their mean resonance, and how many are among the 50 most resonant.", ["Era", "Measured", "Mean resonance", "In the first 50"], resonanceByEra);

// --- 4. Descent -----------------------------------------------------------------------------------

section("4. Descent", "Question 4: which works demonstrably shaped, answered or rewrote which others. Answered by the relations and the lineages; the counts below only describe them.");

const types = [...new Set(relations.map((r) => r.type))].sort();
const evidences = ["documented", "contested", "inferred"];
table(
  "Relations by type and evidence",
  null,
  ["Type", ...evidences, "All"],
  [...types.map((t) => [t, ...evidences.map((e) => relations.filter((r) => r.type === t && r.evidence === e).length), relations.filter((r) => r.type === t).length]), ["all", ...evidences.map((e) => relations.filter((r) => r.evidence === e).length), relations.length]],
);

const descentRows = metrics.descent.map(([id, inn, out, inferredIn, inferredOut]) => ({ id, inn, out, inferredIn, inferredOut }));
table(
  "Works with the most later works related to them",
  "Out: relations to later works, documented or contested; inferred ones apart. The 25 with most.",
  ["Work", "Out", "In", "Inferred out", "Inferred in"],
  [...descentRows].sort((a, b) => b.out - a.out || b.inferredOut - a.inferredOut).slice(0, 25).map((d) => [byline(d.id), d.out, d.inn, d.inferredOut, d.inferredIn]),
);
table(
  "Works with the most earlier works related to them",
  "In: relations from earlier works, documented or contested. The 15 with most.",
  ["Work", "In", "Out", "Inferred in", "Inferred out"],
  [...descentRows].sort((a, b) => b.inn - a.inn || b.inferredIn - a.inferredIn).slice(0, 15).map((d) => [byline(d.id), d.inn, d.out, d.inferredIn, d.inferredOut]),
);
table(
  "Lineages",
  null,
  ["Lineage", "Steps", "From", "To", "Traditions"],
  lineages.map((l) => {
    const ys = l.steps.map((s) => record.get(s.work)!.year);
    return [cell(l.title.en), l.steps.length, `${byline(l.steps[0]!.work)}`, `${byline(l.steps.at(-1)!.work)}`, new Set(l.steps.map((s) => record.get(s.work)!.traditions[0])).size + ` (${Math.min(...ys)}–${Math.max(...ys)})`];
  }),
);
const related = new Set(relations.flatMap((r) => [r.source, r.target]));
lines.push(`${related.size} of the ${works.length} works take part in at least one relation.`, "");

// --- 5. Anticipation and reaction -----------------------------------------------------------------

section("5. Anticipation and reaction", "Question 5: what the genre imagined before it happened, and what it took up only afterwards.");

const ant = metrics.anticipation;
table(
  "Events and the novum they realised",
  "Earliest: the first work, up to the event's year, with one of the event's codes as a novum. Before and after: the share of works with one of the codes (as novum or question) in the 20 years before the event and the 20 years from it, as share (works with it / works). Imagined by: works the event's record names as having imagined it.",
  ["Year", "Event", "Codes", "Earliest work", "Lead (years)", "Before", "After", "Change (points)", "Imagined by"],
  [...ant]
    .sort((a, b) => a.year - b.year)
    .map((a) => [
      a.year,
      cell(eventLabel.get(a.event) ?? a.event),
      a.codes.map(label).join(", "),
      a.earliest ? byline(a.earliest.id) : "none",
      a.lead ?? "–",
      `${pct(a.before.share)} (${a.before.k}/${a.before.n})`,
      `${pct(a.after.share)} (${a.after.k}/${a.after.n})`,
      signed((a.after.share - a.before.share) * 100, 1),
      a.anticipatedBy.length ? a.anticipatedBy.map(title).join(", ") : "–",
    ]),
);
const withLead = ant.filter((a) => a.lead !== null);
lines.push(
  `${ant.length} of the ${events.length} events carry novum codes; ${withLead.length} have an earlier work with one of them (median lead ${median(withLead.map((a) => a.lead!))} years); the share rises after ${ant.filter((a) => a.after.share > a.before.share).length} of them and falls after ${ant.filter((a) => a.after.share < a.before.share).length}. It rises by 7 points or more after ${ant.filter((a) => a.after.share - a.before.share >= 0.07).length} events (${ant.filter((a) => a.after.share - a.before.share >= 0.07 && a.year >= 1938 && a.year <= 1960).length} of them in 1938–1960) and falls by 7 points or more after ${ant.filter((a) => a.before.share - a.after.share >= 0.07).length} (${ant.filter((a) => a.before.share - a.after.share >= 0.07 && a.year >= 1938 && a.year <= 1960).length} in 1938–1960).`,
  "",
);

// --- 6. Traditions --------------------------------------------------------------------------------

section("6. Traditions", "Question 6: how different literary traditions treated the same ideas. Groups of 10 works or more.");

const groupTables = (kind: string, groupsOf: (w: CodedWork) => string[], name: (g: string) => string) => {
  const groups = new Map<string, CodedWork[]>();
  for (const w of works) for (const g of groupsOf(w)) groups.set(g, [...(groups.get(g) ?? []), w]);
  const kept = [...groups.entries()].filter(([, list]) => list.length >= 10).sort((a, b) => b[1].length - a[1].length);
  table(
    `Stance per ${kind}`,
    null,
    [kind[0]!.toUpperCase() + kind.slice(1), "Works", "Since 1950", "Society", "Novum", "Horizon"],
    kept.map(([g, list]) => [name(g), list.length, list.filter((w) => w.year >= 1950).length, ...AXES.map((a) => mean(stanceMean(list, a, 10)))]),
  );
  table(
    `The most distinctive codes per ${kind}`,
    "For each group, the codes it carries most out of proportion: the share in the group over the share in the rest of the corpus, for codes in 5 works or more of the group. As code: share in the group vs the rest (works).",
    [kind[0]!.toUpperCase() + kind.slice(1), "Over-represented", "Under-represented"],
    kept.map(([g, list]) => {
      const rest = works.filter((w) => !list.includes(w));
      const rows = codes
        .map((c) => {
          const inGroup = share(list, has(c));
          const outside = share(rest, has(c));
          return { c, inGroup, outside, ratio: outside.share ? inGroup.share / outside.share : Infinity };
        })
        .filter((r) => r.outside.k + r.inGroup.k >= 10);
      const over = rows.filter((r) => r.inGroup.k >= 5).sort((a, b) => b.ratio - a.ratio).slice(0, 4);
      const under = rows.filter((r) => r.outside.share >= 0.1).sort((a, b) => a.ratio - b.ratio).slice(0, 3);
      const fmt = (r: (typeof rows)[number]) => `${label(r.c)}: ${pct(r.inGroup.share)} vs ${pct(r.outside.share)} (${r.inGroup.k})`;
      return [name(g), over.map(fmt).join("; "), under.map(fmt).join("; ")];
    }),
  );
};
groupTables("tradition", (w) => [w.tradition!], (g) => traditionName.get(g) ?? g);
groupTables("authorship", (w) => [w.woman ? "woman" : "no-woman"], (g) => (g === "woman" ? "A woman among the authors" : "No woman among the authors"));
groupTables("movement", (w) => w.movements ?? [], (g) => eraName.get(g) ?? g);

// --- 7. Canon and acclaim -------------------------------------------------------------------------

section(
  "7. Canon and acclaim",
  "Question 7: how the canon as seen today differs from what was celebrated at the time. The corpus novels and fix-ups against the Hugo and Nebula best-novel finalists outside the corpus (the control sample, coded lightly), from 1953.",
);

const novels = new Set(records.filter((w) => w.format === "novel" || w.format === "fix-up").map((w) => w.id));
const corpusNovels = works.filter((w) => novels.has(w.id) && w.year >= 1953);
const controlSince = control.filter((w) => w.year >= 1953);
const finalistWorks = new Set(finalists.flatMap((f) => (f.work ? [f.work] : [])));
const anglo = (list: CodedWork[]) => list.filter((w) => w.tradition === "anglophone");
const perWork = (list: CodedWork[], count: (w: CodedWork) => number) => (list.length ? (list.reduce((s, w) => s + count(w), 0) / list.length).toFixed(2) : "–");
const setRow = (name: string, list: CodedWork[]) => [
  name,
  list.length,
  perWork(list, (w) => w.novum.length),
  perWork(list, (w) => w.questions.filter((q) => q.weight >= 2).length),
  list.filter((w) => w.horizonUnknown).length,
  ...AXES.map((a) => mean(stanceMean(list, a, 10))),
];
const wasFinalist = (w: CodedWork) => finalistWorks.has(w.id);
table(
  "The two sets",
  "The awards considered books in English, so the anglophone part of the corpus is the fairer comparison. Nova and questions per work: the mean number of novum codes, and of question codes at weight 2 or more, that a work carries; the finalists outside the corpus are coded lightly, from fewer sources.",
  ["Set", "Works", "Nova per work", "Questions per work", "Horizon unknown", "Society", "Novum", "Horizon"],
  [
    setRow("Corpus novels and fix-ups since 1953", corpusNovels),
    setRow("… anglophone", anglo(corpusNovels)),
    setRow("… anglophone, Hugo or Nebula finalists", anglo(corpusNovels).filter(wasFinalist)),
    setRow("… anglophone, never finalists", anglo(corpusNovels).filter((w) => !wasFinalist(w))),
    setRow("… other traditions", corpusNovels.filter((w) => w.tradition !== "anglophone")),
    setRow("Finalists outside the corpus (coded)", controlSince),
  ],
);
lines.push(
  `Of the corpus novels and fix-ups since 1953, ${corpusNovels.filter(wasFinalist).length} were Hugo or Nebula finalists (${anglo(corpusNovels).filter(wasFinalist).length} of the ${anglo(corpusNovels).length} anglophone ones). ${control.filter((w) => w.horizonUnknown).length} of the coded finalists have an unknown horizon.`,
  "",
);

const divergenceRows = (corpus: CodedWork[]) => canonDivergence(corpus, control, { start: 1950, width: 20, step: 5, minWorks: 10 });
const allNovels = works.filter((w) => novels.has(w.id));
const angloDivergence = new Map(divergenceRows(anglo(allNovels)).map((d) => [d.start, d]));
table(
  "How far the two sets diverge, per window",
  "Jensen–Shannon divergence (0 the same, 1 disjoint) between the mean code profiles of the corpus novels and fix-ups and of the coded finalists, over 20-year windows from 1950 advancing by 5, where both have 10 works or more. With few works the divergence is biased upward.",
  ["Window", "Corpus", "Finalists", "Divergence", "Corpus, anglophone", "Divergence, anglophone"],
  divergenceRows(allNovels).map((d) => {
    const a = angloDivergence.get(d.start);
    return [span(d.start, d.end), d.corpus, d.control, d.divergence === null ? "–" : d.divergence.toFixed(3), a?.corpus ?? "–", a?.divergence == null ? "–" : a.divergence.toFixed(3)];
  }),
);

const cs = codeShares(corpusNovels);
const as = codeShares(anglo(corpusNovels));
const ks = codeShares(controlSince);
const diffs = codes
  .map((c) => ({ c, corpus: cs.get(c) ?? 0, anglo: as.get(c) ?? 0, control: ks.get(c) ?? 0 }))
  .filter((d) => Math.max(d.anglo, d.control) >= 0.03)
  .map((d) => ({ ...d, diff: d.anglo - d.control }));
const diffRow = (d: (typeof diffs)[number]) => [label(d.c), pct(d.corpus), pct(d.anglo), pct(d.control), signed(d.diff * 100, 1)];
table(
  "Codes more frequent in the canon than among the finalists",
  "Since 1953; codes with a share of 3% or more in the anglophone corpus or among the finalists. Difference: anglophone corpus minus finalists, in percentage points.",
  ["Code", "Corpus", "Corpus, anglophone", "Finalists", "Difference"],
  [...diffs].sort((a, b) => b.diff - a.diff).slice(0, 15).map(diffRow),
);
table(
  "Codes more frequent among the finalists than in the canon",
  null,
  ["Code", "Corpus", "Corpus, anglophone", "Finalists", "Difference"],
  [...diffs].sort((a, b) => a.diff - b.diff).slice(0, 15).map(diffRow),
);

// --- Robustness and limits ------------------------------------------------------------------------

section("Robustness and limits");
const kinds = ["trend", "peak", "stance", "resonance", "association"];
table(
  "Candidate findings that are robust",
  "Details in [the robustness check](robustness.md).",
  ["Kind", "Candidates", "Robust"],
  [...kinds.map((k) => {
    const list = metrics.robustness.findings.filter((f) => f.kind === k);
    return [k, list.length, list.filter((f) => f.robust).length];
  }), ["all", metrics.robustness.findings.length, metrics.robustness.findings.filter((f) => f.robust).length]],
);
const peaks = metrics.robustness.findings.filter((f) => f.kind === "peak");
const latest = Math.max(...works.map((w) => w.year));
table(
  "Facts that limit the findings",
  null,
  ["Fact", "Number"],
  [
    ["Works before 1810, outside the windows", precursors.length],
    ...[2015, 2020].map((from) => {
      const list = peaks.filter((f) => f.statement.startsWith(`peaks in ${from}–`) && f.statement.includes("latest"));
      return [`Peaks in the window ${from}–${latest}, cut at the present (robust)`, `${list.length} of ${peaks.length} (${list.filter((f) => f.robust).length})`];
    }),
    [`Works in the window 2015–${latest}`, works.filter((w) => w.year >= 2015).length],
    [`Works in the window 2020–${latest}`, works.filter((w) => w.year >= 2020).length],
    [`Works from 2022 to ${latest}, whose relevance is provisional`, works.filter((w) => w.year >= 2022).length],
    ["Corpus works with an unknown horizon", unknownHorizon],
    ["Coded finalists with an unknown horizon", control.filter((w) => w.horizonUnknown).length],
    ["Books that reprint works of the corpus", records.filter((w) => w.reprints).length],
    ["Works counted with a weight below 1", works.filter((w) => (w.weight ?? 1) < 1).length],
    ["Works with low confidence", records.filter((w) => (w as { confidence?: { level: string } }).confidence?.level === "low").length],
    ["Traditions with fewer than 10 works (left out of the group tables)", [...byTradition.values()].filter((l) => l.length < 10).length],
    ["Works in those traditions", [...byTradition.values()].filter((l) => l.length < 10).reduce((s, l) => s + l.length, 0)],
  ],
);

// --- Addendum: the traditions over time -----------------------------------------------------------
// Added in phase 10 for the essay, at the end so that the tables before keep their numbers.

section(
  "Addendum: the traditions over time",
  "Added in phase 10, for the essay's eras and the Traditions screen's section \"Over time\". Descriptive: the comparison was not part of the robustness check, and outside the anglophone works an era holds a few dozen works of many traditions.",
);
const splitRow = (name: string, list: CodedWork[]) => {
  const a = list.filter((w) => w.tradition === "anglophone");
  const o = list.filter((w) => w.tradition !== "anglophone");
  return [name, a.length, ...AXES.map((x) => mean(stanceMean(a, x, 5))), o.length, ...AXES.map((x) => mean(stanceMean(o, x, 5)))];
};
table(
  "Stance per era, anglophone and other traditions",
  "The anglophone works (primary tradition) against the works of every other tradition together, on the three axes, as in Table 11; means over fewer than 5 works are shown as –.",
  ["Era", "Anglophone works", "Society", "Novum", "Horizon", "Other works", "Society", "Novum", "Horizon"],
  [splitRow("before 1810", precursors), ...eras.map((e) => splitRow(`${span(e.start, e.end)}${e.partial ? "*" : ""}`, e.works)), splitRow("all", works)],
);

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, withToc(lines.join("\n")));
console.log(`findings-tables: ${tableCount} tables -> ${outFile}`);
