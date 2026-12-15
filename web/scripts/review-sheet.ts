// Writes a readable sheet of the records in data/works, for the reviewer at a phase gate. With
// the round's final coding and drafted texts it also lists the adjudication notes and the
// drafters' objections for each work. A list of record-phase batches limits the sheet to their
// works; without one, the sheet covers the works of the coding file (the pilot's), or every record
// when there is no coding file either.
//
//   node scripts/review-sheet.ts <out.md> [final-coding.json] [texts-dir] [batch,batch,...]

import fs from "node:fs";
import path from "node:path";

import { computedLevel, globalScores, isProvisional, level } from "../src/data/rules.ts";
import { Author, Codebook, Relation, Series, Work } from "../src/data/schema.ts";
import { withToc } from "./lib/toc.ts";

const [outFile, codingFile, textsDir, batchList] = process.argv.slice(2);
if (!outFile) {
  console.error("usage: node scripts/review-sheet.ts <out.md> [final-coding.json] [texts-dir] [batch,batch,...]");
  process.exit(1);
}

const dataDir = path.join(import.meta.dirname, "..", "..", "data");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
const readList = (file: string): unknown[] => (fs.existsSync(path.join(dataDir, file)) ? (read(file) as unknown[]) : []);

const codebook = Codebook.parse(read("codebook.json"));
const labels = new Map(codebook.codes.map((c) => [c.id, c.label.en]));
const authors = new Map(Author.array().parse(readList("authors.json")).map((a) => [a.id, a]));
const series = new Map(Series.array().parse(readList("series.json")).map((s) => [s.id, s]));
const relations = Relation.array().parse(readList("relations.json"));
const coding = codingFile ? (JSON.parse(fs.readFileSync(codingFile, "utf8")) as { works: { id: string; notes: string }[] }) : undefined;
const notes = new Map(coding?.works.map((w) => [w.id, w.notes]) ?? []);
const only = batchList
  ? new Set(
      batchList
        .split(",")
        .flatMap((b) => (JSON.parse(fs.readFileSync(path.join(dataDir, "..", "review", "records", "batches", `${b}.json`), "utf8")) as { works: { id: string }[] }).works.map((w) => w.id)),
    )
  : coding && new Set(notes.keys());
const works = fs
  .readdirSync(path.join(dataDir, "works"))
  .filter((name) => name.endsWith(".json") && (!only || only.has(name.replace(/.json$/, ""))))
  .map((name) => Work.parse(read(path.join("works", name))))
  .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
const byId = new Map(works.map((w) => [w.id, w]));

const DIMENSIONS = [
  ["influence", "influence"],
  ["acclaim", "acclaim"],
  ["reach", "reach"],
  ["historicalRole", "historical role"],
  ["representativeness", "representativeness"],
  ["innovation", "innovation"],
  ["traditionStanding", "tradition standing"],
] as const;
const title = (w: Work) => w.titles.en ?? w.titles.main;
const words = (text: string) => text.trim().split(/\s+/).length;
const source = (s: { label: string; url?: string | undefined; note?: string | undefined }) =>
  `${s.url ? `[${s.label}](${s.url})` : s.label}${s.note ? ` — ${s.note}` : ""}`;

const lines: string[] = [
  batchList ? `# Record review: batches ${batchList.split(",").join(", ")}` : coding ? "# Record review: pilot" : "# Record review",
  "",
  "**Contents**",
  "",
  "<!-- toc -->",
  "<!-- /toc -->",
  "",
  "## Introduction",
  "",
  `The ${works.length} records${batchList ? " of these batches" : coding ? " of the pilot" : ""}, in chronological order, as they stand in \`data/works\`.`,
  "",
  "For each work, check above all:",
  "",
  "- whether the computed **level** matches your judgment (the protocol asks for this check in the pilot);",
  "- whether the **novum** and the **questions** describe the work, and whether the weights make sense;",
  "- whether the **stance** (−2 to +2 on the three axes) is the work's, not its characters';",
  "- whether the **texts** (premise, discussion, significance) are correct and free of undue spoilers.",
  "",
  "The adjudication notes say which codes stayed or went and why: (A, B) are the two independent",
  "coders, (C) the adjudication. Written by `web/scripts/review-sheet.ts`.",
  "",
];

