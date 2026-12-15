// The file each independent coder delivers in a double-coding round (docs/protocol.md, section 12).

import { z } from "zod";

import { Boundary, CodebookVersion, Id, NovumMode, Score, StanceValue } from "../../src/data/schema.ts";

export const CodingEntry = z.strictObject({
  id: Id,
  /** Gate 1: in the field, in as a boundary work, or out. Coded fully even when out. */
  gate1: z.enum(["in", "boundary", "out"]),
  boundaryKind: Boundary.nullable(),
  novum: z.array(z.strictObject({ code: Id, mode: NovumMode })).max(3),
  questions: z.array(z.strictObject({ code: Id, weight: z.int().min(1).max(3) })).max(6),
  stance: z.strictObject({
    society: StanceValue,
    novum: StanceValue,
    horizon: StanceValue,
    ambivalent: z.boolean(),
  }),
  /** Scored in the pilot; from phase 4 on the relevance comes from the corpus and is left out. */
  relevance: z
    .strictObject({
    influence: Score,
    acclaim: Score,
    reach: Score,
    historicalRole: Score,
    representativeness: Score,
    innovation: Score,
    traditionStanding: Score,
    })
    .optional(),
  /** New codes or definition changes the coder would propose. */
  proposals: z.array(z.string()),
  notes: z.string(),
});

export const CodingFile = z.strictObject({
  coder: z.string().min(1),
  codebookVersion: CodebookVersion,
  works: z.array(CodingEntry).min(1),
});

export type CodingEntry = z.infer<typeof CodingEntry>;
export type CodingFile = z.infer<typeof CodingFile>;

export const RELEVANCE_DIMENSIONS = [
  "influence",
  "acclaim",
  "reach",
  "historicalRole",
  "representativeness",
  "innovation",
  "traditionStanding",
] as const;

export const STANCE_AXES = ["society", "novum", "horizon"] as const;
