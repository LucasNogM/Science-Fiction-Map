// Builds the control sample (docs/protocol.md, section 10) from the Hugo and Nebula best-novel
// finalist lists in review/control/lists, in two steps:
//   - match: groups the finalists into distinct works and matches each against data/corpus.json.
//     A work that is an included corpus work uses its record; one the screening left out of Gate 1
//     is excluded with the screening's reason; any other (left out on Gate 2, or never screened)
//     goes to a coding batch in review/control/batches. Writes review/control/candidates.json.
//   - assemble: writes data/control-sample.json, one entry per finalist per award year, from the
//     lists, the matches and the codings in review/control/coding.
//
// review/control/matches.json, when present, maps a work's key to a corpus id (or to null) where the
// automatic match fails, as with a pseudonym the corpus records under the real authors.
//
//   node scripts/control-sample.ts match [batch-size] [--keep-batches]
//   node scripts/control-sample.ts assemble

import fs from "node:fs";
import path from "node:path";

import { Author, CorpusEntry, type ControlEntry } from "../src/data/schema.ts";
import { horizonUnknown } from "./lib/ending.ts";

const root = path.join(import.meta.dirname, "..", "..");
const dir = path.join(root, "review", "control");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file: string, data: unknown): void => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
};

/** A list entry; `bookTitle` is set when the award records give a magazine serial's title. */
interface ListEntry {
  year: number;
  result: "winner" | "finalist";
  title: string;
  bookTitle?: string;
  author: string;
}
interface Appearance {
  award: "hugo" | "nebula";
  year: number;
  result: "winner" | "finalist";
  title: string;
  bookTitle?: string;
  author: string;
}
interface Candidate {
  key: string;
  title: string;
  bookTitle?: string;
  author: string;
  appearances: Appearance[];
  corpus: { id: string; status: string; gate1: string; exclusion: { gate: string; reason: string } | null; match: string } | null;
  needs: "record" | "excluded" | "coding";
}

/** Lower case, no accents or punctuation, "&" as "and", no leading article. */
function normalizeTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(the|a|an) /, "");
}

/** The first author's surname, normalized; suffixes such as "Jr." are dropped. */
function surname(author: string): string {
  const first = author.split(/ and |,|;/)[0]!;
  const words = normalizeTitle(first).split(" ").filter((w) => !["jr", "sr", "ii", "iii"].includes(w));
  return words.at(-1) ?? "";
}

function loadAppearances(): Appearance[] {
  const files = fs.readdirSync(path.join(dir, "lists")).filter((n) => n.endsWith(".json"));
  return files.flatMap((n) => {
    const list = read(path.join(dir, "lists", n)) as { award: "hugo" | "nebula"; entries: ListEntry[] };
    return list.entries.map((e) => ({
      award: list.award,
      year: e.year,
      result: e.result,
      title: e.title.trim(),
      ...(e.bookTitle ? { bookTitle: e.bookTitle.trim() } : {}),
      author: e.author.trim(),
    }));
  });
}

/** A work's key: its book's main title (without a subtitle) and its first author's surname. */
const keyOf = (a: { title: string; bookTitle?: string; author: string }): string =>
  `${normalizeTitle((a.bookTitle ?? a.title).split(/[:/]/)[0]!)}|${surname(a.author)}`;

