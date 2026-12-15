// Schemas for every entity in data/. docs/protocol.md explains what each field means and how it
// is filled in; this file is the machine-checkable version of that protocol.

import { z } from "zod";

export const Id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "ids are kebab-case");
export const Year = z.int().min(100).max(2100);
export const Score = z.int().min(0).max(3);
export const StanceValue = z.int().min(-2).max(2);

/**
 * Text in the page's languages. English is the source; `pt` and `es` are translations of it, and
 * `ptFrom` and `esFrom` the hash of the English text each was translated from, so edits to the
 * English flag the translation as stale.
 */
const SourceHash = z
  .string()
  .regex(/^[0-9a-f]{8}$/)
  .optional();
export const LocalizedText = z
  .strictObject({
    en: z.string().min(1),
    es: z.string().min(1).optional(),
    esFrom: SourceHash,
    pt: z.string().min(1).optional(),
    ptFrom: SourceHash,
  })
  .refine((text) => (text.pt === undefined) === (text.ptFrom === undefined), {
    message: "pt and ptFrom must be set together",
  })
  .refine((text) => (text.es === undefined) === (text.esFrom === undefined), {
    message: "es and esFrom must be set together",
  });

export const Source = z.strictObject({
  label: z.string().min(1),
  url: z.url().optional(),
  note: z.string().min(1).optional(),
});

// --- Codebook -----------------------------------------------------------------------------------

export const CodeFamily = z.enum(["novum", "question"]);

export const CodeGroup = z.strictObject({
  id: Id,
  family: CodeFamily,
  label: LocalizedText,
});

export const Code = z.strictObject({
  id: Id,
  family: CodeFamily,
  group: Id,
  label: LocalizedText,
  definition: LocalizedText,
  includes: LocalizedText.optional(),
  excludes: LocalizedText.optional(),
  /** "Title (Author, Year)" until the works exist; work ids after the pilot. */
  examples: z.array(z.string().min(1)).min(1),
});

/**
 * Codebook versions are MAJOR.MINOR. A minor version only clarifies wording or examples; a major
 * version changes what the codes cover, and every work coded with an older major must be recoded.
 */
export const CodebookVersion = z.string().regex(/^\d+\.\d+$/, "codebook versions are MAJOR.MINOR");

export const Codebook = z.strictObject({
  version: CodebookVersion,
  groups: z.array(CodeGroup).min(1),
  codes: z.array(Code).min(1),
});

// --- Context ------------------------------------------------------------------------------------

export const Tradition = z.strictObject({
  id: Id,
  name: LocalizedText,
  scope: LocalizedText,
  /** ISO 639 language codes. */
  languages: z.array(z.string().regex(/^[a-z]{2,3}$/)),
  /** Authors or works to start the corpus sweep from; to be verified. */
  anchors: z.array(z.string().min(1)),
});

export const Era = z.strictObject({
  id: Id,
  kind: z.enum(["era", "movement"]),
  name: LocalizedText,
  start: Year,
  /** Omitted while ongoing. */
  end: Year.optional(),
  description: LocalizedText,
  traditions: z.array(Id).optional(),
});

/**
 * A subgenre: a recognised set of conventions of setting, tone and plot (space opera, dystopia),
 * as against the speculative elements the codebook records. A work has none to three.
 */
export const Subgenre = z.strictObject({
  id: Id,
  name: LocalizedText,
  /** What it covers, what it includes, and where it ends against its neighbours. */
  definition: LocalizedText,
  /** Set when the subgenre is the novum code of that id: every work with the code has it, and none is assigned by hand. */
  fromCode: Id.optional(),
  sources: z.array(Source).min(1),
});

/**
 * A work's subgenre: `named` when a source calls the work so (the source says where), `inferred`
 * when no source does but the definition plainly applies (the reason says why).
 */
