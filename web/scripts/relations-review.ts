// Writes the reviewer's spreadsheet of the relations (phase 5 gate): the contested and inferred ones
// and a fixed random sample of the documented ones first, then every relation, each with the working
// file it came from.
//
//   node scripts/relations-review.ts <out.xlsx> [sample-size]

import fs from "node:fs";
import path from "node:path";

import { Author, Relation, Work } from "../src/data/schema.ts";
import { writeXlsx, type Cell, type Column } from "./lib/xlsx.ts";

const [outFile, sampleArg = "40"] = process.argv.slice(2);
if (!outFile) {
  console.error("usage: node scripts/relations-review.ts <out.xlsx> [sample-size]");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const rel = path.join(root, "review", "relations");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const jsonFiles = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(".json")).sort() : []);
const works = new Map(
  fs
    .readdirSync(path.join(root, "data", "works"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => Work.parse(read(path.join(root, "data", "works", n))))
    .map((w) => [w.id, w]),
);
const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a.name]));
const relations = Relation.array().parse(read(path.join(root, "data", "relations.json")));

// Where each relation came from, read in the order scripts/assemble-context.ts reads the working
// files, so the first file naming a pair is the one whose relation was kept. A curated move counts
// under the pair it was moved to.
type Raw = { source: string; target: string };
const curation = (read(path.join(root, "review", "context", "curation.json")) as { relations?: Record<string, Partial<Raw>> }).relations ?? {};
const key = (r: Raw) => [r.source, r.target].sort().join("|");
const origin = new Map<string, string>();
const note = (r: Raw, from: string) => {
  const moved = { ...r, ...curation[`${r.source}--${r.target}`] } as Raw;
  if (!origin.has(key(moved))) origin.set(key(moved), from);
};
for (const r of read(path.join(rel, "pilot-relations.json")) as Raw[]) note(r, "pilot");
for (const n of jsonFiles(path.join(rel, "verified"))) {
  const f = read(path.join(rel, "verified", n)) as { relation: Raw | null };
  if (f.relation) note(f.relation, `verified/${n}`);
}
for (const dir of ["core-search", "context-search"]) {
  for (const n of jsonFiles(path.join(rel, dir))) for (const r of (read(path.join(rel, dir, n)) as { relations: Raw[] }).relations) note(r, `${dir}/${n}`);
}
const stage = (from: string) => (from === "pilot" ? "pilot" : from.split("/")[0]!);

const work = (id: string) => {
  const w = works.get(id)!;
  return `${w.titles.en ?? w.titles.main} (${w.year}), ${w.authors.map((a) => authors.get(a) ?? a).join(", ")}`;
};
const rowFor = (r: Relation, why: string | null): Cell[] => [
  null,
  null,
  ...(why === null ? [] : [why]),
  work(r.source),
  work(r.target),
  r.type,
  r.evidence,
  r.strength,
  r.description.en,
  (r.sources ?? []).map((s) => `${s.label}${s.url ? ` <${s.url}>` : ""}`).join("; ") || null,
  origin.get(key(r)) ?? null,
];

// A fixed sample of the documented relations, drawn with a seeded generator so the sheet is the same
// on every run.
let seed = 20261026;
const random = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const documented = relations.filter((r) => r.evidence === "documented");
const pool = [...documented];
const sample: Relation[] = [];
for (let i = 0; i < Math.min(Number(sampleArg), pool.length); i++) sample.push(pool.splice(Math.floor(random() * pool.length), 1)[0]!);
const doubtful = relations.filter((r) => r.evidence !== "documented");
const review = [...doubtful.map((r) => rowFor(r, r.evidence)), ...sample.map((r) => rowFor(r, "sample"))];

const DECISIONS = ["ok", "change", "drop"];
const columns: Column[] = [
  { header: "Decision", width: 10 },
  { header: "Comment", width: 30, wrap: true },
  { header: "Source (earlier)", width: 34, wrap: true },
  { header: "Target (later)", width: 34, wrap: true },
  { header: "Type", width: 12 },
  { header: "Evidence", width: 12 },
  { header: "Strength", width: 9 },
  { header: "Description", width: 70, wrap: true },
  { header: "Sources", width: 60, wrap: true },
  { header: "Working file", width: 34, wrap: true },
];
const byStage = (list: Relation[]) =>
  Object.entries(list.reduce<Record<string, number>>((acc, r) => ({ ...acc, [stage(origin.get(key(r)) ?? "?")]: (acc[stage(origin.get(key(r)) ?? "?")] ?? 0) + 1 }), {}))
    .map(([s, n]) => `${s} ${n}`)
    .join(", ");
const readme: Cell[][] = [
  ["Review spreadsheet of the relations (phase 5). One row per relation in data/relations.json."],
  [`${relations.length} relations: ${documented.length} documented, ${relations.filter((r) => r.evidence === "contested").length} contested and ${relations.filter((r) => r.evidence === "inferred").length} inferred. By working stage: ${byStage(relations)}.`],
  [`Review tab: the ${doubtful.length} contested and inferred relations, then a fixed random sample of ${sample.length} documented ones (${byStage(sample)}). The Relations tab has all of them.`],
  ["Evidence: documented = the author or the critics say so; contested = the sources disagree; inferred = our own reading (protocol, section 8). Strength: 1 minor, 2 significant, 3 decisive."],
  ["Working file: where the relation came from. pilot = phase 2; verified = a pair drawn from the record research and checked in block 9; core-search = the directed search from a core work (block 9); context-search = the short search from a context work (block 10). The coordinator's changes and their reasons are in review/context/curation.json."],
  ["Decision column: ok = agree; change = fix something (say what in the Comment); drop = the relation should go."],
  ["Written by web/scripts/relations-review.ts from data/relations.json and the working files in review/relations/; do not edit the data here, only the Decision and Comment columns."],
];

writeXlsx(outFile, [
  {
    name: "Review",
    columns: [columns[0]!, columns[1]!, { header: "Why review", width: 12 }, ...columns.slice(2)],
    rows: review,
    lists: [{ column: 0, values: DECISIONS }],
  },
  { name: "Relations", columns, rows: relations.map((r) => rowFor(r, null)), lists: [{ column: 0, values: DECISIONS }] },
  { name: "Read me", columns: [{ header: "How to use", width: 140, wrap: true }], rows: readme },
]);
console.log(`relations-review: ${relations.length} relations (${byStage(relations)}), ${doubtful.length} contested or inferred and a sample of ${sample.length} to review (${byStage(sample)}) -> ${outFile}`);
