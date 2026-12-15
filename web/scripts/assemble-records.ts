// Assembles work records in data/works from the four inputs of a coding round:
//   - research files (bibliographic facts with sources), one per work;
//   - the final coding (scripts/adjudicate.ts output);
//   - drafted texts, one per work;
//   - the cover manifest (scripts/fetch-covers.ts output);
// plus a meta file giving each work's traditions, its series and, when the cover comes from a
// later edition, that edition's publisher, place and year. Authors are merged into
// data/authors.json. Works missing any input are skipped and reported. A work coded with an older
// major codebook gets its recheck against the current one (scripts/lib/recheck.ts).
//
//   node scripts/assemble-records.ts <facts-dir> <final-coding.json> <texts-dir> <covers.json> <meta.json>

import fs from "node:fs";
import path from "node:path";

import { Author, Codebook, Work, type Source } from "../src/data/schema.ts";
import { CodingFile } from "./lib/coding.ts";
import { applyRecheck, loadRechecks } from "./lib/recheck.ts";

const [factsDir, codingFile, textsDir, coversFile, metaFile] = process.argv.slice(2);
if (!factsDir || !codingFile || !textsDir || !coversFile || !metaFile) {
  console.error("usage: node scripts/assemble-records.ts <facts-dir> <final-coding.json> <texts-dir> <covers.json> <meta.json>");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string) => JSON.parse(fs.readFileSync(file, "utf8"));
const coding = CodingFile.parse(read(codingFile));
const covers: Record<string, any> = fs.existsSync(coversFile) ? read(coversFile) : {};
type Meta = {
  traditions: string[];
  series?: { id: string; position: number };
  coverEdition?: { publisher: string; place?: string; year: number };
};
const meta: Record<string, Meta> = read(metaFile);
const codebook = Codebook.parse(read(path.join(root, "data", "codebook.json")));
const rechecks = loadRechecks(root);

const en = (text: string) => ({ en: text.trim() });
const words = (text: string) => text.trim().split(/\s+/).length;
const isYear = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value);
const slug = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const authorsFile = path.join(root, "data", "authors.json");
const authors = new Map<string, Author>(
  (fs.existsSync(authorsFile) ? (read(authorsFile) as Author[]) : []).map((a) => [a.id, a]),
);

const report: string[] = [];
const COVER_KINDS = new Set(["cover", "title-page", "frontispiece", "magazine-cover"]);

