// Assembles review/metrics/reprints.json, read by scripts/assemble-works.ts: for each collection,
// anthology or fix-up, the works of the corpus it reprints and the number of pieces it holds, from
// the files of review/metrics/reprints (one per book). The coordinator's decisions are in
// review/metrics/curation.json: { "<book>": { "dropWorks": [...], "contents": n, "reason": "..." } }.
// A reprinted work must be in the corpus, differ from the book and not be later than it.
//
//   node scripts/assemble-reprints.ts

import fs from "node:fs";
import path from "node:path";

import { Work } from "../src/data/schema.ts";

const root = path.join(import.meta.dirname, "..", "..");
const dir = path.join(root, "review", "metrics");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const works = new Map(
  fs
    .readdirSync(path.join(root, "data", "works"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => Work.parse(read(path.join(root, "data", "works", n))))
    .map((w) => [w.id, w]),
);
const curationFile = path.join(dir, "curation.json");
const curation = (fs.existsSync(curationFile) ? read(curationFile) : {}) as Record<string, { dropWorks?: string[]; contents?: number; reason?: string }>;

type Raw = { work: string; contents: number | null; reprints: { work: string; title?: string }[] };
const result: Record<string, { works: string[]; contents?: number }> = {};
const report: string[] = [];
const files = fs.readdirSync(path.join(dir, "reprints")).filter((n) => n.endsWith(".json")).sort();
for (const n of files) {
  const raw = read(path.join(dir, "reprints", n)) as Raw;
  const book = works.get(raw.work);
  if (!book) {
    report.push(`${n}: ${raw.work} is not in the corpus`);
    continue;
  }
  const decision = curation[raw.work];
  const ids = [...new Set(raw.reprints.map((r) => r.work))]
    .filter((id) => !decision?.dropWorks?.includes(id))
    .filter((id) => {
      const piece = works.get(id);
      const problem = !piece ? "not in the corpus" : id === book.id ? "the book itself" : piece.year > book.year ? `later than the book (${piece.year})` : null;
      if (problem) report.push(`${n}: ${id} left out, ${problem}`);
      return !problem;
    });
  if (!ids.length) continue;
  const contents = decision?.contents ?? raw.contents ?? undefined;
  if (contents !== undefined && contents < ids.length) report.push(`${n}: ${contents} pieces but ${ids.length} reprinted works`);
  result[raw.work] = { works: ids, ...(contents ? { contents } : {}) };
}
fs.writeFileSync(path.join(dir, "reprints.json"), `${JSON.stringify(result, null, 2)}\n`);
for (const line of report) console.log(`assemble-reprints: ${line}`);
const reprinted = Object.values(result).reduce((sum, r) => sum + r.works.length, 0);
console.log(
  `assemble-reprints: ${files.length} books checked, ${Object.keys(result).length} reprint ${reprinted} works of the corpus ` +
    `(${Object.values(result).filter((r) => !r.contents).length} with no count of pieces)`,
);