works.forEach((w, i) => {
  const r = w.relevance;
  const scores = globalScores(r);
  const computed = computedLevel(r);
  const finalLevel = level(r);
  const names = w.authors.map((id) => authors.get(id)?.name ?? id).join(", ");
  lines.push(`## ${i + 1}. ${title(w)} (${w.year})`, "");
  lines.push(`**${names}** · ${w.format} · ${w.language} · ${w.country} · ${w.traditions.join(", ")}`, "");

  const titleParts = [`main: *${w.titles.main}*`];
  if (w.titles.first) titleParts.push(`first published as *${w.titles.first}*`);
  if (w.titles.mainLatin) titleParts.push(`transliteration: *${w.titles.mainLatin}*`);
  if (w.titles.en) titleParts.push(`English: *${w.titles.en}*`);
  titleParts.push(w.titles.pt ? `Brazilian edition: *${w.titles.pt}*` : "no Brazilian edition");
  lines.push(`- **Titles:** ${titleParts.join("; ")}.`);
  const dates = [`published ${w.year}`];
  if (w.bookYear) dates.push(`book ${w.bookYear}`);
  if (w.firstPartYear) dates.push(`first part ${w.firstPartYear}`);
  if (w.writtenYear) dates.push(`written ${w.writtenYear}`);
  lines.push(`- **Dates:** ${dates.join(", ")}${isProvisional(w.year) ? " (provisional relevance)" : ""}.`);
  if (w.series) {
    const s = series.get(w.series.id);
    lines.push(`- **Series:** ${s?.title.en ?? s?.title.main ?? w.series.id}, volume ${w.series.position} of ${s?.volumes.length ?? "?"}.`);
  }
  lines.push(
    `- **Level:** ${finalLevel}${finalLevel !== computed ? ` (computed: ${computed})` : ""}. ` +
      `Scores: ${DIMENSIONS.map(([key, name]) => `${name} ${r[key]}`).join(", ")}; sum of the six global scores (tradition standing excluded) ${scores.reduce((a, b) => a + b, 0)}.`,
  );
  if (w.boundary) lines.push(`- **Boundary:** ${w.boundary.kind}. ${w.boundary.note.en}`);
  if (w.awards?.length) {
    lines.push(`- **Awards:** ${w.awards.map((a) => `${a.award}${a.category ? ` (${a.category})` : ""} ${a.year}, ${a.result}`).join("; ")}.`);
  }
  lines.push(
    w.cover
      ? `- **Cover:** ${w.cover.kind}, ${w.cover.firstEdition ? "first edition" : "later edition"} (${w.cover.edition.publisher}, ${w.cover.edition.year}); ${w.cover.license}${w.cover.credit ? `, ${w.cover.credit}` : ""}. ${source(w.cover.source)}${w.cover.note ? `. ${w.cover.note}` : ""}`
      : "- **Cover:** not found.",
  );
  lines.push(`- **Confidence:** ${w.confidence.level}; verified: ${w.confidence.verified.join(", ") || "none"}.`, "");

  lines.push("**Relevance.** " + r.justification.en, "");
  for (const s of r.sources) lines.push(`- ${source(s)}`);
  lines.push("");

  lines.push("**Novum**", "");
  for (const n of w.novum) lines.push(`- \`${n.code}\` (${labels.get(n.code)}), *${n.mode}*: ${n.description.en}`);
  lines.push("");
  if (w.extrapolation) lines.push(`**Extrapolation.** ${w.extrapolation.en}`, "");
  if (w.tension) lines.push(`**Tension.** ${w.tension.poles[0].en} × ${w.tension.poles[1].en}: ${w.tension.description.en}`, "");
  lines.push("**Questions**", "");
  for (const q of w.questions) lines.push(`- \`${q.code}\` (${labels.get(q.code)}), weight ${q.weight}${q.note ? `: ${q.note.en}` : ""}`);
  const s = w.stance;
  lines.push(
    "",
    `**Stance.** Society ${s.society}, novum ${s.novum}, horizon ${s.horizon}${s.ambivalent ? ", ambivalent" : ""}. ${s.note.en}`,
    "",
  );

  lines.push(w.texts ? "**Texts**" : "**Texts:** light record, no texts.", "");
  for (const [key, name] of [["premise", "Premise"], ["discussion", "Discussion"], ["significance", "Significance"]] as const) {
    if (!w.texts) break;
    const text = w.texts[key].en;
    const spoiler = key === "significance" && w.texts.significanceSpoiler ? " (spoiler)" : "";
    lines.push(`- *${name}${spoiler}, ${words(text)} words:* ${text}`);
  }
  lines.push("");

  const linked = relations.filter((rel) => rel.source === w.id || rel.target === w.id);
  if (linked.length) {
    lines.push("**Relations**", "");
    for (const rel of linked) {
      const other = byId.get(rel.source === w.id ? rel.target : rel.source);
      const arrow = rel.source === w.id ? "→" : "←";
      lines.push(`- ${arrow} *${other ? title(other) : "?"}*: ${rel.type}, ${rel.evidence}, strength ${rel.strength}. ${rel.description.en}`);
    }
    lines.push("");
  }

  // The pilot's drafters wrote `disagreements`; the record phase's write `objections`.
  const drafted = textsDir && fs.existsSync(path.join(textsDir, `${w.id}.json`))
    ? (JSON.parse(fs.readFileSync(path.join(textsDir, `${w.id}.json`), "utf8")) as { disagreements?: string; objections?: string | null })
    : undefined;
  const objection = drafted?.objections ?? drafted?.disagreements;
  if (notes.get(w.id) || objection || w.confidence.note) {
    lines.push("**For review**", "");
    if (notes.get(w.id)) lines.push(`- *Adjudication:* ${notes.get(w.id)}`);
    if (objection) lines.push(`- *Writer's objection:* ${objection}`);
    if (w.confidence.note) lines.push(`- *Research notes:* ${w.confidence.note}`);
    lines.push("");
  }
});

fs.writeFileSync(outFile, withToc(`${lines.join("\n").trimEnd()}\n`));
console.log(`review-sheet: ${works.length} records written to ${outFile}`);