export const WorkSubgenre = z
  .strictObject({
    id: Id,
    evidence: z.enum(["named", "inferred"]),
    source: Source.optional(),
    reason: z.string().min(1).optional(),
  })
  .refine((s) => s.evidence !== "named" || s.source !== undefined, { message: "a named subgenre needs its source" })
  .refine((s) => s.evidence !== "inferred" || s.reason !== undefined, { message: "an inferred subgenre needs its reason" });

export const Event = z.strictObject({
  id: Id,
  year: Year,
  category: z.enum(["science", "technology", "politics", "war", "society", "environment", "culture"]),
  label: LocalizedText,
  description: LocalizedText.optional(),
  /** Novum codes this event realised or provoked, for anticipation versus reaction. */
  novum: z.array(Id).optional(),
  /** Works that imagined it before it happened. */
  anticipatedBy: z.array(Id).optional(),
  sources: z.array(Source).min(1),
});

// --- People and series --------------------------------------------------------------------------

export const Author = z.strictObject({
  id: Id,
  name: z.string().min(1),
  /** Name in the original script, when it is not Latin. */
  nameOriginal: z.string().min(1).optional(),
  /**
   * The name a language has of its own for the person, where it has one (Luciano de Samósata for
   * Lucian of Samosata), which the page in that language shows and its texts use.
   */
  nameIn: z.strictObject({ es: z.string().min(1).optional(), pt: z.string().min(1).optional() }).optional(),
  born: Year.optional(),
  died: Year.optional(),
  /** ISO 3166 alpha-2. */
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .optional(),
  /** Publicly stated gender, used only in aggregate comparisons. */
  gender: z.enum(["woman", "man", "nonbinary", "unknown"]),
  note: LocalizedText.optional(),
  sources: z.array(Source).optional(),
});

export const SeriesVolume = z
  .strictObject({
    position: z.number().positive(),
    /** Set when the volume has its own record in data/works. */
    work: Id.optional(),
    /** Set for volumes listed in the series but without a record. */
    title: z.string().min(1).optional(),
    year: Year.optional(),
  })
  .refine((v) => (v.work === undefined) !== (v.title === undefined), {
    message: "a volume has either a work record or a listed title, not both",
  });

export const Series = z.strictObject({
  id: Id,
  title: z.strictObject({ main: z.string().min(1), en: z.string().min(1).optional(), pt: z.string().min(1).optional(), es: z.string().min(1).optional() }),
  authors: z.array(Id).min(1),
  volumes: z.array(SeriesVolume).min(1),
});

// --- Works --------------------------------------------------------------------------------------

export const Format = z.enum([
  "novel",
  "novella",
  "short-story",
  "collection",
  "anthology",
  "fix-up",
  "play",
  "poem",
]);

export const Boundary = z.enum([
  "science-fantasy",
  "weird",
  "horror",
  "fabulation",
  "satire",
  "magic-realism",
  "mystery",
  "supernatural-frame",
  "frame-narrative",
  "other",
]);

export const NovumMode = z.enum(["originates", "develops", "conventional", "subverts", "satirizes"]);

export const Level = z.enum(["core", "relevant", "context"]);

export const VerifiableField = z.enum([
  "year",
  "authors",
  "titles.main",
  "titles.en",
  "titles.pt",
  "titles.es",
  "format",
  "awards",
  "cover",
]);

/**
 * The image shown for a work: the cover of its first edition, stored as data/covers/<id>.webp.
 * Books from before illustrated covers use the title page or frontispiece; short stories use the
 * magazine or book they first appeared in.
 */
/** A field of a cover's caption: names as they are, or, where it says more, a text to translate. */
const CaptionText = z.union([z.string().min(1), LocalizedText]);

