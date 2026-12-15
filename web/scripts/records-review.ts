// Writes the reviewer's spreadsheet for the records gate (phase 4): every record in data/works, the
// ones that need a look first, and the light codings of the control sample.
//
//   node scripts/records-review.ts <out.xlsx>

import fs from "node:fs";
import path from "node:path";

import { level } from "../src/data/rules.ts";
import { Author, CorpusEntry, Work } from "../src/data/schema.ts";
import { CodingFile, type CodingEntry } from "./lib/coding.ts";
import { ENDING_UNKNOWN } from "./lib/ending.ts";
import { writeXlsx, type Cell, type Column } from "./lib/xlsx.ts";

const [outFile] = process.argv.slice(2);
if (!outFile) {
  console.error("usage: node scripts/records-review.ts <out.xlsx>");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const records = path.join(root, "review", "records");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const exists = (file: string) => fs.existsSync(file);

const corpus = new Map(CorpusEntry.array().parse(read(path.join(root, "data", "corpus.json"))).map((e) => [e.id, e]));
const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a]));
const worksDir = path.join(root, "data", "works");
const works = fs
  .readdirSync(worksDir)
  .filter((n) => n.endsWith(".json"))
  .map((n) => Work.parse(read(path.join(worksDir, n))))
  .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));

// The final coding of each work of a record batch: the adjudicated one when there is one.
const codings = new Map<string, CodingEntry>();
for (const n of fs.readdirSync(path.join(records, "batches")).filter((f) => f.endsWith(".json") && !f.includes("double"))) {
  const batch = n.replace(/\.json$/, "");
  for (const kind of ["a", "final"]) {
    const file = path.join(records, "coding", `${batch}.${kind}.json`);
    if (!exists(file)) continue;
    const parsed = CodingFile.safeParse(read(file));
    if (parsed.success) for (const entry of parsed.data.works) codings.set(entry.id, entry);
  }
}
const research = (id: string) => {
  const file = path.join(records, "research", `${id}.json`);
  return exists(file) ? (read(file) as { synopsis?: string; notes?: string | null }) : null;
};
const objection = (id: string) => {
  const file = path.join(records, "texts", `${id}.json`);
  return exists(file) ? ((read(file) as { objections?: string | null }).objections ?? null) : null;
};

const DECISIONS = ["ok", "change"];

const columns: Column[] = [
  { header: "Decision", width: 10 },
  { header: "Comment", width: 30, wrap: true },
  { header: "id", width: 26 },
  { header: "Level", width: 10 },
  { header: "Record", width: 9 },
  { header: "Year", width: 7 },
  { header: "Main title", width: 30, wrap: true },
  { header: "English title", width: 26, wrap: true },
  { header: "Brazilian title", width: 26, wrap: true },
  { header: "Authors", width: 22, wrap: true },
  { header: "Format", width: 11 },
  { header: "Country", width: 6 },
  { header: "Traditions", width: 16, wrap: true },
  { header: "Boundary", width: 14 },
  { header: "Novum", width: 30, wrap: true },
  { header: "Questions", width: 30, wrap: true },
  { header: "Stance", width: 10 },
  { header: "Stance note", width: 40, wrap: true },
  { header: "Awards", width: 26, wrap: true },
  { header: "Cover", width: 30, wrap: true },
  { header: "Confidence", width: 10 },
  { header: "Verified", width: 24, wrap: true },
  { header: "Confidence note", width: 50, wrap: true },
  { header: "Writer's objection", width: 40, wrap: true },
  { header: "Coder's notes", width: 40, wrap: true },
];

const gateOf = (gate1: string, kind?: string | null) => (gate1 === "boundary" ? `boundary (${kind})` : gate1 === "in" ? "SF" : gate1);

