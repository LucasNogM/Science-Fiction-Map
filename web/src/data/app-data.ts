// The view of data/ that the page embeds: only what the interface shows, already resolved
// (computed levels, language tags, covers as data URLs). Written by scripts/export-app-data.ts to
// src/generated/app-data.json before every build.

import type { LocalizedText } from "../i18n.ts";
import type { Level } from "./schema.ts";

export type AppSource = { label: string; url?: string; note?: string };

export type AppCover = {
  /** data: URL of the AVIF thumbnail. */
  src: string;
  width: number;
  height: number;
  kind: "cover" | "title-page" | "frontispiece" | "magazine-cover";
  firstEdition: boolean;
  /** "Publisher, place, year", for the caption, in each language where it says more than names. */
  edition: LocalizedText;
  /** Artist, designer or photographer, when known; with the license, as the attribution licenses require. */
  credit?: LocalizedText;
  license: "public-domain" | "cc0" | "cc-by" | "cc-by-sa" | "citation";
  sourceUrl?: string;
};

/** The seven relevance scores, in this order. */
export const RELEVANCE_DIMENSIONS = [
  "influence",
  "acclaim",
  "reach",
  "historicalRole",
  "representativeness",
  "innovation",
  "traditionStanding",
] as const;

export type AppWork = {
  id: string;
  titles: { main: string; first?: string; mainLatin?: string; short?: string; en?: string; es?: string; pt?: string };
  /** `lang` of the original titles when they are in another script (see src/data/lang.ts). */
  titleLang?: string;
  /** Author ids. */
  authors: string[];
  editors?: string[];
  /** A woman among the authors or editors, for the filter. */
  woman?: true;
  year: number;
  circa?: true;
  bookYear?: number;
  firstPartYear?: number;
  writtenYear?: number;
  format: string;
  language: string;
  country: string;
  venue: string;
  /** The first is the primary tradition. */
  traditions: string[];
  movements?: string[];
  /** Those assigned by hand, then those that come from a novum code. */
  subgenres?: AppWorkSubgenre[];
  level: Level;
  provisional: boolean;
  precursor: boolean;
  boundary?: { kind: string; note: LocalizedText };
  series?: { id: string; position: number };
  reprints?: { works: string[]; contents?: number };
  relevance: {
    /** In the order of RELEVANCE_DIMENSIONS. */
    scores: number[];
    override?: { level: Level; reason: LocalizedText };
    justification: LocalizedText;
    sources: AppSource[];
  };
  novum: { code: string; mode: string; description: LocalizedText }[];
  questions: { code: string; weight: number; note?: LocalizedText }[];
  stance: {
    society: number;
    novum: number;
    horizon: number;
    ambivalent: boolean;
    horizonUnknown?: true;
    note: LocalizedText;
  };
  /** Absent for a light record, like the tension and the texts. */
  extrapolation?: LocalizedText;
  tension?: { poles: [LocalizedText, LocalizedText]; description: LocalizedText };
  texts?: { premise: LocalizedText; discussion: LocalizedText; significance: LocalizedText; significanceSpoiler: boolean };
  awards?: { award: string; category?: string; year: number; result: "winner" | "finalist" }[];
  cover?: AppCover;
};

/** `code`: the subgenre is a novum code the work carries. */
export type AppWorkSubgenre = { id: string; evidence: "named" | "inferred" | "code"; source?: AppSource; reason?: string };

export type AppSubgenre = { id: string; name: LocalizedText; definition: LocalizedText; fromCode?: string; sources: AppSource[] };

export type AppAuthor = {
  name: string;
  nameOriginal?: string;
  /** `lang` of the original name. */
  nameLang?: string;
  /** The name a language has of its own for the person (Luciano de Samósata), shown in that language. */
  nameIn?: { es?: string; pt?: string };
  born?: number;
  died?: number;
  country?: string;
  note?: LocalizedText;
};

export type AppSeries = {
  title: { main: string; en?: string; es?: string; pt?: string };
  authors: string[];
  volumes: { position: number; work?: string; title?: string; year?: number }[];
};

export type AppRelation = {
  source: string;
  target: string;
  type: string;
  evidence: string;
  strength: number;
  description: LocalizedText;
};

export type AppLineage = {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  /** The summary or a step's text tells how a work ends: hidden while the spoilers are. */
  summarySpoiler?: boolean;
  steps: { work: string; text: LocalizedText; spoiler?: boolean }[];
};

export type AppEra = {
  id: string;
  kind: "era" | "movement";
  name: LocalizedText;
  start: number;
  end?: number;
  description: LocalizedText;
  traditions?: string[];
};

export type AppEvent = {
  id: string;
  year: number;
  category: string;
  label: LocalizedText;
  description?: LocalizedText;
  novum?: string[];
  anticipatedBy?: string[];
  sources: AppSource[];
};

export type AppData = {
  codebookVersion: string;
  groups: { id: string; family: "novum" | "question"; label: LocalizedText }[];
  codes: Record<string, { family: "novum" | "question"; group: string; label: LocalizedText }>;
  traditions: Record<string, { name: LocalizedText; scope: LocalizedText }>;
  /** In the order of data/subgenres.json. */
  subgenres: AppSubgenre[];
  authors: Record<string, AppAuthor>;
  series: Record<string, AppSeries>;
  /** Sorted by year, then id. */
  works: AppWork[];
  relations: AppRelation[];
  lineages: AppLineage[];
  /** Eras and movements, by start year. */
  eras: AppEra[];
  /** By year. */
  events: AppEvent[];
};