export const Cover = z
  .strictObject({
    kind: z.enum(["cover", "title-page", "frontispiece", "magazine-cover"]),
    edition: z.strictObject({
      publisher: CaptionText,
      place: CaptionText.optional(),
      year: Year,
    }),
    /** False when the first edition could not be found and an early later edition is used. */
    firstEdition: z.boolean(),
    license: z.enum(["public-domain", "cc0", "cc-by", "cc-by-sa", "citation"]),
    source: Source,
    /** Artist, designer or photographer, when known. Required by the attribution licenses. */
    credit: CaptionText.optional(),
    note: z.string().min(1).optional(),
  })
  .refine((c) => !(c.license === "cc-by" || c.license === "cc-by-sa") || c.credit !== undefined, {
    message: "cc-by and cc-by-sa images need a credit",
  })
  .refine((c) => c.firstEdition || c.note !== undefined, {
    message: "a cover that is not from the first edition needs a note saying why",
  });

export const Relevance = z.strictObject({
  influence: Score,
  acclaim: Score,
  reach: Score,
  historicalRole: Score,
  representativeness: Score,
  innovation: Score,
  /** Standing within the work's own primary tradition. */
  traditionStanding: Score,
  levelOverride: z.strictObject({ level: Level, reason: LocalizedText }).optional(),
  justification: LocalizedText,
  sources: z.array(Source).min(1),
});

export const Titles = z.strictObject({
  /** The title the work is usually known by, in its original language and script. */
  main: z.string().min(1),
  /** The title the work first appeared under, when it is now known by another. */
  first: z.string().min(1).optional(),
  /** Transliteration, when the original script is not Latin. */
  mainLatin: z.string().min(1).optional(),
  /** The usual short form of a long original title, shown where the original stands for the work. */
  short: z.string().min(1).optional(),
  /** Usual English title; omitted when it is the same as `main`. */
  en: z.string().min(1).optional(),
  /** Title of the Brazilian edition; omitted when there is none. */
  pt: z.string().min(1).optional(),
  /** Title of the edition in Spanish, from Spain or Latin America; omitted when there is none. */
  es: z.string().min(1).optional(),
});

export const Confidence = z.strictObject({
  level: z.enum(["high", "medium", "low"]),
  verified: z.array(VerifiableField),
  note: z.string().min(1).optional(),
});

export const Work = z
  .strictObject({
    id: Id,
    titles: Titles,
    authors: z.array(Id),
    editors: z.array(Id).optional(),
    /** First publication in any form; serials count from their first installment. */
    year: Year,
    circa: z.boolean().optional(),
    /** First book edition, when later than `year`. */
    bookYear: Year.optional(),
    /** For fix-ups and works assembled from parts: year of the earliest part. */
    firstPartYear: Year.optional(),
    /** When written long before publication. */
    writtenYear: Year.optional(),
    format: Format,
    /** ISO 639 code of the original language. */
    language: z.string().regex(/^[a-z]{2,3}$/),
    /** ISO 3166 alpha-2 code of the country of first publication. */
    country: z.string().regex(/^[A-Z]{2}$/),
    /** The first entry is the primary tradition. */
    traditions: z.array(Id).min(1),
    movements: z.array(Id).optional(),
    /** Assigned by hand; those derived from a novum code are added by the export. */
    subgenres: z.array(WorkSubgenre).min(1).max(3).optional(),
    series: z.strictObject({ id: Id, position: z.number().positive() }).optional(),
    /**
     * For a collection, anthology or fix-up: the works of the corpus it reprints, and the number of
     * pieces it holds when known, so that the metrics count each text once.
     */
    reprints: z.strictObject({ works: z.array(Id).min(1), contents: z.int().positive().optional() }).optional(),
    venue: z.enum(["book", "magazine", "newspaper", "stage", "web", "other"]),
    boundary: z.strictObject({ kind: Boundary, note: LocalizedText }).optional(),
    relevance: Relevance,
    /** Version of the codebook the novum and question codes were assigned with. */
    codebookVersion: CodebookVersion,
    novum: z
      .array(z.strictObject({ code: Id, mode: NovumMode, description: LocalizedText }))
      .min(1)
      .max(3),
    /** Absent in a light record, like the tension, the question notes and the texts. */
    extrapolation: LocalizedText.optional(),
    tension: z
      .strictObject({
        poles: z.tuple([LocalizedText, LocalizedText]),
        description: LocalizedText,
      })
      .optional(),
    questions: z
      .array(z.strictObject({ code: Id, weight: z.int().min(1).max(3), note: LocalizedText.optional() }))
      .min(1)
      .max(6),
    stance: z.strictObject({
      /** Society depicted: -2 dystopia ... +2 utopia. */
      society: StanceValue,
      /** Attitude to the novum: -2 alarm ... +2 enthusiasm. */
      novum: StanceValue,
      /** Horizon: -2 fatalism ... +2 hope. */
      horizon: StanceValue,
      ambivalent: z.boolean(),
      /** No accessible source tells the ending: the horizon of 0 is missing data in the metrics. */
      horizonUnknown: z.literal(true).optional(),
      note: LocalizedText,
    }),
    texts: z
      .strictObject({
        premise: LocalizedText,
        discussion: LocalizedText,
        significance: LocalizedText,
        significanceSpoiler: z.boolean(),
      })
      .optional(),
    awards: z
      .array(
        z.strictObject({
          award: z.string().min(1),
          category: z.string().min(1).optional(),
          year: Year,
          result: z.enum(["winner", "finalist"]),
        }),
      )
      .optional(),
    cover: Cover.optional(),
    confidence: Confidence,
  })
  .refine((w) => w.authors.length + (w.editors?.length ?? 0) > 0, {
    message: "a work needs at least one author or editor",
  })
  .refine(
    (w) => {
      const parts = [w.extrapolation, w.tension, w.texts, ...w.questions.map((q) => q.note)];
      return parts.every((p) => p !== undefined) || parts.every((p) => p === undefined);
    },
    {
      message:
        "a record is either full (extrapolation, tension, a note for every question and the texts) or light (none of them)",
    },
  );

