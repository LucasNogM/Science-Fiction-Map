// Derived values that docs/protocol.md defines by rule rather than by hand. The thresholds are
// provisional and get calibrated in the pilot (phase 2).

import type { Level, Relevance } from "./schema.ts";

/** Year the corpus is assessed from; relevance of recent works is provisional relative to it. */
export const CORPUS_YEAR = 2026;

/** Works from the last five years (CORPUS_YEAR - 4 onward) are provisional. */
export const PROVISIONAL_SPAN = 5;

/** Works before this year form the precursors band. */
export const PRECURSOR_BEFORE = 1810;

const GLOBAL_DIMENSIONS = [
  "influence",
  "acclaim",
  "reach",
  "historicalRole",
  "representativeness",
  "innovation",
] as const satisfies readonly (keyof Relevance)[];

/** The seven scores alone, as a screening entry has them before it becomes a record. */
export type Scores = Pick<Relevance, (typeof GLOBAL_DIMENSIONS)[number] | "traditionStanding">;

export function globalScores(relevance: Scores): number[] {
  return GLOBAL_DIMENSIONS.map((dimension) => relevance[dimension]);
}

/**
 * Gate 2: a work enters with strong evidence in two dimensions, the tradition standing counted as
 * one of them, or with exceptional evidence in any one. Outside the anglophone tradition a
 * standing of 2 within its own tradition is enough by itself, since the global dimensions are
 * measured mostly with anglophone awards, lists and translation counts.
 */
export function passesInclusion(relevance: Scores, primaryTradition: string): boolean {
  const scores = [...globalScores(relevance), relevance.traditionStanding];
  if (scores.filter((score) => score >= 2).length >= 2 || scores.some((score) => score === 3)) return true;
  return primaryTradition !== "anglophone" && relevance.traditionStanding >= 2;
}

/** The first volume of a series to pass Gate 2 on its own: where the series is, and how strong. */
export type SeriesLead = { position: number; level: Level };

type SeriesMember = { status: "included" | "excluded"; series?: { id: string; position: number }; relevance?: Relevance };

/**
 * The lead of each series, keyed by series id, among works that pass Gate 2 on their own. Call it
 * before the series rule admits any volume, or a volume admitted by the rule could lead a series.
 */
export function seriesLeads(members: Iterable<SeriesMember>): Map<string, SeriesLead> {
  const leads = new Map<string, SeriesLead>();
  for (const { status, series, relevance } of members) {
    if (status !== "included" || !series || !relevance) continue;
    const lead = leads.get(series.id);
    if (!lead || series.position < lead.position) leads.set(series.id, { position: series.position, level: level(relevance) });
  }
  return leads;
}

/**
 * Gate 2 for a later volume of a series whose lead is at the core level: a reach of 2 is enough by
 * itself. The continuations of a core series are read because of it and carry its weight, which the
 * scores of each volume alone do not show.
 */
export function passesAsSeriesVolume(relevance: Scores, position: number, lead: SeriesLead | undefined): boolean {
  return lead !== undefined && lead.level === "core" && position > lead.position && relevance.reach >= 2;
}

export function computedLevel(relevance: Scores): Level {
  const scores = globalScores(relevance);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const exceptional = scores.filter((score) => score === 3).length;
  if (exceptional >= 2 || total >= 13) return "core";
  if (exceptional === 1 || total >= 10 || relevance.traditionStanding === 3) return "relevant";
  return "context";
}

export function level(relevance: Relevance): Level {
  return relevance.levelOverride?.level ?? computedLevel(relevance);
}

export function isProvisional(year: number): boolean {
  return year > CORPUS_YEAR - PROVISIONAL_SPAN;
}

export function isPrecursor(year: number): boolean {
  return year < PRECURSOR_BEFORE;
}