function match(batchSize: number, keepBatches: boolean): void {
  const corpus = CorpusEntry.array().parse(read(path.join(root, "data", "corpus.json")));
  const overridesFile = path.join(dir, "matches.json");
  const overrides = (fs.existsSync(overridesFile) ? read(overridesFile) : {}) as Record<string, string | null>;
  const corpusById = new Map(corpus.map((e) => [e.id, e]));
  const authors = new Map(Author.array().parse(read(path.join(root, "data", "authors.json"))).map((a) => [a.id, a]));
  const byTitle = new Map<string, typeof corpus>();
  // A title also stands for its main part, without a subtitle or a second title after ":" or "/".
  const variants = (t: string): string[] => [...new Set([t, t.split(/[:/]/)[0]!].map(normalizeTitle).filter(Boolean))];
  for (const e of corpus) {
    const titles = new Set([e.titles.main, e.titles.en, e.titles.first, e.titles.mainLatin].filter((t): t is string => !!t).flatMap(variants));
    for (const t of titles) byTitle.set(t, [...(byTitle.get(t) ?? []), e]);
  }

  const works = new Map<string, Candidate>();
  for (const a of loadAppearances()) {
    const key = keyOf(a);
    const work = works.get(key) ?? {
      key,
      title: a.title,
      ...(a.bookTitle ? { bookTitle: a.bookTitle } : {}),
      author: a.author,
      appearances: [],
      corpus: null,
      needs: "coding" as const,
    };
    work.appearances.push(a);
    works.set(key, work);
  }

  // Names are compared word by word, so "Cixin Liu" matches "Liu Cixin"; initials are ignored.
  const nameWords = (name: string): string[] => normalizeTitle(name).split(" ").filter((w) => w.length > 1 && !["jr", "sr", "ii", "iii"].includes(w));
  const titleOnly: string[] = [];
  for (const work of works.values()) {
    if (work.key in overrides) {
      const e = overrides[work.key] ? corpusById.get(overrides[work.key]!) : undefined;
      if (overrides[work.key] && !e) throw new Error(`matches.json: unknown corpus id ${overrides[work.key]}`);
      if (e) {
        work.corpus = { id: e.id, status: e.status, gate1: e.gate1, exclusion: e.exclusion ?? null, match: "by hand" };
        if (e.status === "included") work.needs = "record";
        else if (e.exclusion?.gate === "gate1") work.needs = "excluded";
      }
      continue;
    }
    const words = new Set(nameWords(work.author.split(/ and |,|;/)[0]!));
    const titles = [work.title, ...(work.bookTitle ? [work.bookTitle] : [])].flatMap(variants);
    const sameTitle = [...new Set(titles.flatMap((t) => byTitle.get(t) ?? []))];
    let sameAuthor = sameTitle.filter((e) => e.authors.some((id) => nameWords(authors.get(id)?.name ?? id).some((w) => words.has(w))));
    // A best-novel finalist is the novel, not the story it was expanded from.
    if (sameAuthor.length > 1) sameAuthor = sameAuthor.filter((e) => e.format === "novel" || e.format === "fix-up");
    if (sameAuthor.length !== 1) {
      if (sameAuthor.length > 1) console.log(`control-sample: several corpus works match ${work.title} (${work.author}): ${sameAuthor.map((e) => e.id).join(", ")}`);
      else if (sameTitle.length > 0) titleOnly.push(`${work.key} -> ${sameTitle.map((e) => `${e.id} (${e.status})`).join(", ")}`);
      continue;
    }
    const e = sameAuthor[0]!;
    work.corpus = { id: e.id, status: e.status, gate1: e.gate1, exclusion: e.exclusion ?? null, match: "title and author" };
    if (e.status === "included") work.needs = "record";
    else if (e.exclusion?.gate === "gate1") work.needs = "excluded";
  }

  const all = [...works.values()].sort((a, b) => Math.min(...a.appearances.map((x) => x.year)) - Math.min(...b.appearances.map((x) => x.year)) || a.key.localeCompare(b.key));
  write(path.join(dir, "candidates.json"), all);

  const toCode = all.filter((w) => w.needs === "coding");
  const batches = keepBatches ? 0 : Math.ceil(toCode.length / batchSize);
  if (!keepBatches) fs.rmSync(path.join(dir, "batches"), { recursive: true, force: true });
  for (let b = 0; b < batches; b++) {
    const slice = toCode.filter((_, i) => i % batches === b);
    const name = `ctl-${String(b + 1).padStart(2, "0")}`;
    write(path.join(dir, "batches", `${name}.json`), {
      batch: name,
      works: slice.map((w) => ({
        key: w.key,
        title: w.title,
        ...(w.bookTitle ? { bookTitle: w.bookTitle } : {}),
        author: w.author,
        appearances: w.appearances.map(({ award, year, result }) => ({ award, year, result })),
        ...(w.corpus ? { corpus: { id: w.corpus.id, gate1: w.corpus.gate1, exclusion: w.corpus.exclusion?.reason ?? null } } : {}),
      })),
    });
  }
  const count = (needs: Candidate["needs"]): number => all.filter((w) => w.needs === needs).length;
  console.log(
    `control-sample: ${loadAppearances().length} finalist entries, ${all.length} distinct works: ` +
      `${count("record")} in the corpus, ${count("excluded")} out of Gate 1 in the screening, ${toCode.length} to code` +
      (keepBatches ? " (batches kept)" : ` in ${batches} batches`),
  );
  for (const line of titleOnly) console.log(`control-sample: same title, other author (check by hand): ${line}`);
}