/**
 * A light record keeps the codes and the stance, with the novum descriptions and the stance note,
 * but has no extrapolation, tension, question notes or texts. Only context-level works get one.
 */
export function isLightRecord(work: Pick<Work, "texts">): boolean {
  return work.texts === undefined;
}

// --- Corpus -------------------------------------------------------------------------------------

/**
 * One work considered for the corpus in the sweep (phase 3), included or not. Every included work
 * has, or will get in phase 4, a record in data/works; excluded ones stay listed with the reason,
 * so the screening can be audited.
 */
export const CorpusEntry = z
  .strictObject({
    id: Id,
    status: z.enum(["included", "excluded"]),
    /** Why the work is out: it is not science fiction (Gate 1) or not relevant enough (Gate 2). */
    exclusion: z.strictObject({ gate: z.enum(["gate1", "gate2"]), reason: z.string().min(1) }).optional(),
    gate1: z.enum(["in", "boundary", "out"]),
    boundaryKind: Boundary.optional(),
    titles: Titles,
    authors: z.array(Id),
    editors: z.array(Id).optional(),
    year: Year,
    circa: z.boolean().optional(),
    bookYear: Year.optional(),
    firstPartYear: Year.optional(),
    writtenYear: Year.optional(),
    format: Format,
    language: z.string().regex(/^[a-z]{2,3}$/),
    country: z.string().regex(/^[A-Z]{2}$/),
    traditions: z.array(Id).min(1),
    series: z.strictObject({ id: Id, position: z.number().positive() }).optional(),
    /** Absent only for works out of Gate 1, which Gate 2 does not apply to. */
    relevance: Relevance.optional(),
    /** Where the candidate came from: the seed list of candidates, the pilot, or the sweep of one area. */
    origin: z.array(z.string().regex(/^(seed|pilot|sweep:[a-z0-9-]+)$/)).min(1),
    /** What the screening corrected in the candidate as first listed. */
    corrections: z.string().min(1).optional(),
    confidence: Confidence,
  })
  .refine((e) => (e.status === "excluded") === (e.exclusion !== undefined), {
    message: "an excluded work needs an exclusion, and only an excluded work can have one",
  })
  .refine((e) => (e.gate1 === "boundary") === (e.boundaryKind !== undefined), {
    message: "boundaryKind is set exactly for boundary works",
  })
  .refine((e) => e.gate1 !== "out" || e.status === "excluded", { message: "a work out of Gate 1 cannot be included" })
  .refine((e) => e.gate1 === "out" || e.relevance !== undefined, { message: "relevance is required unless the work is out of Gate 1" })
  .refine((e) => e.authors.length + (e.editors?.length ?? 0) > 0, { message: "a work needs at least one author or editor" });

