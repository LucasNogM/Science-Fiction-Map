// Checks data/ against the schemas and against the cross-entity rules of docs/protocol.md.

import type { z } from "zod";

import {
  Author,
  Codebook,
  ControlEntry,
  CorpusEntry,
  Era,
  Event,
  Lineage,
  Relation,
  Series,
  Subgenre,
  Tradition,
  Work,
  isLightRecord,
} from "../../src/data/schema.ts";
import { computedLevel, level, passesAsSeriesVolume, passesInclusion, seriesLeads, type Scores } from "../../src/data/rules.ts";
import { COLLECTION_FILES, CODEBOOK_FILE, type Dataset, type Issue } from "./dataset.ts";
import { LANGUAGE_NAME, localizedTexts, textHash, TRANSLATIONS, type Translation } from "./translation.ts";

export type ValidateOptions = {
  /**
   * Phase 9 onward: every English text must have a current translation in these languages (`true`:
   * in all of them).
   */
  strictTranslations?: boolean | Translation[];
};

export type Report = {
  issues: Issue[];
  counts: Record<string, number>;
  /** The texts without a translation yet, by language. */
  missingTranslations: Record<Translation, number>;
};

/**
 * Whether codes assigned with `coded` are still valid under the current codebook: the same major
 * version, and not a version the codebook has not reached. Before the 1.0 freeze every draft
 * change counts as major, so 0.x codings must match exactly.
 */
export function codingStatus(coded: string, current: string): "current" | "outdated" | "ahead" {
  const [codedMajor = 0, codedMinor = 0] = coded.split(".").map(Number);
  const [currentMajor = 0, currentMinor = 0] = current.split(".").map(Number);
  if (codedMajor > currentMajor || (codedMajor === currentMajor && codedMinor > currentMinor)) return "ahead";
  if (codedMajor !== currentMajor) return "outdated";
  return currentMajor === 0 && codedMinor !== currentMinor ? "outdated" : "current";
}

function formatPath(path: PropertyKey[]): string {
  return path.map((part) => (typeof part === "number" ? `[${part}]` : `.${String(part)}`)).join("").replace(/^\./, "");
}

