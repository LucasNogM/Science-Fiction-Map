// Assembles the records of the record phase (phase 4) in data/works. A work's identity, Gate 1
// status and relevance come from data/corpus.json; the rest from the working files in
// review/records:
//   - research/<id>.json: first appearance, awards, authors' details, cover candidate;
//   - coding/<batch>.final.json, or else coding/<batch>.a.json: the codes and the stance;
//   - texts/<id>.json: the sentences and, for a full record, the texts;
//   - covers.json: the cover manifest written by scripts/fetch-covers.ts;
//   - cover-search/<id>.json: a cover found after the research (stage 4.5), used instead of the
//     research's candidate;
//   - recheck/<list>.json: for a work coded with an older major codebook, its recheck against the
//     current one (scripts/lib/recheck.ts);
//   - review/context/movements.json: the work's movements (scripts/assemble-context.ts);
//   - review/subgenres/subgenres.json: the work's subgenres (scripts/assemble-subgenres.ts);
//   - review/metrics/reprints.json: for a book, the works of the corpus it reprints
//     (scripts/assemble-reprints.ts);
//   - endings/<id>.json: for a work whose ending the first research did not find, the ending found
//     later, with the horizon and the stance note it calls for.
// Context-level works get a light record, the others a full one. Authors' details found in the
// research are added to data/authors.json where it has none. The relations the research found are
// gathered in review/records/relation-leads.json for phase 5. Problems are reported; a work with a
// missing input or a schema error is skipped.
//
//   node scripts/assemble-works.ts <batch> [<batch> ...]

import fs from "node:fs";
import path from "node:path";

import type { z } from "zod";

import { level } from "../src/data/rules.ts";
import { Author, Codebook, CorpusEntry, VerifiableField, Work, type Cover } from "../src/data/schema.ts";
import { CodingFile, type CodingEntry } from "./lib/coding.ts";
import { horizonUnknown } from "./lib/ending.ts";
import { applyRecheck, loadRechecks } from "./lib/recheck.ts";
import { Batch, CoverSearchFile, ResearchFile, TextsFile } from "./lib/records.ts";

