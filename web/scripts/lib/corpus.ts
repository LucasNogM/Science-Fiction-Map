// The corpus sweep of phase 3 (docs/protocol.md, sections 3 to 5): candidate works are screened in
// batches, each batch a file of screening entries. An entry settles Gate 1 and Gate 2 for one
// candidate and records its verified identity, so that the work can later get a full record.

import { z } from "zod";

import { Boundary, Format, Id, Score, VerifiableField, Year } from "../../src/data/schema.ts";

const Text = z.string().min(1);

export const ScreeningAuthor = z.strictObject({
  name: Text,
  role: z.enum(["author", "editor"]),
  nameOriginal: Text.nullable(),
  born: Year.nullable(),
  died: Year.nullable(),
  /** ISO 3166 alpha-2. */
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .nullable(),
  gender: z.enum(["woman", "man", "nonbinary", "unknown"]),
});

export const ScreeningSource = z.strictObject({
  label: Text,
  url: z.url().nullable(),
  note: Text.nullable(),
});

export const ScreeningEntry = z
  .strictObject({
    /** The candidate exactly as it was listed in the batch. */
    candidate: Text,
    id: Id,
    /** include: in the corpus. exclude: fails Gate 1 or Gate 2. merge: the same work as another entry. */
    decision: z.enum(["include", "exclude", "merge"]),
    mergeInto: Id.nullable(),
    /** Why the work is excluded or merged. */
    reason: Text.nullable(),
    gate1: z.enum(["in", "boundary", "out"]),
    boundaryKind: Boundary.nullable(),
    titles: z.strictObject({
      main: Text,
      first: Text.nullable(),
      mainLatin: Text.nullable(),
      en: Text.nullable(),
      pt: Text.nullable(),
    }),
    authors: z.array(ScreeningAuthor).min(1),
    year: Year,
    bookYear: Year.nullable(),
    firstPartYear: Year.nullable(),
    writtenYear: Year.nullable(),
    circa: z.boolean(),
    format: Format,
    language: z.string().regex(/^[a-z]{2,3}$/),
    country: z.string().regex(/^[A-Z]{2}$/),
    traditions: z.array(Id).min(1),
    series: z.strictObject({ id: Id, title: Text.nullish(), position: z.number().positive() }).nullable(),
    /** Null only for works out of Gate 1, which Gate 2 does not apply to. */
    relevance: z.strictObject({
      influence: Score,
      acclaim: Score,
      reach: Score,
      historicalRole: Score,
      representativeness: Score,
      innovation: Score,
      traditionStanding: Score,
    }).nullable(),
    justification: Text.nullable(),
    sources: z.array(ScreeningSource).min(1).max(4),
    /** What differs from how the candidate was listed (format, year, title…). */
    corrections: Text.nullable(),
    confidence: z.enum(["high", "medium", "low"]),
    verified: z.array(VerifiableField),
    notes: Text.nullable(),
  })
  .refine((e) => e.decision === "include" || e.reason !== null, { message: "excluded and merged entries need a reason" })
  .refine((e) => (e.decision === "merge") === (e.mergeInto !== null), { message: "mergeInto is set exactly for merges" })
  .refine((e) => (e.gate1 === "boundary") === (e.boundaryKind !== null), { message: "boundaryKind is set exactly for boundary works" })
  .refine((e) => e.gate1 !== "out" || e.decision !== "include", { message: "a work out of Gate 1 cannot be included" })
  .refine((e) => e.gate1 === "out" || e.decision === "merge" || (e.relevance !== null && e.justification !== null), {
    message: "relevance and justification are required unless the work is out of Gate 1 or merged",
  });

export const ScreeningBatch = z.strictObject({
  batch: Text,
  entries: z.array(ScreeningEntry).min(1),
});

export type ScreeningEntry = z.infer<typeof ScreeningEntry>;
export type ScreeningBatch = z.infer<typeof ScreeningBatch>;

/** A candidate found by a sweep, before screening. */
export const SweepCandidate = z.strictObject({
  title: Text,
  titleEn: Text.nullable(),
  author: Text,
  year: Year,
  format: Format,
  tradition: Id,
  /** Why it is likely to pass Gate 2, in a sentence. */
  why: Text,
  sources: z.array(ScreeningSource).min(1).max(3),
});

export const SweepFile = z.strictObject({
  sweep: Text,
  /** Some sweeps note their progress here while they work. */
  status: z.string().optional(),
  candidates: z.array(SweepCandidate),
});

export type SweepCandidate = z.infer<typeof SweepCandidate>;

/**
 * The first screening admitted a work on a single score of 2. Before the stricter rule of
 * section 4 applied, the works on the line were scored again with the protocol's scoring tables;
 * a recalibration entry replaces the scores, justification and sources of the screening entry and
 * records the evidence the tables were applied to.
 */
const Scores = z.strictObject({
  influence: Score,
  acclaim: Score,
  reach: Score,
  historicalRole: Score,
  representativeness: Score,
  innovation: Score,
  traditionStanding: Score,
});

/** The evidence is kept as the recalibration found it, for the reviewer; only the scores are used. */
export const RecalibrationEntry = z.strictObject({
  id: Id,
  evidence: z.strictObject({
    /** result: winner, finalist, or the place or list the source gives (2nd place, honor list...). */
    awards: z.array(z.strictObject({ award: Text, category: Text.nullable(), year: Year.nullable(), result: Text })),
    lists: z.array(z.strictObject({ list: Text, rank: z.union([z.number(), Text]).nullable() })),
    adaptations: z.array(z.strictObject({ medium: Text, title: Text.nullable(), year: Year.nullable(), wide: z.boolean().nullable() })),
    translations: z.union([z.number().int().nonnegative(), Text]).nullable(),
    traditionSource: z.strictObject({ source: Text, quote: Text }).nullable(),
    first: z.strictObject({ claim: Text, source: Text.nullable(), contested: z.boolean() }).nullable(),
  }),
  scores: Scores,
  changes: z.array(z.strictObject({ dimension: z.enum(Object.keys(Scores.shape) as [string, ...string[]]), from: Score, to: Score, reason: Text })),
  justification: Text,
  sources: z.array(ScreeningSource).min(1).max(4),
  notes: Text.nullable(),
});

export const RecalibrationBatch = z.strictObject({
  batch: Text,
  entries: z.array(RecalibrationEntry).min(1),
});

export type RecalibrationEntry = z.infer<typeof RecalibrationEntry>;

/**
 * A check of the Brazilian edition of an included work whose screening left titles.pt unverified:
 * the title of the edition, or null when a search of Brazilian catalogues found none.
 */
export const BrazilianTitleEntry = z.strictObject({
  id: Id,
  pt: Text.nullable(),
  /** Publisher and year of the edition the title comes from. */
  edition: Text.nullable(),
  source: ScreeningSource.nullable(),
  /** True when a catalogue or publisher confirms the title, or when the searches found no edition. */
  verified: z.boolean(),
  notes: Text.nullable(),
});

export const BrazilianTitleBatch = z.strictObject({
  batch: Text,
  entries: z.array(BrazilianTitleEntry).min(1),
});

export type BrazilianTitleEntry = z.infer<typeof BrazilianTitleEntry>;
