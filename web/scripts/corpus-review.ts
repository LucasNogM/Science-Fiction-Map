// Writes the reviewer's spreadsheet for the corpus gate: every work in data/corpus.json, included
// or excluded, with its scores and evidence, and empty decision and comment columns.
//
//   node scripts/corpus-review.ts <out.xlsx> [screening-dir]
//
// With the screening directory it also lists the candidates merged into others.

import fs from "node:fs";
import path from "node:path";

import { computedLevel, globalScores, isPrecursor, isProvisional, passesInclusion } from "../src/data/rules.ts";
import { Author, CorpusEntry } from "../src/data/schema.ts";
import { RecalibrationBatch, ScreeningBatch } from "./lib/corpus.ts";
import { writeXlsx, type Cell, type Column } from "./lib/xlsx.ts";

const [outFile, screeningDir] = process.argv.slice(2);
if (!outFile) {
  console.error("usage: node scripts/corpus-review.ts <out.xlsx> [screening-dir]");
  process.exit(1);
}

const dataDir = path.join(import.meta.dirname, "..", "..", "data");
const read = (name: string): unknown => JSON.parse(fs.readFileSync(path.join(dataDir, name), "utf8"));
const corpus = CorpusEntry.array().parse(read("corpus.json"));
const authors = new Map(Author.array().parse(read("authors.json")).map((a) => [a.id, a]));
const records = new Set(fs.readdirSync(path.join(dataDir, "works")).map((n) => n.replace(/\.json$/, "")));

const DECISIONS = ["ok", "include", "exclude", "change"];

const columns: Column[] = [
  { header: "Decision", width: 10 },
  { header: "Comment", width: 30, wrap: true },
  { header: "id", width: 26 },
  { header: "Status", width: 10 },
  { header: "Level", width: 10 },
  { header: "Year", width: 7 },
  { header: "Main title", width: 32, wrap: true },
  { header: "English title", width: 28, wrap: true },
  { header: "Brazilian title", width: 28, wrap: true },
  { header: "Authors", width: 24, wrap: true },
  { header: "Format", width: 11 },
  { header: "Language", width: 7 },
  { header: "Country", width: 6 },
  { header: "Traditions", width: 18, wrap: true },
  { header: "Boundary", width: 14 },
  { header: "Infl", width: 5 },
  { header: "Accl", width: 5 },
  { header: "Reach", width: 5 },
  { header: "Hist", width: 5 },
  { header: "Repr", width: 5 },
  { header: "Innov", width: 5 },
  { header: "Trad", width: 5 },
  { header: "Sum", width: 6 },
  { header: "Justification", width: 60, wrap: true },
  { header: "Exclusion reason", width: 40, wrap: true },
  { header: "Corrections", width: 30, wrap: true },
  { header: "Flags", width: 16, wrap: true },
  { header: "Origin", width: 22, wrap: true },
  { header: "Confidence", width: 10 },
  { header: "Verified", width: 24, wrap: true },
  { header: "Main source", width: 40 },
  { header: "Notes", width: 40, wrap: true },
];

// Works rescored on the inclusion line (recal-*.json).
const recalibrated = new Set<string>();
if (screeningDir && fs.existsSync(screeningDir)) {
  for (const name of fs.readdirSync(screeningDir).filter((n) => /^recal-.+\.json$/.test(n))) {
    const parsed = RecalibrationBatch.safeParse(JSON.parse(fs.readFileSync(path.join(screeningDir, name), "utf8")));
    if (parsed.success) for (const e of parsed.data.entries) recalibrated.add(e.id);
  }
}

// Review by exception: the rows the reviewer should look at, most decisive first.
const STRICTER = "Only one score reaches 2";
const reasonsFor = (e: CorpusEntry): [number, string][] => {
  const r = e.relevance;
  const out: [number, string][] = [];
  if (records.has(e.id) && r && !passesInclusion(r, e.traditions[0]!)) out.push([0, "pilot record that fails the new rule"]);
  if (e.exclusion?.reason.startsWith(STRICTER)) {
    out.push(e.traditions[0] === "anglophone" ? [2, "dropped by the new rule (anglophone)"] : [1, "dropped by the new rule (outside the anglophone tradition)"]);
  }
  if (e.status === "included" && r) {
    const scores = [...globalScores(r), r.traditionStanding];
    if (scores.filter((s) => s >= 2).length === 2 && !scores.includes(3)) out.push([3, "included at the line: two scores of 2, no 3"]);
    if (e.series && !passesInclusion(r, e.traditions[0]!)) out.push([3, "included by the series rule: reach 2 after a core first volume"]);
    if (e.gate1 === "boundary") out.push([4, `boundary work (${e.boundaryKind})`]);
    if (e.confidence.level === "low") out.push([5, "low confidence"]);
  }
  return out;
};

