// Computes the metrics of docs/protocol.md, section 13, from data/ and writes them for the page
// (src/generated/metrics.json, typed by src/data/app-metrics.ts), with the robustness table for the
// reviewer (review/metrics/robustness.md).
//
//   node scripts/export-metrics.ts

import fs from "node:fs";
import path from "node:path";

import type { AppMetrics, Axis } from "../src/data/app-metrics.ts";
import { Codebook } from "../src/data/schema.ts";
import { withToc } from "./lib/toc.ts";
import {
  anticipation,
  associations,
  byGroup,
  canonDivergence,
  codeShares,
  descent,
  gaps,
  lifeCycle,
  prevalence,
  resonance,
  share,
  stanceByCode,
  stanceByCodeWindows,
  stanceGaps,
  stanceMean,
  WINDOW,
  windows,
  type CodedWork,
} from "./lib/metrics.ts";
import { loadMetricsData } from "./lib/metrics-data.ts";
import { robustness } from "./lib/robustness.ts";

const root = path.join(import.meta.dirname, "..", "..");
const dataDir = path.join(root, "data");
const outFile = path.join(import.meta.dirname, "..", "src", "generated", "metrics.json");
const sheetFile = path.join(root, "review", "metrics", "robustness.md");
const K = 20;

const r4 = (x: number) => Math.round(x * 10000) / 10000;
const round = <T>(value: T): T => JSON.parse(JSON.stringify(value, (_, v) => (typeof v === "number" ? r4(v) : v)));

const codebook = Codebook.parse(JSON.parse(fs.readFileSync(path.join(dataDir, "codebook.json"), "utf8")));
const labels = new Map(codebook.codes.map((c) => [c.id, c.label.en]));
const { works, control, finalists, relations, events, records } = loadMetricsData(dataDir);
// Codes no work carries are left out of the tables.
const used = new Set(works.flatMap((w) => [...w.novum, ...w.questions.map((q) => q.code)]));
const novumCodes = codebook.codes.filter((c) => c.family === "novum" && used.has(c.id)).map((c) => c.id);
const allCodes = codebook.codes.filter((c) => used.has(c.id)).map((c) => c.id);
const AXES: Axis[] = ["society", "novum", "horizon"];

// --- Prevalence and stance ------------------------------------------------------------------------

const prevalenceOut: AppMetrics["prevalence"] = {};
const stanceOut: AppMetrics["stance"] = {};
const stanceWindowsOut: AppMetrics["stanceWindows"] = {};
for (const code of allCodes) {
  prevalenceOut[code] = prevalence(works, code)
    .filter((p) => p.n > 0)
    .map((p) => [p.start, p.end, p.n, p.k, p.share, p.ci[0], p.ci[1]]);
  stanceOut[code] = Object.fromEntries(AXES.map((axis) => [axis, stanceByCode(works, code, axis)])) as Record<Axis, ReturnType<typeof stanceByCode>>;
  stanceWindowsOut[code] = Object.fromEntries(
    AXES.map((axis) => [
      axis,
      stanceByCodeWindows(works, code, axis)
        .filter((w) => w.value)
        .map((w) => [w.start, w.end, w.value!.n, w.value!.mean, w.value!.se]),
    ]),
  ) as Record<Axis, [number, number, number, number, number][]>;
}

// --- Theme river ------------------------------------------------------------------------------------

const codeGroup = new Map(codebook.codes.map((c) => [c.id, c.group]));
const riverWindows = windows(works);
const riverOut: AppMetrics["river"] = {
  windows: riverWindows.map((w) => [w.start, w.end, w.works.length, w.partial ? 1 : 0, w.works.length < WINDOW.minWorks ? 1 : 0]),
  groups: Object.fromEntries(
    codebook.groups
      .filter((g) => g.family === "novum")
      .map((g) => [
        g.id,
        riverWindows.map((w) => {
          const s = share(w.works, (x) => x.novum.some((c) => codeGroup.get(c) === g.id));
          return [s.share, s.ci[0], s.ci[1]] as [number, number, number];
        }),
      ]),
  ),
};

// --- Life cycle, anticipation ---------------------------------------------------------------------

const lifeCycleOut: AppMetrics["lifeCycle"] = {};
for (const code of novumCodes) {
  const cycle = lifeCycle(works, code);
  if (cycle.first) lifeCycleOut[code] = { first: cycle.first, windows: cycle.windows.map((w) => [w.start, w.end, w.n, w.modes]) };
}

