// Writes a batch file for the record phase: the corpus facts the research, coding and texts agents
// start from, for the works given. A work at the context level gets a light record, any other a
// full one (ROADMAP, phase 4).
//
//   node scripts/record-batches.ts <batch-name> <id> [<id> ...]

import fs from "node:fs";
import path from "node:path";

import { level } from "../src/data/rules.ts";
import { Author, CorpusEntry } from "../src/data/schema.ts";
import { Batch, type BatchWork } from "./lib/records.ts";

const [name, ...ids] = process.argv.slice(2);
if (!name || ids.length === 0) {
  console.error("usage: node scripts/record-batches.ts <batch-name> <id> [<id> ...]");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const corpus = new Map(CorpusEntry.array().parse(read("data/corpus.json")).map((e) => [e.id, e]));
const authors = new Map(Author.array().parse(read("data/authors.json")).map((a) => [a.id, a]));
const records = new Set(fs.readdirSync(path.join(root, "data", "works")).map((n) => n.replace(/\.json$/, "")));

const works: BatchWork[] = [];
for (const id of ids) {
  const e = corpus.get(id);
  if (!e || e.status !== "included" || !e.relevance) throw new Error(`${id} is not an included work of the corpus`);
  if (records.has(id)) throw new Error(`${id} already has a record`);
  const r = e.relevance;
  const scores = `influence ${r.influence}, acclaim ${r.acclaim}, reach ${r.reach}, historical role ${r.historicalRole}, representativeness ${r.representativeness}, innovation ${r.innovation}, tradition standing ${r.traditionStanding}`;
  works.push({
    id,
    record: level(r) === "context" ? "light" : "full",
    titles: Object.fromEntries(Object.entries(e.titles).filter(([, v]) => v !== undefined)) as Record<string, string>,
    authors: [...e.authors, ...(e.editors ?? [])].map((a) => ({ id: a, name: authors.get(a)?.name ?? a })),
    year: e.year,
    format: e.format,
    language: e.language,
    country: e.country,
    traditions: e.traditions,
    series: e.series ? `${e.series.id}, volume ${e.series.position}` : null,
    gate1: e.gate1 === "boundary" ? "boundary" : "in",
    boundaryKind: e.boundaryKind ?? null,
    relevance: `${level(r)} (${scores}). ${r.justification.en}`,
    sources: r.sources,
  });
}

const batch = Batch.parse({ batch: name, works });
const dir = path.join(root, "review", "records", "batches");
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, `${name}.json`), `${JSON.stringify(batch, null, 2)}\n`);

// The corpus index the research agents search for the works their sources name: one screened
// work per line, sorted by author.
const name0 = (e: CorpusEntry) => authors.get([...e.authors, ...(e.editors ?? [])][0] ?? "")?.name ?? "";
const index = [...corpus.values()]
  .sort((a, b) => name0(a).localeCompare(name0(b)) || a.year - b.year)
  .map((e) =>
    [
      e.id,
      e.titles.en ?? e.titles.mainLatin ?? e.titles.main,
      e.titles.en ? (e.titles.mainLatin ?? e.titles.main) : "",
      [...e.authors, ...(e.editors ?? [])].map((a) => authors.get(a)?.name ?? a).join(" & "),
      e.year,
      e.format,
      e.status,
      e.series ? `${e.series.id} #${e.series.position}` : "",
    ].join(" | "),
  );
fs.writeFileSync(
  path.join(root, "review", "records", "corpus-index.txt"),
  `id | English title | original title | author | year | format | status | series\n${index.join("\n")}\n`,
);
const full = works.filter((w) => w.record === "full").length;
console.log(`record-batches: ${name}: ${works.length} works (${full} full, ${works.length - full} light)`);