const rowFor = (e: CorpusEntry): Cell[] => {
  const r = e.relevance;
  const scores = r ? globalScores(r) : [];
  const names = [...e.authors, ...(e.editors ?? [])].map((id) => authors.get(id)?.name ?? id).join("; ");
  const marks = [
    records.has(e.id) && "record ready",
    recalibrated.has(e.id) && "recalibrated",
    isPrecursor(e.year) && "precursor",
    isProvisional(e.year) && "provisional",
    e.series && `series ${e.series.id} #${e.series.position}`,
  ].filter(Boolean);
  return [
    null,
    null,
    e.id,
    e.status,
    e.status === "included" && r ? computedLevel(r) : null,
    e.year,
    e.titles.main + (e.titles.mainLatin ? ` (${e.titles.mainLatin})` : "") + (e.titles.first ? ` [first published as ${e.titles.first}]` : ""),
    e.titles.en ?? null,
    e.titles.pt ?? null,
    names,
    e.format,
    e.language,
    e.country,
    e.traditions.join(", "),
    e.boundaryKind ?? null,
    r?.influence ?? null,
    r?.acclaim ?? null,
    r?.reach ?? null,
    r?.historicalRole ?? null,
    r?.representativeness ?? null,
    r?.innovation ?? null,
    r?.traditionStanding ?? null,
    r ? scores.reduce((a, b) => a + b, 0) : null,
    r?.justification.en ?? null,
    e.exclusion ? `${e.exclusion.gate === "gate1" ? "Gate 1" : "Gate 2"}: ${e.exclusion.reason}` : null,
    e.corrections ?? null,
    marks.join("; ") || null,
    e.origin.join(", "),
    e.confidence.level,
    e.confidence.verified.join(", "),
    r?.sources[0]?.url ?? r?.sources[0]?.label ?? null,
    e.confidence.note ?? null,
  ];
};

const rows: Cell[][] = corpus.map(rowFor);
const flagged = corpus
  .map((e) => ({ e, reasons: reasonsFor(e) }))
  .filter((x) => x.reasons.length > 0)
  .sort((a, b) => Math.min(...a.reasons.map((r) => r[0])) - Math.min(...b.reasons.map((r) => r[0])) || a.e.year - b.e.year);
const review: Cell[][] = flagged.map(({ e, reasons }) => [reasons.map((r) => r[1]).join("; "), ...rowFor(e)]);

const merged: Cell[][] = [];
if (screeningDir && fs.existsSync(screeningDir)) {
  for (const name of fs.readdirSync(screeningDir).filter((n) => /^screen-.+\.json$/.test(n)).sort()) {
    const parsed = ScreeningBatch.safeParse(JSON.parse(fs.readFileSync(path.join(screeningDir, name), "utf8")));
    if (!parsed.success) continue;
    for (const e of parsed.data.entries) {
      if (e.decision === "merge") merged.push([null, null, e.candidate, e.mergeInto, e.reason, name]);
    }
  }
}

const included = corpus.filter((e) => e.status === "included").length;
const readme: Cell[][] = [
  ["Review spreadsheet of the corpus (phase 3). One row per work considered, included or excluded."],
  [`${included} works included and ${corpus.length - included} excluded; ${merged.length} candidates merged into others (Merged tab).`],
  [`Review by exception: the Review tab holds only the ${review.length} works that need a look, the most decisive first (pilot record that fails; dropped by the new rule outside the anglophone tradition; anglophone drops; included at the line and by the series rule; boundary works; low confidence). The others pass by default; the Corpus tab has all of them.`],
  ["Recalibrated flag: the work was on the inclusion line and was scored again with the tables of section 4 of the protocol."],
  ["Decision column: ok = agree; include = include an excluded work; exclude = exclude an included work; change = fix something (say what in the Comment)."],
  ["Relevance scores (0 to 3): Infl = influence, Accl = acclaim, Reach = reach, Hist = historical role, Repr = representativeness, Innov = innovation, Trad = standing in its own tradition. Sum = the six global scores."],
  ["Level: core (two scores of 3 or sum 13+), relevant (one score of 3, sum 10+ or Trad 3), context (the others that pass Gate 2). Gate 2: two scores of 2 or more (Trad counts as one) or any score of 3; outside the anglophone tradition, Trad 2 is enough on its own; in a series whose first volume is core, the later volumes enter with reach 2."],
  ["Flags: record ready (pilot work), recalibrated, precursor (before 1810), provisional (2022 to 2026), series."],
  ["Written by web/scripts/corpus-review.ts from data/corpus.json; do not edit the data here, only the Decision and Comment columns."],
];

writeXlsx(outFile, [
  {
    name: "Review",
    columns: [{ header: "Why review", width: 34, wrap: true }, ...columns],
    rows: review,
    lists: [{ column: 1, values: DECISIONS }],
  },
  { name: "Corpus", columns, rows, lists: [{ column: 0, values: DECISIONS }] },
  {
    name: "Merged",
    columns: [
      { header: "Decision", width: 10 },
      { header: "Comment", width: 30, wrap: true },
      { header: "Candidate", width: 60, wrap: true },
      { header: "Merged into", width: 26 },
      { header: "Reason", width: 50, wrap: true },
      { header: "Batch", width: 24 },
    ],
    rows: merged,
    lists: [{ column: 0, values: DECISIONS }],
  },
  { name: "Read me", columns: [{ header: "How to use", width: 140, wrap: true }], rows: readme },
]);
console.log(`corpus-review: ${corpus.length} works (${included} included), ${review.length} to review, ${merged.length} merged, written to ${outFile}`);
