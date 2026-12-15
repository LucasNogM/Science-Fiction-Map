// Writes the review sheet of the lineages (phase 5 gate): each lineage with its summary and its
// steps, the relation between consecutive steps where one is recorded, the works that appear in more
// than one lineage, and the writers' notes from review/context/lineages.
//
//   node scripts/lineage-review.ts <out.md>

import fs from "node:fs";
import path from "node:path";

import { level } from "../src/data/rules.ts";
import { Author, Lineage, Relation, Work } from "../src/data/schema.ts";
import { withToc } from "./lib/toc.ts";

const [outFile] = process.argv.slice(2);
if (!outFile) {
  console.error("usage: node scripts/lineage-review.ts <out.md>");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const works = new Map(
  fs
    .readdirSync(path.join(root, "data", "works"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => Work.parse(read(path.join(root, "data", "works", n))))
    .map((w) => [w.id, w]),
);
const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a.name]));
const relations = Relation.array().parse(read(path.join(root, "data", "relations.json")));
const lineages = Lineage.array().parse(read(path.join(root, "data", "lineages.json")));
const notesDir = path.join(root, "review", "context", "lineages");
const notes = (id: string) => {
  const file = path.join(notesDir, `${id}.json`);
  return fs.existsSync(file) ? ((read(file) as { notes?: string | null }).notes ?? null) : null;
};

const title = (id: string) => {
  const w = works.get(id)!;
  return `*${w.titles.en ?? w.titles.main}*`;
};
const relationBetween = (a: string, b: string) => relations.find((r) => r.source === a && r.target === b);

const uses = new Map<string, string[]>();
for (const l of lineages) for (const s of l.steps) uses.set(s.work, [...(uses.get(s.work) ?? []), l.title.en]);
const shared = [...uses.entries()].filter(([, ls]) => ls.length > 1).sort((a, b) => works.get(a[0])!.year - works.get(b[0])!.year);
const steps = lineages.reduce((sum, l) => sum + l.steps.length, 0);
const linked = lineages.reduce((sum, l) => sum + l.steps.slice(1).filter((s, i) => relationBetween(l.steps[i]!.work, s.work)).length, 0);

const lines: string[] = [
  "# Lineages (phase 5)",
  "",
  "**Contents**",
  "",
  "<!-- toc -->",
  "<!-- /toc -->",
  "",
  "## Introduction",
  "",
  `The ${lineages.length} lineages, on the themes approved on 2026-10-25, with ${steps} steps in all. A lineage tells how one idea travelled through the genre (protocol, section 9): each step is a work, in chronological order, with a short text on what it does with the idea. Where a relation is recorded between two consecutive steps, it is shown under the second; ${linked} of the ${steps - lineages.length} links between consecutive steps have one, and the others join on thematic grounds.`,
  "",
  "For each lineage, check above all:",
  "",
  "- whether each step carries the idea, and whether a work that should be there is missing;",
  "- whether the texts are right about the works and free of undue spoilers;",
  "- whether a work shared with another lineage belongs in both.",
  "",
  "Written by `web/scripts/lineage-review.ts` from `data/lineages.json`.",
  "",
];

for (const l of lineages) {
  const traditions = new Set(l.steps.map((s) => works.get(s.work)!.traditions[0]));
  const years = l.steps.map((s) => works.get(s.work)!.year);
  lines.push(`## ${l.title.en}`, "", `\`${l.id}\` · ${l.steps.length} steps, ${years[0]}–${years.at(-1)} · ${traditions.size} traditions`, "", l.summary.en, "");
  l.steps.forEach((s, i) => {
    const w = works.get(s.work)!;
    const byline = w.authors.map((a) => authors.get(a) ?? a).join(", ");
    lines.push(`${i + 1}. **${w.year}** ${title(s.work)}, ${byline} (${level(w.relevance)}, ${w.traditions[0]}). ${s.text.en}`);
    const prev = l.steps[i - 1];
    const r = prev && relationBetween(prev.work, s.work);
    if (r) lines.push(`   - **Relation** from ${title(prev.work)}: ${r.type}, ${r.evidence}, strength ${r.strength}. ${r.description.en}`);
  });
  const note = notes(l.id);
  if (note) lines.push("", `**Writer's notes.** ${note.replace(/\s+/g, " ").trim()}`);
  lines.push("");
}

lines.push(
  "## Works in more than one lineage",
  "",
  shared.length ? "| Work | Year | Lineages |" : "None.",
  ...(shared.length ? ["|---|---|---|"] : []),
  ...shared.map(([id, ls]) => `| ${title(id)} | ${works.get(id)!.year} | ${ls.join("; ")} |`),
  "",
);

fs.writeFileSync(outFile, withToc(lines.join("\n")));
console.log(`lineage-review: ${lineages.length} lineages, ${steps} steps (${linked} links with a relation), ${shared.length} works in more than one -> ${outFile}`);
