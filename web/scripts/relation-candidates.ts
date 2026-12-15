// Collects the relations reported in the research files and splits them into candidates between
// works that have records (to be written up in data/relations.json) and links to works outside
// the corpus (leads for the corpus sweep). Relations reported from both ends are merged.
//
//   node scripts/relation-candidates.ts <facts-dir> <out.json>

import fs from "node:fs";
import path from "node:path";

import { Work } from "../src/data/schema.ts";

const [factsDir, outFile] = process.argv.slice(2);
if (!factsDir || !outFile) {
  console.error("usage: node scripts/relation-candidates.ts <facts-dir> <out.json>");
  process.exit(1);
}

const dataDir = path.join(import.meta.dirname, "..", "..", "data");
const works = fs
  .readdirSync(path.join(dataDir, "works"))
  .filter((name) => name.endsWith(".json"))
  .map((name) => Work.parse(JSON.parse(fs.readFileSync(path.join(dataDir, "works", name), "utf8"))));
const year = new Map(works.map((w) => [w.id, w.year]));
const seriesOf = new Map(works.map((w) => [w.id, w.series?.id]));

const normalize = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/^(the|a|an|o|le|la|el|der|die|das)\s+/, "")
    .replace(/[^a-z0-9぀-鿿]+/g, " ")
    .trim();
const index = new Map<string, string>();
for (const w of works) {
  for (const title of [w.titles.main, w.titles.en, w.titles.pt, w.titles.mainLatin, w.id.replace(/-/g, " ")]) {
    if (title) index.set(normalize(title), w.id);
    // "Frankenstein; or, The Modern Prometheus" is also cited as "Frankenstein".
    if (title) index.set(normalize(title.split(/[;:(]/)[0]!), w.id);
  }
}
const lookup = (title: string) => index.get(normalize(title)) ?? index.get(normalize(title.split(/[;:(]/)[0]!));

type Candidate = {
  source: string;
  target: string;
  type: string;
  evidence: string;
  reportedBy: string[];
  summaries: string[];
  sources: string[];
};
const inCorpus = new Map<string, Candidate>();
const outside: { from: string; otherWork: string; direction: string; type: string; evidence: string; summary: string }[] = [];

for (const name of fs.readdirSync(factsDir).filter((n) => n.endsWith(".json")).sort()) {
  const facts = JSON.parse(fs.readFileSync(path.join(factsDir, name), "utf8"));
  for (const r of facts.documentedRelations ?? []) {
    const other = lookup(String(r.otherWork));
    // Order within a series comes from the series record, not from relations (protocol, section 8).
    if (other && seriesOf.get(other) && seriesOf.get(other) === seriesOf.get(facts.id)) continue;
    if (!other || other === facts.id) {
      outside.push({ from: facts.id, otherWork: r.otherWork, direction: r.direction, type: r.type, evidence: r.evidence, summary: r.summary });
      continue;
    }
    const thisFirst = r.direction === "this-influenced-other" || r.direction === "this-earlier";
    let [source, target] = thisFirst ? [facts.id, other] : [other, facts.id];
    // Relations always point forward in time (protocol, section 8).
    const [from, to] = [year.get(source), year.get(target)];
    if (from !== undefined && to !== undefined && from > to) [source, target] = [target, source];
    const key = `${source}>${target}`;
    const entry: Candidate = inCorpus.get(key) ?? { source, target, type: r.type, evidence: r.evidence, reportedBy: [], summaries: [], sources: [] };
    entry.reportedBy.push(facts.id);
    entry.summaries.push(r.summary);
    for (const s of r.sources ?? []) if (!entry.sources.includes(s)) entry.sources.push(s);
    // Keep the weaker evidence when the two ends disagree.
    const rank = { documented: 0, contested: 1, inferred: 2 } as Record<string, number>;
    if ((rank[r.evidence] ?? 2) > (rank[entry.evidence] ?? 2)) entry.evidence = r.evidence;
    inCorpus.set(key, entry);
  }
}

const result = { inCorpus: [...inCorpus.values()], outside };
fs.writeFileSync(outFile, `${JSON.stringify(result, null, 2)}\n`);
console.log(`relation-candidates: ${result.inCorpus.length} between records, ${outside.length} to works outside the corpus`);
