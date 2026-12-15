// Prepares the relation work of phase 5 from the leads the record research found
// (review/records/relation-leads.json):
//   - review/relations/pairs.json: one candidate per pair of corpus works, with every lead that
//     names it, pointing forward in time; pairs inside one series and pairs among the
//     pilot's relations (review/relations/pilot-relations.json) are left out (protocol, section 8);
//   - review/relations/batches/rel-NN.json: the pairs in batches, for the agents that verify them;
//   - review/relations/core-batches/core-NN.json: the core works, for the directed search;
//   - review/relations/outside-leads.json: leads to works outside the corpus, as completeness hints;
//   - review/context/work-index.txt: one line per work, for the agents to match titles.
//
//   node scripts/relation-batches.ts [pairs-per-batch] [core-per-batch]

import fs from "node:fs";
import path from "node:path";

import { level } from "../src/data/rules.ts";
import { Author, Relation, Work } from "../src/data/schema.ts";

const [pairSize = "12", coreSize = "9"] = process.argv.slice(2);
const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file: string, data: unknown) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
};

const works = new Map(
  fs
    .readdirSync(path.join(root, "data", "works"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => Work.parse(read(path.join(root, "data", "works", n))))
    .map((w) => [w.id, w]),
);
const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a.name]));
const existing = Relation.array().parse(read(path.join(root, "review", "relations", "pilot-relations.json")));
const pairKey = (a: string, b: string) => [a, b].sort().join("|");
const known = new Set(existing.map((r) => pairKey(r.source, r.target)));

type Lead = {
  work: string;
  corpusId: string | null;
  type: string;
  direction: "earlier" | "later";
  quote: string;
  source: { label: string; url?: string; note?: string };
};
const leads = read(path.join(root, "review", "records", "relation-leads.json")) as Record<string, Lead[]>;

const describe = (id: string) => {
  const w = works.get(id)!;
  return {
    id,
    title: w.titles.en ?? w.titles.main,
    ...(w.titles.en && w.titles.en !== w.titles.main ? { original: w.titles.main } : {}),
    year: w.year,
    authors: w.authors.map((a) => authors.get(a) ?? a),
    level: level(w.relevance),
  };
};

type Candidate = {
  pair: string;
  source: ReturnType<typeof describe>;
  target: ReturnType<typeof describe>;
  leads: { reportedBy: string; type: string; quote: string; source: Lead["source"] }[];
  flags: string[];
};
const pairs = new Map<string, Candidate>();
const outside: { from: string; work: string; type: string; direction: string; quote: string; source: Lead["source"] }[] = [];
let sameSeries = 0;
let alreadyKnown = 0;

for (const [id, list] of Object.entries(leads)) {
  if (!works.has(id)) continue;
  for (const lead of list) {
    const other = lead.corpusId && works.has(lead.corpusId) && lead.corpusId !== id ? lead.corpusId : null;
    if (!other) {
      outside.push({ from: id, work: lead.work, type: lead.type, direction: lead.direction, quote: lead.quote, source: lead.source });
      continue;
    }
    const a = works.get(id)!;
    const b = works.get(other)!;
    if (a.series && a.series.id === b.series?.id) {
      sameSeries++;
      continue;
    }
    if (known.has(pairKey(id, other))) {
      alreadyKnown++;
      continue;
    }
    // "earlier": the other work came first and this one draws on it.
    let [source, target] = lead.direction === "earlier" ? [other, id] : [id, other];
    const flags: string[] = [];
    if (works.get(source)!.year > works.get(target)!.year) {
      [source, target] = [target, source];
      flags.push("direction swapped: the lead's direction contradicts the years");
    }
    const key = pairKey(source, target);
    const entry = pairs.get(key) ?? { pair: `${source}--${target}`, source: describe(source), target: describe(target), leads: [], flags: [] };
    entry.leads.push({ reportedBy: id, type: lead.type, quote: lead.quote, source: lead.source });
    for (const f of flags) if (!entry.flags.includes(f)) entry.flags.push(f);
    if (works.get(source)!.year === works.get(target)!.year && !entry.flags.some((f) => f.startsWith("same year"))) {
      entry.flags.push("same year: check which came first");
    }
    pairs.set(key, entry);
  }
}

const all = [...pairs.values()].sort((x, y) => x.source.year - y.source.year || x.pair.localeCompare(y.pair));
write(path.join(root, "review", "relations", "pairs.json"), all);
write(path.join(root, "review", "relations", "outside-leads.json"), outside);

const batchDir = path.join(root, "review", "relations", "batches");
fs.rmSync(batchDir, { recursive: true, force: true });
const size = Number(pairSize);
for (let i = 0; i * size < all.length; i++) {
  const name = `rel-${String(i + 1).padStart(2, "0")}`;
  write(path.join(batchDir, `${name}.json`), { batch: name, pairs: all.slice(i * size, (i + 1) * size) });
}

// The core works for the directed search, with the pairs already found for each.
const core = [...works.values()].filter((w) => level(w.relevance) === "core").sort((x, y) => x.year - y.year);
const pairsOf = (id: string) => [
  ...all.filter((p) => p.source.id === id || p.target.id === id).map((p) => p.pair),
  ...existing.filter((r) => r.source === id || r.target === id).map((r) => `${r.source}--${r.target}`),
];
const coreDir = path.join(root, "review", "relations", "core-batches");
fs.rmSync(coreDir, { recursive: true, force: true });
const coreBatches = Math.ceil(core.length / Number(coreSize));
for (let b = 0; b < coreBatches; b++) {
  const name = `core-${String(b + 1).padStart(2, "0")}`;
  const list = core.filter((_, i) => i % coreBatches === b).map((w) => ({ ...describe(w.id), knownPairs: pairsOf(w.id) }));
  write(path.join(coreDir, `${name}.json`), { batch: name, works: list });
}

// One line per work: id | title | original title | year | authors | primary tradition | level | novum.
const lines = [...works.values()]
  .sort((x, y) => x.year - y.year || x.id.localeCompare(y.id))
  .map((w) =>
    [
      w.id,
      w.titles.en ?? w.titles.main,
      w.titles.en && w.titles.en !== w.titles.main ? w.titles.main : "",
      w.year,
      w.authors.map((a) => authors.get(a) ?? a).join("; "),
      w.traditions[0],
      level(w.relevance),
      w.novum.map((n) => n.code).join(", "),
    ].join(" | "),
  );
fs.mkdirSync(path.join(root, "review", "context"), { recursive: true });
fs.writeFileSync(
  path.join(root, "review", "context", "work-index.txt"),
  `# id | title | original title | year | authors | primary tradition | level | novum codes\n${lines.join("\n")}\n`,
);

console.log(
  `relation-batches: ${all.length} pairs in ${Math.ceil(all.length / size)} batches ` +
    `(${all.filter((p) => p.flags.length).length} flagged), ${outside.length} leads outside the corpus, ` +
    `${sameSeries} inside a series, ${alreadyKnown} already in data/relations.json; ${core.length} core works in ${coreBatches} batches`,
);
