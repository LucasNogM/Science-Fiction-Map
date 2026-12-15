// Writes the review sheet of phase 5: the relations, contested and inferred first; the eras and
// movements with their members; the events with the works that anticipated them; and the works
// outside the corpus that the sources named, as completeness hints.
//
//   node scripts/context-review.ts <out.md>

import fs from "node:fs";
import path from "node:path";

import { Author, Era, Event, Relation, Work } from "../src/data/schema.ts";
import { withToc } from "./lib/toc.ts";

const [outFile] = process.argv.slice(2);
if (!outFile) {
  console.error("usage: node scripts/context-review.ts <out.md>");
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
const eras = Era.array().parse(read(path.join(root, "data", "eras.json")));
const events = Event.array().parse(read(path.join(root, "data", "events.json")));
const movements = read(path.join(root, "review", "context", "movements.json")) as Record<string, string[]>;

const title = (id: string) => {
  const w = works.get(id);
  return w ? `*${w.titles.en ?? w.titles.main}* (${w.year})` : id;
};
const byline = (id: string) => works.get(id)?.authors.map((a) => authors.get(a) ?? a).join(", ") ?? "";
const cell = (text: string) => text.replace(/\|/g, "/").replace(/\s+/g, " ").trim();

const doubtful = relations.filter((r) => r.evidence !== "documented");
const lines: string[] = [
  "# Relations, eras and events (phase 5)",
  "",
  "**Contents**",
  "",
  "<!-- toc -->",
  "<!-- /toc -->",
  "",
  "## Introduction",
  "",
  `This sheet shows what phase 5 has built so far: ${relations.length} relations between works of the corpus, ${eras.filter((e) => e.kind === "era").length} eras, ${eras.filter((e) => e.kind === "movement").length} movements (with ${Object.keys(movements).length} works in at least one movement) and ${events.length} historical events, ${events.filter((e) => e.anticipatedBy?.length).length} of them with works that anticipated them.`,
  "",
  "A relation links an earlier work to a later one that demonstrably started from it, answered it, subverted it, rewrote it, paid homage to it or continued it (protocol, section 8). The evidence is *documented* when the author or the critics say so, *contested* when the sources disagree, and *inferred* when it is our own reading. Strength runs from 1 (a minor link) to 3 (decisive).",
  "",
  "## Contested and inferred relations",
  "",
  doubtful.length ? "| Source | Target | Type | Evidence | Strength | Description |" : "None.",
  ...(doubtful.length ? ["|---|---|---|---|---|---|"] : []),
  ...doubtful.map((r) => `| ${title(r.source)} | ${title(r.target)} | ${r.type} | ${r.evidence} | ${r.strength} | ${cell(r.description.en)} |`),
  "",
  "## All relations",
  "",
  "In chronological order of the source work.",
  "",
  "| Source | Target | Type | Evidence | Strength | Description |",
  "|---|---|---|---|---|---|",
  ...relations.map((r) => `| ${title(r.source)}, ${byline(r.source)} | ${title(r.target)}, ${byline(r.target)} | ${r.type} | ${r.evidence} | ${r.strength} | ${cell(r.description.en)} |`),
  "",
  "## Eras",
  "",
  "Works fall into eras by year; eras have no members.",
  "",
  "| Era | Period | Description |",
  "|---|---|---|",
  ...eras.filter((e) => e.kind === "era").map((e) => `| ${e.name.en} | ${e.start}–${e.end ?? ""} | ${cell(e.description.en)} |`),
  "",
  "## Movements",
  "",
];
for (const m of eras.filter((e) => e.kind === "movement")) {
  const members = Object.entries(movements)
    .filter(([, list]) => list.includes(m.id))
    .map(([id]) => id)
    .sort((a, b) => (works.get(a)?.year ?? 0) - (works.get(b)?.year ?? 0));
  lines.push(
    `### ${m.name.en} (${m.start}–${m.end ?? ""})`,
    "",
    `${m.traditions?.length ? `Traditions: ${m.traditions.join(", ")}. ` : ""}${cell(m.description.en)}`,
    "",
    `Works of the corpus (${members.length}): ${members.map(title).join("; ") || "none"}.`,
    "",
  );
}
lines.push(
  "## Events",
  "",
  "| Year | Event | Category | Novum codes | Anticipated by |",
  "|---|---|---|---|---|",
  ...events.map(
    (e) => `| ${e.year} | ${cell(e.label.en)} | ${e.category} | ${(e.novum ?? []).map((c) => `\`${c}\``).join(", ")} | ${(e.anticipatedBy ?? []).map(title).join("; ")} |`,
  ),
  "",
);

// Works outside the corpus that the leads and the core search named.
const outside = read(path.join(root, "review", "relations", "outside-leads.json")) as { from: string; work: string; type: string }[];
const byWork = new Map<string, Set<string>>();
for (const o of outside) byWork.set(o.work, new Set([...(byWork.get(o.work) ?? []), o.from]));
const named = [...byWork.entries()].sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));
lines.push(
  "## Works outside the corpus named by the sources",
  "",
  `The research's relation leads named ${named.length} works that are not in the corpus. They do not enter the relations, but they serve as completeness clues; those named by more than one work come first.`,
  "",
  ...named.slice(0, 60).map(([work, from]) => `- ${cell(work)}: named by ${[...from].map(title).join("; ")}`),
  ...(named.length > 60 ? ["", `The other ${named.length - 60} are in \`review/relations/outside-leads.json\`.`] : []),
  "",
);

fs.writeFileSync(outFile, withToc(lines.join("\n")));
console.log(`context-review: ${relations.length} relations (${doubtful.length} contested or inferred), ${eras.length} eras and movements, ${events.length} events, ${named.length} outside works -> ${outFile}`);
