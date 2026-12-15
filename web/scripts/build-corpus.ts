// Builds data/corpus.json from the screening batches of the corpus sweep and the existing records,
// and adds the authors and series the corpus refers to. Batches named screen-seed-NN.json screen
// the seed list of candidates; screen-<sweep>-NN.json screen the candidates of a sweep. Merged
// entries are dropped and their origin passed to the work they were merged into. Recalibration
// batches (recal-*.json) replace the scores of the works on the inclusion line, and every work's
// status then follows the inclusion rule of docs/protocol.md, section 4.
//
//   node scripts/build-corpus.ts <screening-dir> [seed-list.txt]
//
// seed-list.txt has one "title | author | year" line per candidate of the seed list, so that
// existing records can be marked as coming from it too.

import fs from "node:fs";
import path from "node:path";

import { passesAsSeriesVolume, passesInclusion, seriesLeads } from "../src/data/rules.ts";
import { Author, CorpusEntry, Series, Work, type Source } from "../src/data/schema.ts";
import { BrazilianTitleBatch, RecalibrationBatch, ScreeningBatch, type RecalibrationEntry, type ScreeningEntry } from "./lib/corpus.ts";

const [screeningDir, seedListFile] = process.argv.slice(2);
if (!screeningDir) {
  console.error("usage: node scripts/build-corpus.ts <screening-dir> [seed-list.txt]");
  process.exit(1);
}

const dataDir = path.join(import.meta.dirname, "..", "..", "data");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const readData = (name: string): unknown[] => (fs.existsSync(path.join(dataDir, name)) ? (read(path.join(dataDir, name)) as unknown[]) : []);
const writeData = (name: string, value: unknown) => fs.writeFileSync(path.join(dataDir, name), `${JSON.stringify(value, null, 2)}\n`);

