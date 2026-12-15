// Prepares the relation search from the context works (phase 5, block 10): the record research of
// these works was light and looked for no relations, so each one gets a short directed search.
// Writes review/relations/context-batches/cs-NN.json, each work with its id, titles, year, authors
// and `knownPairs`, the relations data/relations.json already has for it. The works are dealt out
// in turn, so that every batch spans the whole chronology.
//
//   node scripts/context-batches.ts [works-per-batch]

import fs from "node:fs";
import path from "node:path";

import { level } from "../src/data/rules.ts";
import { Author, Relation, Work } from "../src/data/schema.ts";

const [size = "12"] = process.argv.slice(2);
const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));

const works = fs
  .readdirSync(path.join(root, "data", "works"))
  .filter((n) => n.endsWith(".json"))
  .map((n) => Work.parse(read(path.join(root, "data", "works", n))));
const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a.name]));
const relations = Relation.array().parse(read(path.join(root, "data", "relations.json")));

const context = works.filter((w) => level(w.relevance) === "context").sort((x, y) => x.year - y.year || x.id.localeCompare(y.id));
const count = Math.ceil(context.length / Number(size));
const dir = path.join(root, "review", "relations", "context-batches");
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
for (let b = 0; b < count; b++) {
  const name = `cs-${String(b + 1).padStart(2, "0")}`;
  const list = context
    .filter((_, i) => i % count === b)
    .map((w) => ({
      id: w.id,
      title: w.titles.en ?? w.titles.main,
      ...(w.titles.en && w.titles.en !== w.titles.main ? { original: w.titles.main } : {}),
      year: w.year,
      authors: w.authors.map((a) => authors.get(a) ?? a),
      language: w.language,
      knownPairs: relations.filter((r) => r.source === w.id || r.target === w.id).map((r) => `${r.source}--${r.target}`),
    }));
  fs.writeFileSync(path.join(dir, `${name}.json`), `${JSON.stringify({ batch: name, works: list }, null, 2)}\n`);
}
console.log(
  `context-batches: ${context.length} context works in ${count} batches; ` +
    `${context.filter((w) => relations.some((r) => r.source === w.id || r.target === w.id)).length} already have a relation`,
);
