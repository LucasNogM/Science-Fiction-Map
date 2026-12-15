// The metrics of docs/protocol.md, section 13, as the page reads them. Written by
// scripts/export-metrics.ts to src/generated/metrics.json before every build; the page computes
// nothing. Numbers are rounded to four decimals.

export type Axis = "society" | "novum" | "horizon";
export type MetricShare = { n: number; k: number; share: number; ci: [number, number] };
export type MetricMean = { n: number; mean: number; se: number };

export type AppMetrics = {
  codebookVersion: string;
  window: { start: number; width: number; step: number; minWorks: number };
  k: number;
  /** horizonUnknown: works whose horizon is missing data, left out of horizon means. */
  counts: { works: number; control: number; relations: number; horizonUnknown: number };
  /**
   * Per code: the windows with works, as [start, end, n, k, share, ci low, ci high]. The last
   * windows end after the last year with data, so they are shorter than the others.
   */
  prevalence: Record<string, [number, number, number, number, number, number, number][]>;
  /**
   * The theme river: every window as [start, end, n, cut at the present (1 or 0), fewer than
   * minWorks works (1 or 0)], and per novum group the share of the works carrying any of its codes
   * in each window, as [share, ci low, ci high].
   */
  river: {
    windows: [number, number, number, 0 | 1, 0 | 1][];
    groups: Record<string, [number, number, number][]>;
  };
  /** Per code and axis: over the whole corpus, at least 5 works. */
  stance: Record<string, Record<Axis, MetricMean | null>>;
  /** Per code and axis: the windows with 5 works or more, as [start, end, n, mean, se]. */
  stanceWindows: Record<string, Record<Axis, [number, number, number, number, number][]>>;
  /** Pairs in 3 works or more, as [a, b, together, expected, lift]; PMI is log2 of the lift. */
  associations: [string, string, number, number, number][];
  /** As [a, b, together, expected]. */
  gaps: [string, string, number, number][];
  stanceGaps: { code: string; axis: Axis; sign: -1 | 0 | 1; observed: number; expected: number }[];
  /** As [id, novelty, transience, resonance]; null too early or too recent to measure. */
  resonance: [string, number | null, number | null, number | null][];
  /** Per novum code: the first work and the modes per window, as [start, end, n, modes]. */
  lifeCycle: Record<string, { first: { id: string; year: number } | null; windows: [number, number, number, Record<string, number>][] }>;
  anticipation: {
    event: string;
    year: number;
    codes: string[];
    earliest: { id: string; year: number } | null;
    lead: number | null;
    before: MetricShare;
    after: MetricShare;
    anticipatedBy: string[];
  }[];
  /** Traditions, women among the authors, movements: groups of 10 works or more. */
  groups: Record<
    "traditions" | "women" | "movements",
    {
      groups: { id: string; n: number; stance: Record<Axis, MetricMean | null> }[];
      /** Per code and group: [n, k, share]. */
      shares: Record<string, Record<string, [number, number, number]>>;
    }
  >;
  canon: {
    /** Corpus novels and fix-ups against the coded finalists, over 20-year windows from 1950. */
    divergence: { start: number; end: number; corpus: number; control: number; divergence: number | null }[];
    /** Per code since 1953: share in the corpus novels and fix-ups, and among the coded finalists. */
    shares: Record<string, { corpus: number; control: number }>;
    /** Coded finalists that are not in the corpus. */
    missingFinalists: number;
    /** Corpus novels and fix-ups since 1953 that were never Hugo or Nebula finalists. */
    neverFinalists: string[];
    corpusFinalists: number;
    /**
     * The sets the page compares (Traditions, "Canon and finalists"; findings Table 32): the
     * anglophone corpus novels and fix-ups since 1953, those of them that were finalists and those
     * never, and the coded finalists outside the corpus. Nova and questions are per work; a mean
     * needs 10 works.
     */
    sets: {
      id: "canon" | "canonFinalists" | "canonNever" | "outside";
      n: number;
      horizonUnknown: number;
      nova: number;
      questions: number;
      stance: Record<Axis, MetricMean | null>;
    }[];
    /** As [code, share in the anglophone canon, share among the finalists outside], for codes at 3% or more in either. */
    themes: [string, number, number][];
  };
  /** Works with at least one relation, as [id, in, out, inferred in, inferred out]: documented and contested in and out, inferred apart. */
  descent: [string, number, number, number, number][];
  robustness: {
    variants: { id: string; label: string }[];
    findings: { id: string; kind: string; subject: string; statement: string; holds: Record<string, boolean | null>; robust: boolean }[];
  };
};