const slug = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const normalizeTitle = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .split(/[;:(]/)[0]!
    .replace(/^(the|a|an)\s+/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const report: string[] = [];
const authors = new Map(Author.array().parse(readData("authors.json")).map((a) => [a.id, a]));
const series = new Map(Series.array().parse(readData("series.json")).map((s) => [s.id, s]));
// The pilot's records (phase 2) were coded before the corpus was screened, so their scores win
// over the screening's. Records written in phase 4 follow the corpus instead: the build leaves them
// out, and the validator checks that each agrees with its corpus entry.
const pilotIds = new Set(Object.keys(read(path.join(dataDir, "..", "review", "pilot-meta.json")) as Record<string, unknown>));
const records = fs
  .readdirSync(path.join(dataDir, "works"))
  .filter((n) => n.endsWith(".json") && pilotIds.has(n.replace(/\.json$/, "")))
  .map((n) => Work.parse(read(path.join(dataDir, "works", n))));
const recordById = new Map(records.map((w) => [w.id, w]));
/** Every work with a record, the pilot's and the record phase's. */
const recordIds = new Set(fs.readdirSync(path.join(dataDir, "works")).filter((n) => n.endsWith(".json")).map((n) => n.replace(/\.json$/, "")));

// --- Screening batches -------------------------------------------------------------------------------

type Screened = { entry: ScreeningEntry; origin: string; batch: string };
const screened: Screened[] = [];
for (const name of fs.readdirSync(screeningDir).filter((n) => /^screen-.+\.json$/.test(n)).sort()) {
  const parsed = ScreeningBatch.safeParse(read(path.join(screeningDir, name)));
  if (!parsed.success) {
    report.push(`skipped ${name}: ${parsed.error.issues[0]?.path.join(".")}: ${parsed.error.issues[0]?.message}`);
    continue;
  }
  const sweep = /^screen-(.+)-\d+\.json$/.exec(name)?.[1] ?? "unknown";
  const origin = sweep === "seed" ? "seed" : `sweep:${sweep}`;
  for (const entry of parsed.data.entries) screened.push({ entry, origin, batch: name });
}

const sources = (list: ScreeningEntry["sources"]): Source[] =>
  list.map((s) => ({ label: s.label, ...(s.url ? { url: s.url } : {}), ...(s.note ? { note: s.note } : {}) }));

function authorIds(entry: ScreeningEntry, role: "author" | "editor"): string[] {
  return entry.authors
    .filter((a) => a.role === role)
    .map((a) => {
      const id = slug(a.name);
      if (!authors.has(id)) {
        authors.set(id, {
          id,
          name: a.name,
          ...(a.nameOriginal ? { nameOriginal: a.nameOriginal } : {}),
          ...(a.born ? { born: a.born } : {}),
          ...(a.died ? { died: a.died } : {}),
          ...(a.country ? { country: a.country } : {}),
          gender: a.gender,
        });
      }
      return id;
    });
}

function toCorpusEntry(entry: ScreeningEntry, origin: string[]): CorpusEntry {
  const editors = authorIds(entry, "editor");
  const t = entry.titles;
  return {
    id: entry.id,
    status: entry.decision === "include" ? "included" : "excluded",
    ...(entry.decision === "exclude"
      ? { exclusion: { gate: entry.gate1 === "out" ? ("gate1" as const) : ("gate2" as const), reason: entry.reason ?? "" } }
      : {}),
    gate1: entry.gate1,
    ...(entry.boundaryKind ? { boundaryKind: entry.boundaryKind } : {}),
    titles: {
      main: t.main,
      ...(t.first && t.first !== t.main ? { first: t.first } : {}),
      ...(t.mainLatin ? { mainLatin: t.mainLatin } : {}),
      ...(t.en && t.en !== t.main ? { en: t.en } : {}),
      ...(t.pt ? { pt: t.pt } : {}),
    },
    authors: authorIds(entry, "author"),
    ...(editors.length ? { editors } : {}),
    year: entry.year,
    ...(entry.circa ? { circa: true } : {}),
    ...(entry.bookYear && entry.bookYear > entry.year ? { bookYear: entry.bookYear } : {}),
    ...(entry.firstPartYear && entry.firstPartYear < entry.year ? { firstPartYear: entry.firstPartYear } : {}),
    ...(entry.writtenYear && entry.writtenYear < entry.year ? { writtenYear: entry.writtenYear } : {}),
    format: entry.format,
    language: entry.language,
    country: entry.country,
    traditions: entry.traditions,
    // A work out of Gate 1 is not listed in its series (see below), so it does not point to one.
    ...(entry.series && entry.gate1 !== "out" ? { series: { id: entry.series.id, position: entry.series.position } } : {}),
    ...(entry.relevance && entry.justification
      ? { relevance: { ...entry.relevance, justification: { en: entry.justification }, sources: sources(entry.sources) } }
      : {}),
    origin: [...new Set(origin)].sort(),
    ...(entry.corrections ? { corrections: entry.corrections } : {}),
    confidence: { level: entry.confidence, verified: entry.verified, ...(entry.notes ? { note: entry.notes } : {}) },
  };
}

// Group by id: one corpus entry per work, whatever the number of batches that screened it.
const byId = new Map<string, Screened[]>();
const merges: Screened[] = [];
for (const s of screened) {
  if (s.entry.decision === "merge") {
    merges.push(s);
    continue;
  }
  byId.set(s.entry.id, [...(byId.get(s.entry.id) ?? []), s]);
}

const corpus = new Map<string, CorpusEntry>();
for (const [id, group] of byId) {
  const origin = group.map((s) => s.origin);
  if (recordById.has(id)) {
    report.push(`${id}: screened in ${group.map((s) => s.batch).join(", ")}, but the work has a record; the record wins`);
    continue;
  }
  // Prefer an inclusion, then the entry with more fields checked.
  const best = [...group].sort(
    (x, y) =>
      Number(y.entry.decision === "include") - Number(x.entry.decision === "include") ||
      y.entry.verified.length - x.entry.verified.length,
  )[0]!;
  if (group.length > 1) {
    const decisions = new Set(group.map((s) => s.entry.decision));
    report.push(`${id}: screened ${group.length} times (${group.map((s) => s.batch).join(", ")})${decisions.size > 1 ? ", with different decisions" : ""}`);
  }
  corpus.set(id, toCorpusEntry(best.entry, origin));
}

// --- Existing records --------------------------------------------------------------------------------

const seedTitles = new Set(
  seedListFile && fs.existsSync(seedListFile)
    ? fs
        .readFileSync(seedListFile, "utf8")
        .split(/\r?\n/)
        .filter(Boolean)
        .map((line) => normalizeTitle(line.split("|")[0]!))
    : [],
);
for (const w of records) {
  const titles = [w.titles.main, w.titles.en, w.titles.first].filter((t): t is string => Boolean(t)).map(normalizeTitle);
  const origin = ["pilot", ...(titles.some((t) => seedTitles.has(t)) ? ["seed"] : [])];
  corpus.set(w.id, {
    id: w.id,
    status: "included",
    gate1: w.boundary ? "boundary" : "in",
    ...(w.boundary ? { boundaryKind: w.boundary.kind } : {}),
    titles: w.titles,
    authors: w.authors,
    ...(w.editors ? { editors: w.editors } : {}),
    year: w.year,
    ...(w.circa ? { circa: true } : {}),
    ...(w.bookYear ? { bookYear: w.bookYear } : {}),
    ...(w.firstPartYear ? { firstPartYear: w.firstPartYear } : {}),
    ...(w.writtenYear ? { writtenYear: w.writtenYear } : {}),
    format: w.format,
    language: w.language,
    country: w.country,
    traditions: w.traditions,
    ...(w.series ? { series: w.series } : {}),
    relevance: w.relevance,
    origin,
    confidence: w.confidence,
  });
}

// Merged entries hand their origin to the work they were merged into.
for (const m of merges) {
  const target = corpus.get(m.entry.mergeInto ?? "");
  if (!target) {
    report.push(`${m.entry.id} (${m.batch}): merged into unknown "${m.entry.mergeInto}"`);
    continue;
  }
  target.origin = [...new Set([...target.origin, m.origin])].sort();
}

// --- Recalibration and the inclusion rule -------------------------------------------------------------

// The works on the inclusion line were scored again with the protocol's scoring tables
// (recal-*.json); their new scores replace the screening's. Records keep their own scores, and a
// difference is reported for the reviewer to carry over by hand. When a work is rescored in more
// than one batch, the batch last by name wins; if the scores differ, that is reported, since the
// order of the names need not be the order the batches were made in.
const recalibration = new Map<string, RecalibrationEntry>();
const recalibratedIn = new Map<string, string>();
for (const name of fs.readdirSync(screeningDir).filter((n) => /^recal-.+\.json$/.test(n)).sort()) {
  const parsed = RecalibrationBatch.safeParse(read(path.join(screeningDir, name)));
  if (!parsed.success) {
    report.push(`skipped ${name}: ${parsed.error.issues[0]?.path.join(".")}: ${parsed.error.issues[0]?.message}`);
    continue;
  }
  for (const r of parsed.data.entries) {
    const earlier = recalibration.get(r.id);
    if (earlier && (Object.keys(r.scores) as (keyof typeof r.scores)[]).some((k) => r.scores[k] !== earlier.scores[k])) {
      report.push(`"${r.id}" is rescored differently in ${recalibratedIn.get(r.id)} and ${name}; ${name} wins`);
    }
    recalibration.set(r.id, r);
    recalibratedIn.set(r.id, name);
  }
}
let rescored = 0;
for (const [id, r] of recalibration) {
  const entry = corpus.get(id);
  if (!entry?.relevance) {
    report.push(`recalibration of unknown or unscored work "${id}"`);
    continue;
  }
  const record = recordById.get(id);
  if (record) {
    const differs = (Object.keys(r.scores) as (keyof typeof r.scores)[]).some((k) => r.scores[k] !== record.relevance[k]);
    if (differs) report.push(`record ${id}: recalibrated scores differ from the record's; update the record by hand`);
    continue;
  }
  entry.relevance = { ...entry.relevance, ...r.scores, justification: { en: r.justification }, sources: sources(r.sources) };
  rescored += 1;
}

// Brazilian editions checked after the screening (pt-*.json) settle titles.pt. Records keep theirs,
// and a difference is reported.
let ptChecked = 0;
for (const name of fs.readdirSync(screeningDir).filter((n) => /^pt-.+\.json$/.test(n)).sort()) {
  const parsed = BrazilianTitleBatch.safeParse(read(path.join(screeningDir, name)));
  if (!parsed.success) {
    report.push(`skipped ${name}: ${parsed.error.issues[0]?.path.join(".")}: ${parsed.error.issues[0]?.message}`);
    continue;
  }
  for (const check of parsed.data.entries) {
    const entry = corpus.get(check.id);
    if (!entry || !check.verified) continue;
    const record = recordById.get(check.id);
    if (record) {
      if ((record.titles.pt ?? null) !== check.pt) report.push(`record ${check.id}: Brazilian title "${check.pt}" differs from the record's`);
      continue;
    }
    if (check.pt) entry.titles.pt = check.pt;
    else delete entry.titles.pt;
    if (!entry.confidence.verified.includes("titles.pt")) entry.confidence.verified = [...entry.confidence.verified, "titles.pt"];
    ptChecked += 1;
  }
}

// The screening admitted works on a single score of 2; the inclusion rule in force now asks for
// two, or a 3 (protocol, section 4). The status follows the rule, not the screening's decision.
const STRICTER =
  "Only one score reaches 2; the corpus needs two, or a 3, or, outside the anglophone tradition, a tradition standing of 2 (protocol, section 4).";
let droppedByRule = 0;
let admittedByRecalibration = 0;
for (const entry of corpus.values()) {
  if (entry.gate1 === "out" || !entry.relevance || recordById.has(entry.id)) continue;
  const passes = passesInclusion(entry.relevance, entry.traditions[0]!);
  if (entry.status === "included" && !passes) {
    entry.status = "excluded";
    entry.exclusion = { gate: "gate2", reason: STRICTER };
    droppedByRule += 1;
  } else if (entry.status === "excluded" && passes) {
    entry.status = "included";
    delete entry.exclusion;
    admittedByRecalibration += 1;
  }
}
for (const w of records) if (!passesInclusion(w.relevance, w.traditions[0]!)) report.push(`record ${w.id} fails the inclusion rule; decide at the gate`);

// The later volumes of a series led by a core work enter with a reach of 2 (protocol, section 5).
// The leads come from the works that pass on their own, before this rule admits any volume.
const leads = seriesLeads(corpus.values());
let admittedBySeries = 0;
for (const entry of corpus.values()) {
  if (entry.status !== "excluded" || entry.exclusion?.gate !== "gate2" || !entry.series || !entry.relevance) continue;
  if (!passesAsSeriesVolume(entry.relevance, entry.series.position, leads.get(entry.series.id))) continue;
  entry.status = "included";
  delete entry.exclusion;
  admittedBySeries += 1;
}

// --- Series ------------------------------------------------------------------------------------------

// Every screened volume is listed in its series, the ones that failed Gate 2 included, so that the
// interface can show the whole series (protocol, section 5).
const titleCase = (id: string) => id.split("-").map((w) => w[0]!.toUpperCase() + w.slice(1)).join(" ");
for (const [id, group] of byId) {
  const entry = corpus.get(id);
  const info = group.find((s) => s.entry.series)?.entry.series;
  if (!entry?.series || !info || entry.gate1 === "out") continue;
  const title = group.map((s) => s.entry.series?.title).find((t): t is string => Boolean(t));
  if (!series.has(info.id) && !title) report.push(`series "${info.id}" has no title; using "${titleCase(info.id)}"`);
  const owner = series.get(info.id) ?? {
    id: info.id,
    title: { main: title ?? titleCase(info.id) },
    authors: entry.authors.length ? entry.authors : (entry.editors ?? []),
    volumes: [] as Series["volumes"],
  };
  // A volume with a record points at it; any other is listed by title.
  const volume = recordIds.has(id) ? { position: info.position, work: id } : { position: info.position, title: entry.titles.main, year: entry.year };
  owner.volumes = [...owner.volumes.filter((v) => v.position !== info.position), volume].sort((x, y) => x.position - y.position);
  series.set(owner.id, owner);
}

// The authors and series files are read back on every run, so a series or author that no work
// refers to any more (after an id was corrected) is dropped here.
const usedSeries = new Set([...corpus.values()].flatMap((e) => (e.series ? [e.series.id] : [])));
for (const w of records) if (w.series) usedSeries.add(w.series.id);
for (const id of series.keys()) if (!usedSeries.has(id)) series.delete(id);
const usedAuthors = new Set([...corpus.values()].flatMap((e) => [...e.authors, ...(e.editors ?? [])]));
for (const w of records) for (const id of [...w.authors, ...(w.editors ?? [])]) usedAuthors.add(id);
for (const s of series.values()) for (const id of s.authors) usedAuthors.add(id);
for (const id of authors.keys()) if (!usedAuthors.has(id)) authors.delete(id);

const entries = [...corpus.values()].sort((x, y) => x.year - y.year || x.id.localeCompare(y.id));
const invalid = entries.flatMap((e) => {
  const r = CorpusEntry.safeParse(e);
  return r.success ? [] : [`${e.id}: ${r.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`];
});
for (const line of invalid) report.push(`invalid: ${line}`);

writeData("corpus.json", entries);
writeData("authors.json", [...authors.values()].sort((x, y) => x.id.localeCompare(y.id)));
writeData("series.json", [...series.values()]);

const included = entries.filter((e) => e.status === "included").length;
for (const line of report) console.log(`build-corpus: ${line}`);
console.log(
  `build-corpus: ${entries.length} works in data/corpus.json (${included} included, ${entries.length - included} excluded), ` +
    `${merges.length} merged, ${rescored} rescored (${droppedByRule} dropped by the inclusion rule, ${admittedByRecalibration} admitted), ${admittedBySeries} admitted by the series rule, ${ptChecked} Brazilian titles checked, ` +
    `${authors.size} authors, ${series.size} series`,
);
