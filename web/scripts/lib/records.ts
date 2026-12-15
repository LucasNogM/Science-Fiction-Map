// The working files of the record phase (phase 4): one research file and one texts file per work,
// and the batch files that tell the agents which works to do. A work's identity and relevance come
// from data/corpus.json, settled in phase 3; these files add what a record needs beyond that.

import { z } from "zod";

import { Format, Id, RelationType, Source, VerifiableField, Year } from "../../src/data/schema.ts";

const Text = z.string().min(1);

/** What the research found for one work: facts with sources, and the content the coders need. */
export const ResearchFile = z.strictObject({
  id: Id,
  identity: z.strictObject({
    /** Identity fields confirmed in a source during the research. */
    checked: z.array(VerifiableField),
    /** Where the sources disagree with the corpus entry; applied to the screening files by hand. */
    corrections: z.array(
      z.strictObject({
        field: z.enum(["titles.main", "titles.first", "titles.mainLatin", "titles.en", "titles.pt", "year", "bookYear", "authors", "format", "language", "country", "series"]),
        /** Null when the corpus has no value for the field. A year may come as a number. */
        corpus: z.union([z.string(), z.number().transform(String)]).nullable(),
        found: z.union([z.string(), z.number().transform(String)]),
        source: Source,
        note: Text.optional(),
      }),
    ),
  }),
  venue: z.enum(["book", "magazine", "newspaper", "stage", "web", "other"]),
  /** Where and how the work first appeared, in a sentence or two. */
  firstPublication: Text,
  /** The first book edition; null for a story never published as a book of its own. */
  firstEdition: z.strictObject({ publisher: Text, place: Text.nullable(), year: Year }).nullable(),
  authors: z
    .array(
      z.strictObject({
        /** The author's id in data/authors.json, as the batch file gives it. */
        id: Id,
        name: Text,
        nameOriginal: Text.nullable(),
        born: Year.nullable(),
        died: Year.nullable(),
        country: z.string().regex(/^[A-Z]{2}$/).nullable(),
        gender: z.enum(["woman", "man", "nonbinary", "unknown"]),
      }),
    )
    .min(1),
  awards: z.array(
    z.strictObject({
      award: Text,
      category: Text.nullable(),
      year: Year,
      result: z.enum(["winner", "finalist"]),
      source: Source.optional(),
      note: Text.optional(),
    }),
  ),
  /** The story, ending included, for the coders; never published. */
  synopsis: Text,
  /** What criticism says the work is about and what attitude it takes; for the coders. */
  readings: Text,
  contentSources: z.array(Source).min(1).max(4),
  coverCandidate: z
    .strictObject({
      kind: z.enum(["cover", "title-page", "frontispiece", "magazine-cover"]),
      /** A Wikimedia Commons or Wikipedia "File:" page, so the license comes with the image. */
      filePage: z.url(),
      edition: Text,
      isFirstEdition: z.boolean(),
      notes: Text.nullable(),
    })
    .nullable(),
  /** Relations to other works that a source states, as candidates for phase 5. */
  relationLeads: z.array(
    z.strictObject({
      work: Text,
      /** The other work's id when it is in the corpus index. */
      corpusId: Id.nullable(),
      type: RelationType,
      /** "earlier": the other work came first and this one draws on it; "later": the reverse. */
      direction: z.enum(["earlier", "later"]),
      quote: Text,
      source: Source,
    }),
  ),
  confidence: z.enum(["high", "medium", "low"]),
  notes: Text.nullable(),
});

/**
 * A cover found after the research, in the cover search of stage 4.5: a wiki "File:" page, whose
 * license comes with the image, or an image on another site with the page that shows it.
 */
export const CoverSearchFile = z.strictObject({
  id: Id,
  coverCandidate: z
    .strictObject({
      kind: z.enum(["cover", "title-page", "frontispiece", "magazine-cover"]),
      filePage: z.url().nullable(),
      imageUrl: z.url().nullable(),
      /** The page that shows the image and names its edition, when it is not a wiki file. */
      sourcePage: z.url().nullable(),
      sourceLabel: Text.nullable(),
      edition: Text,
      isFirstEdition: z.boolean(),
      /** Cover artist or designer, when the source names one. */
      credit: Text.nullable(),
      /** For an image that is not a wiki file; a wiki file's license comes from the wiki. */
      license: z.enum(["public-domain", "citation"]).nullable(),
      notes: Text.nullable(),
    })
    .refine((c) => c.filePage !== null || (c.imageUrl !== null && c.sourcePage !== null && c.sourceLabel !== null), {
      message: "a cover needs a wiki File: page, or an image URL with the page and label of its source",
    })
    .nullable(),
  /** The pages and searches consulted, found or not; a web search has no URL. */
  searched: z.array(z.strictObject({ label: Text, url: z.string().nullable().optional(), note: z.string().nullable().optional() })).min(1),
  notes: Text.nullable(),
});

/** The texts drafted for one work against its final coding. Light records carry only the first three. */
export const TextsFile = z.strictObject({
  id: Id,
  boundaryNote: Text.nullable(),
  /** One sentence per coded novum code. */
  novum: z.record(Id, Text),
  stanceNote: Text,
  extrapolation: Text.optional(),
  tension: z.strictObject({ poles: z.tuple([Text, Text]), description: Text }).optional(),
  /** One sentence per coded question code. */
  questions: z.record(Id, Text).optional(),
  texts: z.strictObject({ premise: Text, discussion: Text, significance: Text, significanceSpoiler: z.boolean() }).optional(),
  /** Codes the drafter would change, for the reviewer; the drafter does not change them. */
  objections: Text.nullable(),
});

/** One work of a batch, as the agents see it. */
export const BatchWork = z.strictObject({
  id: Id,
  record: z.enum(["full", "light"]),
  titles: z.record(z.string(), z.string()),
  authors: z.array(z.strictObject({ id: Id, name: Text })),
  year: Year,
  format: Format,
  language: z.string(),
  country: z.string(),
  traditions: z.array(Id),
  series: z.string().nullable(),
  gate1: z.enum(["in", "boundary"]),
  boundaryKind: z.string().nullable(),
  relevance: z.string(),
  sources: z.array(Source),
});

export const Batch = z.strictObject({ batch: Text, works: z.array(BatchWork).min(1) });

export type ResearchFile = z.infer<typeof ResearchFile>;
export type CoverSearchFile = z.infer<typeof CoverSearchFile>;
export type TextsFile = z.infer<typeof TextsFile>;
export type BatchWork = z.infer<typeof BatchWork>;