// --- Groups ---------------------------------------------------------------------------------------

const groupTable = (groupsOf: (w: CodedWork) => string[]) => {
  const groups = new Map<string, CodedWork[]>();
  for (const w of works) for (const g of groupsOf(w)) groups.set(g, [...(groups.get(g) ?? []), w]);
  const kept = [...groups.entries()].filter(([, list]) => list.length >= 10).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  const shares: Record<string, Record<string, [number, number, number]>> = {};
  for (const code of allCodes) {
    const rows = byGroup(works, groupsOf, code);
    if (rows.some((r) => r.share.k > 0)) shares[code] = Object.fromEntries(rows.map((r) => [r.group, [r.share.n, r.share.k, r.share.share]]));
  }
  return {
    groups: kept.map(([id, list]) => ({ id, n: list.length, stance: Object.fromEntries(AXES.map((a) => [a, stanceMean(list, a, 10)])) as Record<Axis, ReturnType<typeof stanceMean>> })),
    shares,
  };
};

// --- Canon and acclaim ----------------------------------------------------------------------------

const novels = new Set(records.filter((w) => w.format === "novel" || w.format === "fix-up").map((w) => w.id));
const corpusNovels = works.filter((w) => novels.has(w.id));
const since = (list: CodedWork[], year: number) => list.filter((w) => w.year >= year);
const corpusShares = codeShares(since(corpusNovels, 1953));
const controlShares = codeShares(since(control, 1953));
const finalistWorks = new Set(finalists.flatMap((f) => (f.work ? [f.work] : [])));
// The comparison the page shows (Traditions, "Canon and finalists"), as findings-tables.ts makes it
// (Tables 32, 34 and 35): the awards considered books in English, so the anglophone corpus novels
// and fix-ups since 1953 stand against the coded finalists outside the corpus.
const canonAnglo = since(corpusNovels, 1953).filter((w) => w.tradition === "anglophone");
const outside = since(control, 1953);
const perWork = (list: CodedWork[], count: (w: CodedWork) => number) => (list.length ? list.reduce((s, w) => s + count(w), 0) / list.length : 0);
const canonSet = (id: AppMetrics["canon"]["sets"][number]["id"], list: CodedWork[]) => ({
  id,
  n: list.length,
  horizonUnknown: list.filter((w) => w.horizonUnknown).length,
  nova: perWork(list, (w) => w.novum.length),
  questions: perWork(list, (w) => w.questions.filter((q) => q.weight >= 2).length),
  stance: Object.fromEntries(AXES.map((a) => [a, stanceMean(list, a, 10)])) as Record<Axis, ReturnType<typeof stanceMean>>,
});
const angloShares = codeShares(canonAnglo);
const outsideShares = codeShares(outside);

// --- Assemble -------------------------------------------------------------------------------------

