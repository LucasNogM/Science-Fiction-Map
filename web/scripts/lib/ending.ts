// When no accessible source tells a work's ending, the coders set the horizon to 0 and say so in a
// note. The metrics treat such a horizon as missing data (protocol, section 13); this is how the
// note is recognized.

export const ENDING_UNKNOWN =
  /(ending|outcome|resolution|conclusion)[^.]{0,80}\b(not (given|found|described|known|told|stated)|unknown|missing)|\b(no|none of the) (page|source)s?[^.]{0,60}\b(ending|outcome|resolution)/i;

/** A horizon of 0 whose note says the ending is unknown. */
export const horizonUnknown = (horizon: number, note: string | null | undefined) => horizon === 0 && ENDING_UNKNOWN.test(note ?? "");
