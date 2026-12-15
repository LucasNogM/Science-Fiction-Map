// Prepares the subgenre classification (phase 8, stage 8.0b): writes review/subgenres/batches/
// sg-NN.json, each work with what a coder needs to place it: titles, year, authors, format, level,
// novum codes with their modes, boundary kind, movements and, for a full record, the premise. The
// works are dealt out in turn, so that every batch spans the whole chronology.
//
//   node scripts/subgenre-batches.ts [works-per-batch]

import fs from "node:fs";
import path from "node:path";

import { level } from "../src/data/rules.ts";
import { Author, Work } from "../src/data/schema.ts";

const [size = "30"] = process.argv.slice(2);
const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));

const works = fs
  .readdirSync(path.join(root, "data", "works"))
  .filter((n) => n.endsWith(".json"))
  .map((n) => Work.parse(read(path.join(root, "data", "works", n))))
  .sort((x, y) => x.year - y.year || x.id.localeCompare(y.id));
const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a.name]));

const count = Math.ceil(works.length / Number(size));
const dir = path.join(root, "review", "subgenres", "batches");
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
for (let b = 0; b < count; b++) {
  const name = `sg-${String(b + 1).padStart(2, "0")}`;
  const list = works
    .filter((_, i) => i % count === b)
    .map((w) => ({
      id: w.id,
      title: w.titles.en ?? w.titles.main,
      ...(w.titles.en && w.titles.en !== w.titles.main ? { original: w.titles.mainLatin ?? w.titles.main } : {}),
      year: w.year,
      authors: [...w.authors, ...(w.editors ?? [])].map((a) => authors.get(a) ?? a),
      format: w.format,
      level: level(w.relevance),
      novum: w.novum.map((n) => `${n.code} (${n.mode})`),
      ...(w.boundary ? { boundary: w.boundary.kind } : {}),
      ...(w.movements?.length ? { movements: w.movements } : {}),
      ...(w.texts ? { premise: w.texts.premise.en } : {}),
    }));
  fs.writeFileSync(path.join(dir, `${name}.json`), `${JSON.stringify({ batch: name, works: list }, null, 2)}\n`);
}
console.log(`subgenre-batches: ${works.length} works in ${count} batches of about ${size}`);