// Review by exception: the rows the reviewer should look at, most decisive first.
function reasonsFor(w: Work): [number, string][] {
  const out: [number, string][] = [];
  const entry = corpus.get(w.id);
  const coding = codings.get(w.id);
  const r = research(w.id);
  if (w.confidence.level === "low") out.push([0, "low confidence"]);
  if (entry && coding && (coding.gate1 !== entry.gate1 || (coding.gate1 === "boundary" && coding.boundaryKind !== entry.boundaryKind))) {
    out.push([1, `Gate 1: coded ${gateOf(coding.gate1, coding.boundaryKind)}, corpus ${gateOf(entry.gate1, entry.boundaryKind)}`]);
  }
  if (objection(w.id)) out.push([2, "writer's objection"]);
  if (coding && /gate 1/i.test(coding.notes)) out.push([3, "coder's Gate 1 doubt"]);
  if (w.stance.horizon === 0 && r && ENDING_UNKNOWN.test(`${r.synopsis ?? ""} ${r.notes ?? ""}`)) out.push([4, "ending unknown (horizon 0)"]);
  if (w.boundary) out.push([5, `boundary work (${w.boundary.kind})`]);
  return out;
}

function rowFor(w: Work): Cell[] {
  const s = w.stance;
  const c = w.cover;
  const coding = codings.get(w.id);
  return [
    null,
    null,
    w.id,
    level(w.relevance),
    w.texts ? "full" : "light",
    w.year,
    w.titles.main + (w.titles.mainLatin ? ` (${w.titles.mainLatin})` : ""),
    w.titles.en ?? null,
    w.titles.pt ?? null,
    [...w.authors, ...(w.editors ?? [])].map((id) => authors.get(id)?.name ?? id).join("; "),
    w.format,
    w.country,
    w.traditions.join(", "),
    w.boundary?.kind ?? null,
    w.novum.map((n) => `${n.code} (${n.mode})`).join("; "),
    w.questions.map((q) => `${q.code} ${q.weight}`).join("; "),
    `${s.society}/${s.novum}/${s.horizon}${s.ambivalent ? " amb." : ""}`,
    s.note.en,
    w.awards?.map((a) => `${a.award} ${a.year} ${a.result}`).join("; ") ?? null,
    c ? `${c.license}; ${c.firstEdition ? "first edition" : "later edition"}; ${c.edition.publisher}, ${c.edition.year}; ${c.source.label}` : "no cover",
    w.confidence.level,
    w.confidence.verified.join(", "),
    w.confidence.note ?? null,
    objection(w.id),
    coding?.notes || null,
  ];
}

const rows = works.map(rowFor);
const flagged = works
  .map((w) => ({ w, reasons: reasonsFor(w) }))
  .filter((x) => x.reasons.length > 0)
  .sort((a, b) => Math.min(...a.reasons.map((r) => r[0])) - Math.min(...b.reasons.map((r) => r[0])) || a.w.year - b.w.year);
const review: Cell[][] = flagged.map(({ w, reasons }) => [reasons.map((r) => r[1]).join("; "), ...rowFor(w)]);
const count = (label: string) => flagged.filter((x) => x.reasons.some((r) => r[1].startsWith(label))).length;

// The control sample's light codings (review/control), one row per distinct work.
type ControlCoding = {
  key: string;
  title: string;
  gate1: string;
  boundaryKind: string | null;
  exclusion: string | null;
  novum: { code: string; mode: string }[] | null;
  questions: { code: string; weight: number }[] | null;
  stance: { society: number; novum: number; horizon: number } | null;
  notes: string;
};
type Candidate = { key: string; title: string; bookTitle?: string; author: string; appearances: { award: string; year: number; result: string }[]; needs: string };
const control = path.join(root, "review", "control");
const controlRows: Cell[][] = [];
if (exists(path.join(control, "candidates.json"))) {
  const coded = new Map<string, ControlCoding & { batch: string }>();
  for (const n of fs.readdirSync(path.join(control, "coding")).filter((f) => f.endsWith(".json")).sort()) {
    for (const w of (read(path.join(control, "coding", n)) as { works: ControlCoding[] }).works) coded.set(w.key, { ...w, batch: n.replace(/\.json$/, "") });
  }
  for (const c of read(path.join(control, "candidates.json")) as Candidate[]) {
    if (c.needs !== "coding") continue;
    const w = coded.get(c.key);
    if (!w) continue;
    const marks = [
      w.gate1 === "boundary" && "boundary",
      /gate 1/i.test(w.notes) && "Gate 1 doubt",
      w.stance?.horizon === 0 && /ending|outcome/i.test(w.notes) && "ending unknown",
    ].filter(Boolean);
    controlRows.push([
      null,
      null,
      marks.join("; ") || null,
      c.bookTitle ?? c.title,
      c.author,
      c.appearances.map((a) => `${a.award === "hugo" ? "Hugo" : "Nebula"} ${a.year} ${a.result}`).join("; "),
      gateOf(w.gate1, w.boundaryKind),
      w.exclusion,
      w.novum?.map((n) => `${n.code} (${n.mode})`).join("; ") ?? null,
      w.questions?.map((q) => `${q.code} ${q.weight}`).join("; ") ?? null,
      w.stance ? `${w.stance.society}/${w.stance.novum}/${w.stance.horizon}` : null,
      w.notes || null,
      w.batch,
    ]);
  }
}