export function validateDataset(dataset: Dataset, options: ValidateOptions = {}): Report {
  const issues: Issue[] = [];
  const error = (file: string, message: string, path?: string) =>
    issues.push({ level: "error", file, message, ...(path ? { path } : {}) });
  const warning = (file: string, message: string, path?: string) =>
    issues.push({ level: "warning", file, message, ...(path ? { path } : {}) });

  function parseAll<T>(schema: z.ZodType<T>, items: unknown[], file: string): { value: T; path: string }[] {
    const parsed: { value: T; path: string }[] = [];
    items.forEach((item, index) => {
      const result = schema.safeParse(item);
      if (result.success) {
        parsed.push({ value: result.data, path: `[${index}]` });
      } else {
        for (const issue of result.error.issues) {
          error(file, issue.message, `[${index}]${issue.path.length ? "." : ""}${formatPath(issue.path)}`);
        }
      }
    });
    return parsed;
  }

  function uniqueIds(items: { value: { id: string }; path: string }[], file: string) {
    const seen = new Set<string>();
    for (const { value, path } of items) {
      if (seen.has(value.id)) error(file, `duplicate id "${value.id}"`, path);
      seen.add(value.id);
    }
  }

  // --- Parse ------------------------------------------------------------------------------------

  let codebook: Codebook | undefined;
  if (dataset.codebook !== undefined) {
    const result = Codebook.safeParse(dataset.codebook);
    if (result.success) codebook = result.data;
    else for (const issue of result.error.issues) error(CODEBOOK_FILE, issue.message, formatPath(issue.path));
  }

  const traditions = parseAll(Tradition, dataset.traditions, COLLECTION_FILES.traditions);
  const eras = parseAll(Era, dataset.eras, COLLECTION_FILES.eras);
  const subgenres = parseAll(Subgenre, dataset.subgenres, COLLECTION_FILES.subgenres);
  const events = parseAll(Event, dataset.events, COLLECTION_FILES.events);
  const authors = parseAll(Author, dataset.authors, COLLECTION_FILES.authors);
  const series = parseAll(Series, dataset.series, COLLECTION_FILES.series);
  const relations = parseAll(Relation, dataset.relations, COLLECTION_FILES.relations);
  const lineages = parseAll(Lineage, dataset.lineages, COLLECTION_FILES.lineages);
  const control = parseAll(ControlEntry, dataset.controlSample, COLLECTION_FILES.controlSample);
  const corpus = parseAll(CorpusEntry, dataset.corpus, COLLECTION_FILES.corpus);

  const works: { value: Work; file: string }[] = [];
  for (const { file, data } of dataset.works) {
    const result = Work.safeParse(data);
    if (!result.success) {
      for (const issue of result.error.issues) error(file, issue.message, formatPath(issue.path));
      continue;
    }
    works.push({ value: result.data, file });
    if (file !== `works/${result.data.id}.json`) error(file, `file name must be ${result.data.id}.json`);
  }

  // --- Ids ----------------------------------------------------------------------------------------

  uniqueIds(traditions, COLLECTION_FILES.traditions);
  uniqueIds(eras, COLLECTION_FILES.eras);
  uniqueIds(subgenres, COLLECTION_FILES.subgenres);
  uniqueIds(events, COLLECTION_FILES.events);
  uniqueIds(authors, COLLECTION_FILES.authors);
  uniqueIds(series, COLLECTION_FILES.series);
  uniqueIds(lineages, COLLECTION_FILES.lineages);
  uniqueIds(corpus, COLLECTION_FILES.corpus);
  uniqueIds(works.map(({ value, file }) => ({ value, path: file })), "works/");

  const codes = new Map(codebook?.codes.map((code) => [code.id, code]) ?? []);
  const traditionIds = new Set(traditions.map(({ value }) => value.id));
  const eraIds = new Set(eras.map(({ value }) => value.id));
  const subgenreById = new Map(subgenres.map(({ value }) => [value.id, value]));
  for (const { value: s, path } of subgenres) {
    if (s.fromCode && codebook && codes.get(s.fromCode)?.family !== "novum") error(COLLECTION_FILES.subgenres, `"${s.fromCode}" is not a novum code`, path);
  }
  const authorById = new Map(authors.map(({ value }) => [value.id, value]));
  const seriesById = new Map(series.map(({ value }) => [value.id, value]));
  const workById = new Map(works.map(({ value }) => [value.id, value]));
  const coverFiles = new Set(dataset.covers);

  // Gate 2 as the corpus applies it: on the work's own scores, or as a later volume of a series led
  // by a core work (protocol, section 5).
  const leads = seriesLeads(
    corpus.map(({ value }) => value).filter((e) => e.relevance !== undefined && passesInclusion(e.relevance, e.traditions[0]!)),
  );
  const passesGate2 = (relevance: Scores, tradition: string, series?: { id: string; position: number }) =>
    passesInclusion(relevance, tradition) || (series !== undefined && passesAsSeriesVolume(relevance, series.position, leads.get(series.id)));

  function checkCodingVersion(file: string, path: string, version: string) {
    if (!codebook) return;
    const status = codingStatus(version, codebook.version);
    if (status === "outdated") {
      error(file, `coded with codebook ${version}; recode for codebook ${codebook.version}`, path);
    } else if (status === "ahead") {
      error(file, `coded with codebook ${version}, but the codebook is at ${codebook.version}`, path);
    }
  }

  function checkCode(file: string, path: string, id: string, family: "novum" | "question") {
    const code = codes.get(id);
    if (!code) error(file, `unknown ${family} code "${id}"`, path);
    else if (code.family !== family) error(file, `"${id}" is a ${code.family} code, not a ${family} code`, path);
  }

  // --- Codebook -----------------------------------------------------------------------------------

  if (codebook) {
    const groups = new Map(codebook.groups.map((group) => [group.id, group]));
    if (groups.size !== codebook.groups.length) error(CODEBOOK_FILE, "duplicate group id");
    if (codes.size !== codebook.codes.length) error(CODEBOOK_FILE, "duplicate code id");
    codebook.codes.forEach((code, index) => {
      const group = groups.get(code.group);
      if (!group) error(CODEBOOK_FILE, `unknown group "${code.group}"`, `codes[${index}]`);
      else if (group.family !== code.family) {
        error(CODEBOOK_FILE, `group "${group.id}" belongs to the ${group.family} family`, `codes[${index}]`);
      }
    });
  }

  // --- Works --------------------------------------------------------------------------------------

  for (const { value: work, file } of works) {
    for (const id of [...work.authors, ...(work.editors ?? [])]) {
      const author = authorById.get(id);
      if (!author) error(file, `unknown author "${id}"`);
      else if (author.born !== undefined && work.year < author.born + 10) {
        warning(file, `published in ${work.year}, but ${author.name} was born in ${author.born}`);
      }
    }
    if (work.format === "anthology" && !work.editors?.length) error(file, "an anthology needs editors");

    work.traditions.forEach((id, index) => {
      if (!traditionIds.has(id)) error(file, `unknown tradition "${id}"`, `traditions[${index}]`);
    });
    work.movements?.forEach((id, index) => {
      if (!eraIds.has(id)) error(file, `unknown era or movement "${id}"`, `movements[${index}]`);
    });
    work.subgenres?.forEach(({ id }, index) => {
      const subgenre = subgenreById.get(id);
      if (!subgenre) error(file, `unknown subgenre "${id}"`, `subgenres[${index}]`);
      else if (subgenre.fromCode) error(file, `"${id}" comes from the novum code ${subgenre.fromCode}; it is not assigned by hand`, `subgenres[${index}]`);
      if (work.subgenres!.findIndex((s) => s.id === id) !== index) error(file, `subgenre "${id}" listed twice`, `subgenres[${index}]`);
    });
    if (work.reprints) {
      if (!["collection", "anthology", "fix-up"].includes(work.format)) error(file, "only a collection, anthology or fix-up reprints other works", "reprints");
      if (work.reprints.contents !== undefined && work.reprints.contents < work.reprints.works.length) {
        error(file, "holds fewer pieces than the works it reprints", "reprints.contents");
      }
      work.reprints.works.forEach((id, index) => {
        const piece = workById.get(id);
        if (!piece) error(file, `unknown work "${id}"`, `reprints.works[${index}]`);
        else if (id === work.id) error(file, "a book cannot reprint itself", `reprints.works[${index}]`);
        else if (piece.year > work.year) error(file, `"${id}" (${piece.year}) is later than the book`, `reprints.works[${index}]`);
      });
    }

    if (work.series) {
      const owner = seriesById.get(work.series.id);
      if (!owner) error(file, `unknown series "${work.series.id}"`, "series");
      else if (!owner.volumes.some((v) => v.work === work.id && v.position === work.series?.position)) {
        error(file, `series "${owner.id}" does not list this work at position ${work.series.position}`, "series");
      }
    }

    if (work.bookYear !== undefined && work.bookYear < work.year) error(file, "bookYear is before year", "bookYear");
    if (work.firstPartYear !== undefined && work.firstPartYear > work.year) {
      error(file, "firstPartYear is after year", "firstPartYear");
    }
    if (work.writtenYear !== undefined && work.writtenYear > work.year) {
      error(file, "writtenYear is after year", "writtenYear");
    }

    checkCodingVersion(file, "codebookVersion", work.codebookVersion);
    const novumIds = work.novum.map((n) => n.code);
    work.novum.forEach((n, index) => checkCode(file, `novum[${index}].code`, n.code, "novum"));
    if (new Set(novumIds).size !== novumIds.length) error(file, "repeated novum code", "novum");

    const questionIds = work.questions.map((q) => q.code);
    work.questions.forEach((q, index) => checkCode(file, `questions[${index}].code`, q.code, "question"));
    if (new Set(questionIds).size !== questionIds.length) error(file, "repeated question code", "questions");
    const central = work.questions.filter((q) => q.weight === 3).length;
    if (central === 0) error(file, "at least one question must have weight 3 (central)", "questions");
    if (central > 2) error(file, "at most two questions can have weight 3 (central)", "questions");

    if (!passesGate2(work.relevance, work.traditions[0]!, work.series)) {
      error(file, "fails Gate 2: needs two scores of 2 or more, or a 3 (or, outside the anglophone tradition, a tradition standing of 2; or, after the core lead of its series, a reach of 2)", "relevance");
    }
    const override = work.relevance.levelOverride;
    if (override && override.level !== computedLevel(work.relevance)) {
      warning(file, `level overridden: ${computedLevel(work.relevance)} -> ${override.level}`, "relevance");
    }
    if (work.confidence.level === "low") warning(file, "low confidence: verify before the corpus freeze");
    if (isLightRecord(work) && level(work.relevance) !== "context") {
      error(file, `a light record is only for context-level works; this one is ${level(work.relevance)}`, "texts");
    }

    if (work.cover) {
      const image = `covers/${work.id}.webp`;
      if (!coverFiles.has(image)) error(file, `cover declared but ${image} is missing`, "cover");
      const expected = work.cover.kind === "magazine-cover" ? work.year : (work.bookYear ?? work.year);
      if (work.cover.firstEdition && work.cover.edition.year !== expected) {
        warning(file, `first-edition cover dated ${work.cover.edition.year}, but the first edition is ${expected}`, "cover");
      }
    }
  }

  const coveredWorks = new Set(works.filter(({ value }) => value.cover).map(({ value }) => `covers/${value.id}.webp`));
  for (const image of coverFiles) {
    if (!coveredWorks.has(image)) warning(image, "image without a work that declares it as its cover");
  }

  // --- Series -------------------------------------------------------------------------------------

  for (const { value: s, path } of series) {
    s.authors.forEach((id) => {
      if (!authorById.has(id)) error(COLLECTION_FILES.series, `unknown author "${id}"`, path);
    });
    const positions = s.volumes.map((v) => v.position);
    if (new Set(positions).size !== positions.length) error(COLLECTION_FILES.series, "repeated volume position", path);
    for (const volume of s.volumes) {
      if (volume.work === undefined) continue;
      const work = workById.get(volume.work);
      if (!work) error(COLLECTION_FILES.series, `unknown work "${volume.work}"`, path);
      else if (work.series?.id !== s.id) {
        error(COLLECTION_FILES.series, `work "${work.id}" does not point back to series "${s.id}"`, path);
      }
    }
  }

  // --- Relations ----------------------------------------------------------------------------------

  const relationKeys = new Set<string>();
  for (const { value: r, path } of relations) {
    const file = COLLECTION_FILES.relations;
    const key = `${r.source} ${r.type} ${r.target}`;
    if (relationKeys.has(key)) error(file, `duplicate relation ${key}`, path);
    relationKeys.add(key);
    if (r.source === r.target) error(file, "a work cannot relate to itself", path);

    const source = workById.get(r.source);
    const target = workById.get(r.target);
    if (!source) error(file, `unknown work "${r.source}"`, `${path}.source`);
    if (!target) error(file, `unknown work "${r.target}"`, `${path}.target`);
    if (source && target && target.year < source.year) {
      error(file, `"${r.target}" (${target.year}) is earlier than "${r.source}" (${source.year})`, path);
    }
    if (source?.series && source.series.id === target?.series?.id && r.type === "continuation") {
      warning(file, "continuation inside one series is already implied by the series", path);
    }

    const sourceCount = r.sources?.length ?? 0;
    if (r.evidence === "documented" && sourceCount < 1) error(file, "documented relations need a source", path);
    if (r.evidence === "contested" && sourceCount < 2) {
      error(file, "contested relations need the sources on both sides", path);
    }
  }

  // --- Lineages -----------------------------------------------------------------------------------

  for (const { value: lineage, path } of lineages) {
    const file = COLLECTION_FILES.lineages;
    const seen = new Set<string>();
    let previous = -Infinity;
    lineage.steps.forEach((step, index) => {
      const work = workById.get(step.work);
      if (!work) return error(file, `unknown work "${step.work}"`, `${path}.steps[${index}]`);
      if (seen.has(step.work)) error(file, `"${step.work}" appears twice`, `${path}.steps[${index}]`);
      seen.add(step.work);
      if (work.year < previous) error(file, "steps are out of chronological order", `${path}.steps[${index}]`);
      previous = work.year;
    });
  }

  // --- Context ------------------------------------------------------------------------------------

  for (const { value: era, path } of eras) {
    if (era.end !== undefined && era.end < era.start) error(COLLECTION_FILES.eras, "end is before start", path);
    era.traditions?.forEach((id) => {
      if (!traditionIds.has(id)) error(COLLECTION_FILES.eras, `unknown tradition "${id}"`, path);
    });
  }

  for (const { value: event, path } of events) {
    const file = COLLECTION_FILES.events;
    event.novum?.forEach((id) => checkCode(file, path, id, "novum"));
    event.anticipatedBy?.forEach((id) => {
      const work = workById.get(id);
      if (!work) error(file, `unknown work "${id}"`, path);
      else if (work.year > event.year) error(file, `"${id}" (${work.year}) cannot anticipate an event of ${event.year}`, path);
    });
  }

  for (const { value: entry, path } of control) {
    const file = COLLECTION_FILES.controlSample;
    if (entry.work && !workById.has(entry.work)) error(file, `unknown work "${entry.work}"`, path);
    if (entry.coding) checkCodingVersion(file, `${path}.coding.codebookVersion`, entry.coding.codebookVersion);
    entry.coding?.novum.forEach((id) => checkCode(file, path, id, "novum"));
    entry.coding?.questions.forEach((q) => checkCode(file, path, q.code, "question"));
    if (!entry.work && !entry.excluded && !entry.coding) warning(file, "not coded yet", path);
  }

  // --- Corpus -------------------------------------------------------------------------------------

  // From phase 3 on, the corpus lists every work considered; each record must be one of its
  // included works, with the same scores.
  const corpusById = new Map(corpus.map(({ value }) => [value.id, value]));
  for (const { value: entry, path } of corpus) {
    const file = COLLECTION_FILES.corpus;
    for (const id of [...entry.authors, ...(entry.editors ?? [])]) {
      if (!authorById.has(id)) error(file, `unknown author "${id}"`, path);
    }
    entry.traditions.forEach((id) => {
      if (!traditionIds.has(id)) error(file, `unknown tradition "${id}"`, path);
    });
    if (entry.series && !seriesById.has(entry.series.id)) error(file, `unknown series "${entry.series.id}"`, path);
    if (entry.bookYear !== undefined && entry.bookYear < entry.year) error(file, "bookYear is before year", path);
    const passes = entry.relevance !== undefined && passesGate2(entry.relevance, entry.traditions[0]!, entry.series);
    if (entry.status === "included" && !passes) error(file, `"${entry.id}" is included but fails Gate 2`, path);
    if (entry.exclusion?.gate === "gate2" && passes) error(file, `"${entry.id}" is excluded on Gate 2 but passes it`, path);
    if (entry.exclusion?.gate === "gate1" && entry.gate1 !== "out") {
      error(file, `"${entry.id}" is excluded on Gate 1 but Gate 1 is "${entry.gate1}"`, path);
    }
    if (entry.status === "included" && entry.confidence.level === "low" && !workById.has(entry.id)) {
      warning(file, `"${entry.id}": low confidence: verify before the corpus freeze`, path);
    }
  }
  if (corpus.length) {
    for (const { value: work, file } of works) {
      const entry = corpusById.get(work.id);
      if (!entry || entry.status !== "included") {
        error(file, "the work is not among the corpus's included works");
        continue;
      }
      const scores = (r: typeof work.relevance) =>
        [r.influence, r.acclaim, r.reach, r.historicalRole, r.representativeness, r.innovation, r.traditionStanding].join();
      if (!entry.relevance || scores(entry.relevance) !== scores(work.relevance)) error(file, "relevance scores differ from the corpus entry");
      if (entry.year !== work.year || entry.format !== work.format) error(file, "year or format differs from the corpus entry");
    }
  }

  // --- Translations -------------------------------------------------------------------------------

  // The corpus file is the screening's working record, which the page does not show: an included
  // work's justification is shown from its record, an excluded work's not at all.
  const missingTranslations: Record<Translation, number> = { pt: 0, es: 0 };
  const strict = new Set<Translation>(options.strictTranslations === true ? TRANSLATIONS : options.strictTranslations || []);
  const files: [string, unknown][] = [
    [CODEBOOK_FILE, dataset.codebook],
    ...(Object.entries(COLLECTION_FILES) as [keyof typeof COLLECTION_FILES, string][])
      .filter(([key]) => key !== "corpus")
      .map(([key, name]): [string, unknown] => [name, dataset[key]]),
    ...dataset.works.map(({ file, data }): [string, unknown] => [file, data]),
  ];
  for (const [file, value] of files) {
    for (const { path, text } of localizedTexts(value)) {
      for (const lang of TRANSLATIONS) {
        if (text[lang] === undefined) {
          missingTranslations[lang] += 1;
          if (strict.has(lang)) error(file, `missing ${LANGUAGE_NAME[lang]} translation`, path);
        } else if (text[`${lang}From`] !== textHash(text.en)) {
          error(file, `stale ${LANGUAGE_NAME[lang]} translation: the English changed after it was translated`, path);
        }
      }
    }
  }

  return {
    issues,
    missingTranslations,
    counts: {
      works: works.length,
      lightRecords: works.filter(({ value }) => isLightRecord(value)).length,
      codes: codes.size,
      traditions: traditions.length,
      authors: authors.length,
      series: series.length,
      relations: relations.length,
      lineages: lineages.length,
      eras: eras.length,
      subgenres: subgenres.length,
      worksWithSubgenres: works.filter(({ value }) => value.subgenres?.length).length,
      events: events.length,
      controlSample: control.length,
      corpus: corpus.filter(({ value }) => value.status === "included").length,
      covers: dataset.covers.length,
    },
  };
}