// --- Relations and lineages ---------------------------------------------------------------------

export const RelationType = z.enum([
  "influence",
  "response",
  "subversion",
  "rewriting",
  "homage",
  "continuation",
]);

export const Evidence = z.enum(["documented", "contested", "inferred"]);

export const Relation = z.strictObject({
  /** The earlier work. */
  source: Id,
  /** The later work. */
  target: Id,
  type: RelationType,
  evidence: Evidence,
  strength: z.int().min(1).max(3),
  description: LocalizedText,
  sources: z.array(Source).optional(),
});

/**
 * `spoiler` and `summarySpoiler`: the text tells how a work ends (a work's own or one it names), so
 * the page hides it while the spoilers are hidden (protocol, section 9).
 */
export const Lineage = z.strictObject({
  id: Id,
  title: LocalizedText,
  summary: LocalizedText,
  summarySpoiler: z.literal(true).optional(),
  steps: z.array(z.strictObject({ work: Id, text: LocalizedText, spoiler: z.literal(true).optional() })).min(3),
});

// --- Control sample -----------------------------------------------------------------------------

/** Hugo and Nebula best-novel finalists, coded lightly to compare contemporary acclaim with the corpus. */
export const ControlEntry = z.strictObject({
  award: z.enum(["hugo", "nebula"]),
  year: Year,
  result: z.enum(["winner", "finalist"]),
  title: z.string().min(1),
  author: z.string().min(1),
  /** Set when the work is also in the corpus; its full record is then used. */
  work: Id.optional(),
  /** Set when the finalist is not science fiction (Gate 1). */
  excluded: z.strictObject({ reason: z.string().min(1) }).optional(),
  coding: z
    .strictObject({
      codebookVersion: CodebookVersion,
      novum: z.array(Id).min(1).max(3),
      questions: z.array(z.strictObject({ code: Id, weight: z.int().min(1).max(3) })).min(1).max(6),
      stance: z.strictObject({ society: StanceValue, novum: StanceValue, horizon: StanceValue }),
      /** No accessible source tells the ending: the horizon of 0 is missing data in the metrics. */
      horizonUnknown: z.literal(true).optional(),
    })
    .optional(),
});

export type LocalizedText = z.infer<typeof LocalizedText>;
export type Source = z.infer<typeof Source>;
export type Code = z.infer<typeof Code>;
export type Codebook = z.infer<typeof Codebook>;
export type Tradition = z.infer<typeof Tradition>;
export type Era = z.infer<typeof Era>;
export type Event = z.infer<typeof Event>;
export type Subgenre = z.infer<typeof Subgenre>;
export type WorkSubgenre = z.infer<typeof WorkSubgenre>;
export type Author = z.infer<typeof Author>;
export type Series = z.infer<typeof Series>;
export type Work = z.infer<typeof Work>;
export type CorpusEntry = z.infer<typeof CorpusEntry>;
export type Relevance = z.infer<typeof Relevance>;
export type Cover = z.infer<typeof Cover>;
export type Level = z.infer<typeof Level>;
export type Relation = z.infer<typeof Relation>;
export type Lineage = z.infer<typeof Lineage>;
export type ControlEntry = z.infer<typeof ControlEntry>;