const readme: Cell[][] = [
  ["Review spreadsheet of the records (phase 4). One row per record in data/works, plus the control sample."],
  [`${works.length} records: ${works.filter((w) => w.texts).length} full and ${works.filter((w) => !w.texts).length} light.`],
  [
    `Review by exception: the Review tab holds only the ${review.length} records that need a look, the most decisive first: low confidence (${count("low confidence")}); coded Gate 1 differs from the corpus (${count("Gate 1:")}); writer's objection (${count("writer's")}); coder's Gate 1 doubt (${count("coder's")}); ending unknown, with horizon 0 (${count("ending")}); boundary work (${count("boundary work")}). The others pass by default; the Records tab has all of them, with each one's cover.`,
  ],
  ["Novum: code (mode). Questions: code and weight (3 central, 2 developed, 1 present). Stance: society/novum/horizon, from -2 to +2; amb. = ambivalent."],
  ["Cover: license; whether it is the first edition; publisher and year of the edition; image source."],
  [`Control tab: the ${controlRows.length} works of the control sample with a light coding (Hugo and Nebula finalists outside the corpus), with flags for boundary, Gate 1 doubt and ending unknown.`],
  ["Decision column: ok = agree; change = fix something (say what in the Comment)."],
  ["Written by web/scripts/records-review.ts from data/works and the working files in review/; do not edit the data here, only the Decision and Comment columns."],
];

writeXlsx(outFile, [
  {
    name: "Review",
    columns: [{ header: "Why review", width: 34, wrap: true }, ...columns],
    rows: review,
    lists: [{ column: 1, values: DECISIONS }],
  },
  { name: "Records", columns, rows, lists: [{ column: 0, values: DECISIONS }] },
  {
    name: "Control",
    columns: [
      { header: "Decision", width: 10 },
      { header: "Comment", width: 30, wrap: true },
      { header: "Flags", width: 20, wrap: true },
      { header: "Work", width: 30, wrap: true },
      { header: "Authors", width: 22, wrap: true },
      { header: "Awards", width: 26, wrap: true },
      { header: "Gate 1", width: 16 },
      { header: "Exclusion reason", width: 36, wrap: true },
      { header: "Novum", width: 30, wrap: true },
      { header: "Questions", width: 30, wrap: true },
      { header: "Stance", width: 10 },
      { header: "Coder's notes", width: 50, wrap: true },
      { header: "Batch", width: 8 },
    ],
    rows: controlRows,
    lists: [{ column: 0, values: DECISIONS }],
  },
  { name: "Read me", columns: [{ header: "How to use", width: 140, wrap: true }], rows: readme },
]);
console.log(
  `records-review: ${works.length} records, ${review.length} to review (low ${count("low confidence")}, Gate 1 ${count("Gate 1:")}, objections ${count("writer's")}, ` +
    `Gate 1 doubts ${count("coder's")}, ending unknown ${count("ending")}, boundary ${count("boundary work")}), ${controlRows.length} control codings, written to ${outFile}`,
);