const robust = robustness(works);
const metrics: AppMetrics = round({
  codebookVersion: codebook.version,
  window: { ...WINDOW },
  k: K,
  counts: { works: works.length, control: control.length, relations: relations.length, horizonUnknown: works.filter((w) => w.horizonUnknown).length },
  prevalence: prevalenceOut,
  river: riverOut,
  stance: stanceOut,
  stanceWindows: stanceWindowsOut,
  associations: associations(works).map((a) => [a.a, a.b, a.together, a.expected, a.lift]),
  gaps: gaps(works).map((g) => [g.a, g.b, g.together, g.expected]),
  stanceGaps: stanceGaps(works),
  resonance: resonance(works, K).map((r) => [r.id, r.novelty, r.transience, r.resonance]),
  lifeCycle: lifeCycleOut,
  anticipation: anticipation(events, works),
  groups: {
    traditions: groupTable((w) => [w.tradition!]),
    women: groupTable((w) => [w.woman ? "woman" : "no-woman"]),
    movements: groupTable((w) => w.movements ?? []),
  },
  canon: {
    divergence: canonDivergence(corpusNovels, control, { start: 1950, width: 20, step: 5, minWorks: 10 }),
    shares: Object.fromEntries(allCodes.filter((c) => corpusShares.has(c) || controlShares.has(c)).map((c) => [c, { corpus: corpusShares.get(c) ?? 0, control: controlShares.get(c) ?? 0 }])),
    missingFinalists: control.length,
    neverFinalists: since(corpusNovels, 1953).filter((w) => !finalistWorks.has(w.id)).map((w) => w.id),
    corpusFinalists: finalistWorks.size,
    sets: [
      canonSet("canon", canonAnglo),
      canonSet("canonFinalists", canonAnglo.filter((w) => finalistWorks.has(w.id))),
      canonSet("canonNever", canonAnglo.filter((w) => !finalistWorks.has(w.id))),
      canonSet("outside", outside),
    ],
    // Codes with a share of 3% or more in either set, as Tables 34 and 35 take them.
    themes: allCodes
      .map((c) => [c, angloShares.get(c) ?? 0, outsideShares.get(c) ?? 0] as [string, number, number])
      .filter(([, a, b]) => Math.max(a, b) >= 0.03),
  },
  descent: descent(
    works.map((w) => w.id),
    relations,
  )
    .filter((d) => d.in + d.out + d.inferredIn + d.inferredOut > 0)
    .map((d) => [d.id, d.in, d.out, d.inferredIn, d.inferredOut]),
  robustness: robust,
});

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(metrics)}\n`);

// --- Robustness sheet -----------------------------------------------------------------------------

const label = (subject: string) =>
  subject
    .split(" + ")
    .map((c) => labels.get(c) ?? records.find((w) => w.id === c)?.titles.en ?? records.find((w) => w.id === c)?.titles.main ?? c)
    .join(" + ");
const mark = (h: boolean | null) => (h === null ? "–" : h ? "yes" : "**no**");
const kinds: [string, string][] = [
  ["trend", "Trends of prevalence"],
  ["peak", "Peaks of prevalence"],
  ["stance", "Stance by theme"],
  ["resonance", "Most resonant works"],
  ["association", "Strongest associations"],
];
const others = robust.variants.slice(1);
const lines = [
  "# Robustness of the candidate findings (phase 6)",
  "",
  "**Contents**",
  "",
  "<!-- toc -->",
  "<!-- /toc -->",
  "",
  "## Introduction",
  "",
  `Each candidate headline finding is recomputed under the variants of the protocol (section 13): ${others.map((v) => v.label).join("; ")}. A finding is robust only if it holds in every variant that bears on it; "–" marks a variant that does not (a window width does not change a stance mean, for one). ${robust.findings.filter((f) => f.robust).length} of the ${robust.findings.length} candidates are robust.`,
  "",
  "- **Trend:** the slope of the share over the windows that are not thin, for codes in 30 works or more, at half a percentage point a decade or more; it holds if the slope keeps its sign.",
  "- **Peak:** the window, with 20 works or more, where the share is highest; it holds if the peak moves 15 years or less.",
  "- **Stance:** a mean at least two standard errors from 0, over 10 works or more; it holds if the sign stays.",
  "- **Resonance:** the 20 most resonant works; one holds if it stays among the 50 most resonant.",
  "- **Association:** the 15 strongest pairs in 5 works or more with a lift of 1.5 or more; one holds if the lift stays at 1.5 or more.",
  "",
  `Written by \`web/scripts/export-metrics.ts\` from \`data/\`, with the metrics the page reads (\`web/src/generated/metrics.json\`). The corpus: ${works.length} works; books that reprint works of the corpus count for their other pieces.`,
  "",
];
for (const [kind, title] of kinds) {
  const rows = robust.findings.filter((f) => f.kind === kind);
  lines.push(`## ${title}`, "", `${rows.filter((f) => f.robust).length} of ${rows.length} robust.`, "");
  lines.push(`| Subject | Finding | ${others.map((v) => v.label).join(" | ")} | Robust |`, `|---|---|${others.map(() => "---|").join("")}---|`);
  for (const f of rows) lines.push(`| ${label(f.subject)} | ${f.statement} | ${others.map((v) => mark(f.holds[v.id] ?? null)).join(" | ")} | ${f.robust ? "**yes**" : "no"} |`);
  lines.push("");
}
fs.mkdirSync(path.dirname(sheetFile), { recursive: true });
fs.writeFileSync(sheetFile, withToc(lines.join("\n")));

console.log(
  `export-metrics: ${works.length} works, ${control.length} control finalists, ${Object.keys(lifeCycleOut).length} novum life cycles, ` +
    `${metrics.anticipation.length} events, ${robust.findings.length} candidate findings (${robust.findings.filter((f) => f.robust).length} robust); ` +
    `${(fs.statSync(outFile).size / 1024).toFixed(1)} kB -> ${outFile}`,
);