for (const entry of coding.works) {
  const id = entry.id;
  const factsPath = path.join(factsDir, `${id}.json`);
  const textsPath = path.join(textsDir, `${id}.json`);
  if (!fs.existsSync(factsPath) || !fs.existsSync(textsPath) || !meta[id]) {
    report.push(`skipped ${id}: missing ${[!fs.existsSync(factsPath) && "facts", !fs.existsSync(textsPath) && "texts", !meta[id] && "meta"].filter(Boolean).join(", ")}`);
    continue;
  }
  const facts = read(factsPath);
  const texts = read(textsPath);
  const warn = (message: string) => report.push(`${id}: ${message}`);

  // --- Authors ---------------------------------------------------------------------------------
  const authorIds: string[] = [];
  for (const a of facts.authors ?? []) {
    const authorId = slug(a.name);
    authorIds.push(authorId);
    const record: Author = {
      id: authorId,
      name: a.name,
      ...(a.nameOriginal ? { nameOriginal: a.nameOriginal } : {}),
      ...(isYear(a.born) ? { born: a.born } : {}),
      ...(isYear(a.died) ? { died: a.died } : {}),
      ...(typeof a.country === "string" && /^[A-Z]{2}$/.test(a.country) ? { country: a.country } : {}),
      gender: ["woman", "man", "nonbinary"].includes(a.gender) ? a.gender : "unknown",
    };
    authors.set(authorId, { ...authors.get(authorId), ...record });
  }

  // --- Texts must cover exactly the coded codes ----------------------------------------------------
  for (const n of entry.novum) if (!texts.novum?.[n.code]) warn(`no description for novum ${n.code}`);
  for (const q of entry.questions) if (!texts.questions?.[q.code]) warn(`no note for question ${q.code}`);
  for (const key of ["premise", "discussion", "significance"] as const) {
    const n = words(texts.texts?.[key] ?? "");
    if (n > 60) warn(`${key} has ${n} words (limit 60)`);
  }

  // --- Sources -----------------------------------------------------------------------------------
  const sources: Source[] = (texts.relevanceSources?.length ? texts.relevanceSources : facts.sources ?? [])
    .slice(0, 3)
    .map((s: any) => ({
      label: s.label,
      ...(s.url ? { url: s.url } : {}),
      ...(s.note ? { note: s.note } : {}),
    }));

  // --- Cover -------------------------------------------------------------------------------------
  const candidate = facts.coverCandidate;
  const manifest = covers[id];
  let cover: Record<string, unknown> | undefined;
  if (manifest && candidate && fs.existsSync(path.join(root, "data", "covers", `${id}.webp`))) {
    const firstEdition = Boolean(candidate.isFirstEdition);
    // A later edition is described in free text in the research file, so its publisher, place
    // and year come from the meta file.
    const later = meta[id]!.coverEdition;
    if (!firstEdition && !later) warn("cover from a later edition needs coverEdition in the meta file");
    const edition = firstEdition
      ? {
          publisher: facts.firstEdition?.publisher ?? candidate.edition,
          ...(facts.firstEdition?.place ? { place: facts.firstEdition.place } : {}),
          year: facts.firstEdition?.year ?? facts.bookYear ?? facts.year,
        }
      : (later ?? { publisher: String(candidate.edition ?? "unknown edition"), year: facts.year });
    const fileName = decodeURIComponent(new URL(manifest.filePage).pathname.split("/").pop() ?? "");
    cover = {
      kind: COVER_KINDS.has(candidate.kind) ? candidate.kind : "cover",
      edition,
      firstEdition,
      license: manifest.license,
      source: { label: `${new URL(manifest.filePage).host}, "${fileName.replace(/^[^:]+:/, "").replace(/_/g, " ")}"`, url: manifest.filePage },
      // Commons often lists the book's author as the "artist" of a scanned title page, or
      // "Unknown author" when there is none.
      ...(manifest.artist &&
      !/^unknown/i.test(manifest.artist) &&
      !(facts.authors ?? []).some((a: any) => manifest.artist.startsWith(a.name))
        ? { credit: manifest.artist }
        : {}),
      ...(!firstEdition ? { note: String(candidate.notes || "The first edition's cover could not be found; this is an early later edition.") } : {}),
    };
  }

  // --- Confidence --------------------------------------------------------------------------------
  const level = ["high", "medium", "low"].includes(facts.confidence) ? facts.confidence : "medium";
  const verified =
    level === "high"
      ? [
          "year",
          "authors",
          "titles.main",
          "format",
          ...(facts.titles?.en ? ["titles.en"] : []),
          ...(facts.titles?.pt ? ["titles.pt"] : []),
          ...(facts.awards?.length ? ["awards"] : []),
          ...(cover?.firstEdition ? ["cover"] : []),
        ]
      : level === "medium"
        ? ["year", "authors", "titles.main", "format"]
        : [];

  const year: number = facts.year;
  const work = {
    id,
    titles: {
      main: facts.titles.original,
      ...(facts.titles.first && facts.titles.first !== facts.titles.original ? { first: facts.titles.first } : {}),
      ...(facts.titles.originalLatin ? { mainLatin: facts.titles.originalLatin } : {}),
      ...(facts.titles.en && facts.titles.en !== facts.titles.original ? { en: facts.titles.en } : {}),
      ...(facts.titles.pt ? { pt: facts.titles.pt } : {}),
    },
    authors: authorIds,
    year,
    ...(facts.circa ? { circa: true } : {}),
    ...(isYear(facts.bookYear) && facts.bookYear > year ? { bookYear: facts.bookYear } : {}),
    ...(isYear(facts.firstPartYear) && facts.firstPartYear < year ? { firstPartYear: facts.firstPartYear } : {}),
    ...(isYear(facts.writtenYear) && facts.writtenYear < year ? { writtenYear: facts.writtenYear } : {}),
    format: facts.format,
    language: facts.language,
    country: facts.country,
    traditions: meta[id]!.traditions,
    ...(meta[id]!.series ? { series: meta[id]!.series } : {}),
    venue: facts.venue,
    ...(entry.gate1 === "boundary" && entry.boundaryKind
      ? { boundary: { kind: entry.boundaryKind, note: en(texts.boundaryNote ?? "") } }
      : {}),
    relevance: { ...entry.relevance, justification: en(texts.relevanceJustification), sources },
    codebookVersion: coding.codebookVersion,
    novum: entry.novum.map((n) => ({ code: n.code, mode: n.mode, description: en(texts.novum?.[n.code] ?? "") })),
    extrapolation: en(texts.extrapolation),
    tension: { poles: [en(texts.tension.poles[0]), en(texts.tension.poles[1])], description: en(texts.tension.description) },
    questions: entry.questions.map((q) => ({ code: q.code, weight: q.weight, note: en(texts.questions?.[q.code] ?? "") })),
    stance: { ...entry.stance, note: en(texts.stanceNote) },
    texts: {
      premise: en(texts.texts.premise),
      discussion: en(texts.texts.discussion),
      significance: en(texts.texts.significance),
      significanceSpoiler: Boolean(texts.texts.significanceSpoiler),
    },
    ...((facts.awards ?? []).length
      ? {
          awards: facts.awards
            .filter((a: any) => a.award && isYear(a.year) && ["winner", "finalist"].includes(a.result))
            .map((a: any) => ({ award: a.award, ...(a.category ? { category: a.category } : {}), year: a.year, result: a.result })),
        }
      : {}),
    ...(cover ? { cover } : {}),
    confidence: {
      level,
      verified,
      ...(facts.notes ? { note: String(facts.notes) } : {}),
    },
  };

  const parsed = Work.safeParse(work);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) warn(`schema: ${issue.path.join(".")}: ${issue.message}`);
    continue;
  }
  fs.mkdirSync(path.join(root, "data", "works"), { recursive: true });
  const recheck = rechecks.get(id);
  const record =
    parsed.data.codebookVersion !== codebook.version && recheck?.version === codebook.version
      ? applyRecheck(parsed.data, recheck.entry, codebook).work
      : parsed.data;
  fs.writeFileSync(path.join(root, "data", "works", `${id}.json`), `${JSON.stringify(record, null, 2)}\n`);
  if (!cover) warn("no cover yet");
  if (texts.disagreements) warn(`drafter disagrees: ${texts.disagreements}`);
}

const sortedAuthors = [...authors.values()].sort((x, y) => x.id.localeCompare(y.id));
fs.writeFileSync(authorsFile, `${JSON.stringify(sortedAuthors, null, 2)}\n`);
const written = fs.existsSync(path.join(root, "data", "works")) ? fs.readdirSync(path.join(root, "data", "works")).length : 0;
for (const line of report) console.log(`assemble: ${line}`);
console.log(`assemble: ${written} records in data/works, ${sortedAuthors.length} authors`);