const batches = process.argv.slice(2);
if (batches.length === 0) {
  console.error("usage: node scripts/assemble-works.ts <batch> [<batch> ...]");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const records = path.join(root, "review", "records");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const exists = (file: string) => fs.existsSync(file);
const words = (text: string) => text.trim().split(/\s+/).length;
const en = (text: string) => ({ en: text.trim() });

const corpus = new Map(CorpusEntry.array().parse(read(path.join(root, "data", "corpus.json"))).map((e) => [e.id, e]));
const authorsFile = path.join(root, "data", "authors.json");
const authors = new Map(Author.array().parse(read(authorsFile)).map((a) => [a.id, a]));
const coversFile = path.join(records, "covers.json");
const covers: Record<string, { filePage: string; license: Cover["license"]; artist: string | null; sourceLabel?: string }> = exists(coversFile)
  ? (read(coversFile) as never)
  : {};
// Each work's movements, from scripts/assemble-context.ts (phase 5).
const movementsFile = path.join(root, "review", "context", "movements.json");
const movements: Record<string, string[]> = exists(movementsFile) ? (read(movementsFile) as never) : {};
// Each work's subgenres, from scripts/assemble-subgenres.ts (phase 8, stage 8.0b).
const subgenresFile = path.join(root, "review", "subgenres", "subgenres.json");
const subgenres: Record<string, z.infer<typeof Work>["subgenres"]> = exists(subgenresFile) ? (read(subgenresFile) as never) : {};
// Endings found by the targeted search after the first research (phase 6): the horizon and the
// stance note they call for.
type Ending = { work: string; found: boolean; horizon: number | null; stanceNote: string | null };
const endingsDir = path.join(records, "endings");
const endings = new Map(
  (exists(endingsDir) ? fs.readdirSync(endingsDir).filter((n) => n.endsWith(".json")) : [])
    .map((n) => read(path.join(endingsDir, n)) as Ending)
    .filter((e) => e.found && e.horizon !== null)
    .map((e) => [e.work, e]),
);
// The works of the corpus each book reprints, from scripts/assemble-reprints.ts (phase 6).
const reprintsFile = path.join(root, "review", "metrics", "reprints.json");
const reprints: Record<string, { works: string[]; contents?: number }> = exists(reprintsFile) ? (read(reprintsFile) as never) : {};
const leadsFile = path.join(records, "relation-leads.json");
const leads: Record<string, unknown[]> = exists(leadsFile) ? (read(leadsFile) as never) : {};
const codebook = Codebook.parse(read(path.join(root, "data", "codebook.json")));
const rechecks = loadRechecks(root);

const report: string[] = [];
let written = 0;

/** The final coding of each work in a batch: the adjudicated one if the work was double coded. */
function codingsOf(batch: string): Map<string, { entry: CodingEntry; version: string }> {
  const out = new Map<string, { entry: CodingEntry; version: string }>();
  for (const kind of ["a", "final"]) {
    const file = path.join(records, "coding", `${batch}.${kind}.json`);
    if (!exists(file)) continue;
    const parsed = CodingFile.safeParse(read(file));
    if (!parsed.success) {
      report.push(`${batch}.${kind}.json: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
      continue;
    }
    for (const entry of parsed.data.works) out.set(entry.id, { entry, version: parsed.data.codebookVersion });
  }
  return out;
}

function parseFile<T>(schema: { safeParse: (v: unknown) => { success: true; data: T } | { success: false; error: { issues: { path: PropertyKey[]; message: string }[] } } }, file: string, id: string, what: string): T | undefined {
  if (!exists(file)) {
    report.push(`${id}: no ${what} file`);
    return undefined;
  }
  const parsed = schema.safeParse(read(file));
  if (!parsed.success) {
    report.push(`${id}: ${what}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    return undefined;
  }
  return parsed.data;
}

for (const batch of batches) {
  const batchFile = Batch.parse(read(path.join(records, "batches", `${batch}.json`)));
  const codings = codingsOf(batch);
  for (const bw of batchFile.works) {
    const id = bw.id;
    const warn = (message: string) => report.push(`${id}: ${message}`);
    const entry = corpus.get(id);
    if (!entry || entry.status !== "included" || !entry.relevance) {
      warn("not an included work of the corpus");
      continue;
    }
    const research = parseFile(ResearchFile, path.join(records, "research", `${id}.json`), id, "research");
    const texts = parseFile(TextsFile, path.join(records, "texts", `${id}.json`), id, "texts");
    const coding = codings.get(id);
    if (!coding) warn("no coding");
    if (!research || !texts || !coding) continue;
    const c = coding.entry;
    const light = level(entry.relevance) === "context";

    // --- Checks against the corpus and between the files ------------------------------------------
    const corpusGate = entry.gate1 === "boundary" ? `boundary (${entry.boundaryKind})` : entry.gate1;
    const codedGate = c.gate1 === "boundary" ? `boundary (${c.boundaryKind})` : c.gate1;
    if (corpusGate !== codedGate) warn(`Gate 1: corpus ${corpusGate}, coded ${codedGate}${c.notes ? ` (${c.notes})` : ""}`);
    // A correction already made in the screening no longer needs a reviewer.
    const current = (field: string): unknown =>
      field.startsWith("titles.") ? entry.titles[field.slice("titles.".length) as keyof typeof entry.titles] : (entry as Record<string, unknown>)[field];
    for (const fix of research.identity.corrections) {
      if (String(current(fix.field) ?? null) === String(fix.found)) continue;
      warn(`correction to apply: ${fix.field} "${fix.corpus}" -> "${fix.found}" (${fix.source.label})`);
    }
    const novumCodes = c.novum.map((n) => n.code);
    const questionCodes = c.questions.map((q) => q.code);
    const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
    if (!same(novumCodes, Object.keys(texts.novum))) warn(`novum descriptions ${Object.keys(texts.novum).join(", ")} do not match the codes ${novumCodes.join(", ")}`);
    if (!light && !same(questionCodes, Object.keys(texts.questions ?? {}))) warn(`question notes do not match the codes ${questionCodes.join(", ")}`);
    if (light && (texts.extrapolation || texts.tension || texts.questions || texts.texts)) warn("light record: extra texts left out");
    if (!light) {
      for (const key of ["premise", "discussion", "significance"] as const) {
        const n = texts.texts ? words(texts.texts[key]) : 0;
        if (n > 60) warn(`${key} has ${n} words (limit 60)`);
      }
    }
    if (entry.gate1 === "boundary" && !texts.boundaryNote) warn("boundary work without a boundary note");
    if (texts.objections) warn(`drafter objects: ${texts.objections}`);
    for (const p of c.proposals) warn(`code proposal: ${p}`);

    // --- Authors -------------------------------------------------------------------------------
    for (const a of research.authors) {
      const known = authors.get(a.id);
      if (!known) {
        warn(`author ${a.id} is not in data/authors.json`);
        continue;
      }
      const details = {
        ...(a.nameOriginal && !known.nameOriginal ? { nameOriginal: a.nameOriginal } : {}),
        ...(a.born && known.born === undefined ? { born: a.born } : {}),
        ...(a.died && known.died === undefined ? { died: a.died } : {}),
        ...(a.country && !known.country ? { country: a.country } : {}),
        ...(a.gender !== "unknown" && known.gender === "unknown" ? { gender: a.gender } : {}),
      };
      for (const key of ["born", "died", "country"] as const) {
        if (a[key] && known[key] !== undefined && known[key] !== a[key]) warn(`author ${a.id}: ${key} ${known[key]} in data, ${a[key]} in the research`);
      }
      authors.set(a.id, { ...known, ...details });
    }

    // --- Cover ---------------------------------------------------------------------------------
    let cover: Cover | undefined;
    const searchFile = path.join(records, "cover-search", `${id}.json`);
    const searched = exists(searchFile) ? parseFile(CoverSearchFile, searchFile, id, "cover search")?.coverCandidate : undefined;
    const candidate = searched ?? research.coverCandidate;
    const manifest = covers[id];
    if (candidate && manifest && exists(path.join(root, "data", "covers", `${id}.webp`))) {
      // The research's first book edition describes the cover only when the image is of that
      // edition; a story's first appearance in a magazine or an anthology keeps the candidate's own.
      const candidateYear = Number(/\b(1[5-9]\d\d|20\d\d)\b/.exec(candidate.edition)?.[1] ?? entry.year);
      const edition = candidate.isFirstEdition && research.firstEdition && research.firstEdition.year === candidateYear
        ? { publisher: research.firstEdition.publisher, ...(research.firstEdition.place ? { place: research.firstEdition.place } : {}), year: research.firstEdition.year }
        : { publisher: candidate.edition, year: candidateYear };
      const fileName = decodeURIComponent(new URL(manifest.filePage).pathname.split("/").pop() ?? "");
      const authorNames = entry.authors.map((a) => authors.get(a)?.name ?? a);
      cover = {
        kind: candidate.kind,
        edition,
        firstEdition: candidate.isFirstEdition,
        license: manifest.license,
        source: {
          label: manifest.sourceLabel ?? `${new URL(manifest.filePage).host}, "${fileName.replace(/^[^:]+:/, "").replace(/_/g, " ")}"`,
          url: manifest.filePage,
        },
        ...(manifest.artist && !/^unknown/i.test(manifest.artist) && !authorNames.some((n) => manifest.artist!.startsWith(n)) ? { credit: manifest.artist } : {}),
        ...(!candidate.isFirstEdition ? { note: candidate.notes ?? "The first edition's cover could not be found; this is an early later edition." } : {}),
      };
    }

    // --- Confidence ----------------------------------------------------------------------------
    const verified = new Set<z.infer<typeof VerifiableField>>([...entry.confidence.verified, ...research.identity.checked]);
    if (cover?.firstEdition) verified.add("cover");

    const work = {
      id,
      titles: entry.titles,
      authors: entry.authors,
      ...(entry.editors ? { editors: entry.editors } : {}),
      year: entry.year,
      ...(entry.circa ? { circa: true } : {}),
      ...(entry.bookYear ? { bookYear: entry.bookYear } : {}),
      ...(entry.firstPartYear ? { firstPartYear: entry.firstPartYear } : {}),
      ...(entry.writtenYear ? { writtenYear: entry.writtenYear } : {}),
      format: entry.format,
      language: entry.language,
      country: entry.country,
      traditions: entry.traditions,
      ...(movements[id]?.length ? { movements: movements[id] } : {}),
      ...(subgenres[id]?.length ? { subgenres: subgenres[id] } : {}),
      ...(entry.series ? { series: entry.series } : {}),
      ...(reprints[id] ? { reprints: reprints[id] } : {}),
      venue: research.venue,
      ...(entry.gate1 === "boundary" && entry.boundaryKind && texts.boundaryNote
        ? { boundary: { kind: entry.boundaryKind, note: en(texts.boundaryNote) } }
        : {}),
      relevance: entry.relevance,
      codebookVersion: coding.version,
      novum: c.novum.map((n) => ({ code: n.code, mode: n.mode, description: en(texts.novum[n.code] ?? "") })),
      ...(light
        ? {}
        : {
            extrapolation: en(texts.extrapolation ?? ""),
            tension: {
              poles: [en(texts.tension?.poles[0] ?? ""), en(texts.tension?.poles[1] ?? "")] as [ReturnType<typeof en>, ReturnType<typeof en>],
              description: en(texts.tension?.description ?? ""),
            },
          }),
      questions: c.questions.map((q) => ({ code: q.code, weight: q.weight, ...(light ? {} : { note: en(texts.questions?.[q.code] ?? "") }) })),
      stance: endings.has(id)
        ? { ...c.stance, horizon: endings.get(id)!.horizon as Work["stance"]["horizon"], note: en(endings.get(id)!.stanceNote ?? texts.stanceNote) }
        : {
            ...c.stance,
            // The research says when no accessible source tells the ending (phase 6).
            ...(horizonUnknown(c.stance.horizon, `${research.synopsis} ${research.notes ?? ""} ${texts.stanceNote}`) ? { horizonUnknown: true as const } : {}),
            note: en(texts.stanceNote),
          },
      ...(light || !texts.texts
        ? {}
        : {
            texts: {
              premise: en(texts.texts.premise),
              discussion: en(texts.texts.discussion),
              significance: en(texts.texts.significance),
              significanceSpoiler: texts.texts.significanceSpoiler,
            },
          }),
      ...(research.awards.length
        ? { awards: research.awards.map((a) => ({ award: a.award, ...(a.category ? { category: a.category } : {}), year: a.year, result: a.result })) }
        : {}),
      ...(cover ? { cover } : {}),
      confidence: { level: research.confidence, verified: [...verified], ...(research.notes ? { note: research.notes } : {}) },
    };

    const parsed = Work.safeParse(work);
    if (!parsed.success) {
      warn(`schema: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
      continue;
    }
    const recheck = rechecks.get(id);
    const record =
      parsed.data.codebookVersion !== codebook.version && recheck?.version === codebook.version
        ? applyRecheck(parsed.data, recheck.entry, codebook).work
        : parsed.data;
    fs.writeFileSync(path.join(root, "data", "works", `${id}.json`), `${JSON.stringify(record, null, 2)}\n`);
    written += 1;
    if (!cover) warn("no cover yet");
    leads[id] = research.relationLeads;
  }
}

fs.writeFileSync(authorsFile, `${JSON.stringify([...authors.values()].sort((x, y) => x.id.localeCompare(y.id)), null, 2)}\n`);
fs.writeFileSync(leadsFile, `${JSON.stringify(Object.fromEntries(Object.entries(leads).sort()), null, 2)}\n`);
for (const line of report) console.log(`assemble-works: ${line}`);
const leadCount = Object.values(leads).reduce((n, l) => n + l.length, 0);
console.log(`assemble-works: ${written} records written; ${leadCount} relation leads in review/records/relation-leads.json`);