function assemble(): void {
  const candidates = new Map((read(path.join(dir, "candidates.json")) as Candidate[]).map((c) => [c.key, c]));
  // Endings found by the targeted search after the light coding (phase 6): the horizon they call for.
  const endingsDir = path.join(dir, "endings");
  const endings = new Map(
    (fs.existsSync(endingsDir) ? fs.readdirSync(endingsDir).filter((f) => f.endsWith(".json")) : [])
      .map((n) => read(path.join(endingsDir, n)) as { key: string; found: boolean; horizon: number | null })
      .filter((e) => e.found && e.horizon !== null)
      .map((e) => [e.key, e.horizon!]),
  );
  const codings = new Map<string, { codebookVersion: string; work: Record<string, unknown> }>();
  const codingDir = path.join(dir, "coding");
  for (const n of fs.existsSync(codingDir) ? fs.readdirSync(codingDir).filter((f) => f.endsWith(".json")) : []) {
    const file = read(path.join(codingDir, n)) as { codebookVersion: string; works: Record<string, unknown>[] };
    for (const work of file.works) codings.set(work.key as string, { codebookVersion: file.codebookVersion, work });
  }

  const entries: ControlEntry[] = [];
  let uncoded = 0;
  for (const a of loadAppearances()) {
    const c = candidates.get(keyOf(a));
    const entry: ControlEntry = { award: a.award, year: a.year, result: a.result, title: a.title, author: a.author };
    if (c?.needs === "record") entry.work = c.corpus!.id;
    else if (c?.needs === "excluded") entry.excluded = { reason: c.corpus!.exclusion!.reason };
    else {
      const coded = codings.get(keyOf(a));
      const w = coded?.work as
        | {
            gate1: string;
            exclusion: string | null;
            novum: { code: string }[] | null;
            questions: { code: string; weight: number }[] | null;
            stance: { society: number; novum: number; horizon: number } | null;
            notes?: string | null;
          }
        | undefined;
      if (!w) uncoded++;
      else if (w.gate1 === "out") entry.excluded = { reason: w.exclusion ?? "not science fiction" };
      else if (w.novum && w.questions && w.stance) {
        entry.coding = {
          codebookVersion: coded!.codebookVersion as NonNullable<ControlEntry["coding"]>["codebookVersion"],
          novum: w.novum.map((n) => n.code),
          questions: w.questions.map(({ code, weight }) => ({ code, weight })),
          stance: {
            society: w.stance.society,
            novum: w.stance.novum,
            horizon: endings.get(keyOf(a)) ?? w.stance.horizon,
          } as NonNullable<ControlEntry["coding"]>["stance"],
          ...(!endings.has(keyOf(a)) && horizonUnknown(w.stance.horizon, w.notes) ? { horizonUnknown: true as const } : {}),
        };
      }
    }
    entries.push(entry);
  }
  const awardOrder = { hugo: 0, nebula: 1 };
  entries.sort((x, y) => awardOrder[x.award] - awardOrder[y.award] || x.year - y.year || (x.result === "winner" ? -1 : 0) - (y.result === "winner" ? -1 : 0) || x.title.localeCompare(y.title));
  write(path.join(root, "data", "control-sample.json"), entries);
  const with_ = (f: (e: ControlEntry) => boolean): number => entries.filter(f).length;
  console.log(
    `control-sample: ${entries.length} entries: ${with_((e) => !!e.work)} with a corpus record, ${with_((e) => !!e.excluded)} excluded, ` +
      `${with_((e) => !!e.coding)} coded, ${uncoded} not coded yet`,
  );
}

const [step, ...rest] = process.argv.slice(2);
const size = rest.find((a) => /^\d+$/.test(a));
if (step === "match") match(Number(size ?? 15), rest.includes("--keep-batches"));
else if (step === "assemble") assemble();
else {
  console.error("usage: node scripts/control-sample.ts match [batch-size] | assemble");
  process.exit(1);
}
