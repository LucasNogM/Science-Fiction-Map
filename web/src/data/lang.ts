// Language tags for titles and names in other scripts (docs/visual-system.md, "Titles and names in
// other scripts"). The page draws them with the reader's system fonts, one stack per language, so
// each one needs the right `lang`; Arabic script and Hebrew also need their own direction.

export type Script = "Han" | "Kana" | "Hangul" | "Cyrillic" | "Greek" | "Arabic" | "Hebrew" | "Devanagari" | "Bengali";

const PATTERNS: [Script, RegExp][] = [
  // Kana first: a title with kana is Japanese even when it also has Han characters.
  ["Kana", /[\p{Script=Hiragana}\p{Script=Katakana}]/u],
  ["Han", /\p{Script=Han}/u],
  ["Hangul", /\p{Script=Hangul}/u],
  ["Cyrillic", /\p{Script=Cyrillic}/u],
  ["Greek", /\p{Script=Greek}/u],
  ["Arabic", /\p{Script=Arabic}/u],
  ["Hebrew", /\p{Script=Hebrew}/u],
  ["Devanagari", /\p{Script=Devanagari}/u],
  ["Bengali", /\p{Script=Bengali}/u],
];

/** The first script other than Latin that the text uses, or null for Latin text. */
export function scriptOf(text: string): Script | null {
  return PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] ?? null;
}

/** The scripts each language of the corpus is written in. */
const LANGUAGE_SCRIPTS: Record<string, Script[]> = {
  zh: ["Han"],
  ja: ["Kana", "Han"],
  ko: ["Hangul", "Han"],
  ru: ["Cyrillic"],
  uk: ["Cyrillic"],
  be: ["Cyrillic"],
  bg: ["Cyrillic"],
  sr: ["Cyrillic"],
  mk: ["Cyrillic"],
  el: ["Greek"],
  grc: ["Greek"],
  ar: ["Arabic"],
  fa: ["Arabic"],
  ur: ["Arabic"],
  ota: ["Arabic"],
  he: ["Hebrew"],
  yi: ["Hebrew"],
  hi: ["Devanagari"],
  mr: ["Devanagari"],
  ne: ["Devanagari"],
  sa: ["Devanagari"],
  bn: ["Bengali"],
};

export function writtenIn(language: string, script: Script): boolean {
  return LANGUAGE_SCRIPTS[language]?.includes(script) ?? false;
}

/**
 * The BCP 47 tag for a work's language. Chinese is tagged by its characters: traditional for works
 * first published in Taiwan, Hong Kong or Macao, simplified otherwise.
 */
export function languageTag(language: string, country: string): string {
  if (language === "zh") return ["TW", "HK", "MO"].includes(country) ? "zh-Hant" : "zh-Hans";
  return language;
}

/** The `lang` a title needs: set only when the title is in the script of its language. */
export function titleLang(title: string, language: string, country: string): string | undefined {
  const script = scriptOf(title);
  return script && writtenIn(language, script) ? languageTag(language, country) : undefined;
}

/** Arabic script and Hebrew run right to left. */
export function isRtl(text: string): boolean {
  const script = scriptOf(text);
  return script === "Arabic" || script === "Hebrew";
}

/** Cyrillic and Greek are drawn in the system sans: the embedded fonts hold only Latin. */
export function usesSystemSans(text: string): boolean {
  const script = scriptOf(text);
  return script === "Cyrillic" || script === "Greek";
}

/** Script defaults for an author's original name when none of their works is in its script. */
const SCRIPT_DEFAULT: Partial<Record<Script, string>> = {
  Kana: "ja",
  Hangul: "ko",
  Hebrew: "he",
  Devanagari: "hi",
  Bengali: "bn",
};

/**
 * The `lang` of an author's original name: the language of one of their works written in that
 * script, else the given override, else the script's usual language. Undefined for a Latin name;
 * throws when nothing settles it (a name in Han characters alone could be Chinese or Japanese).
 */
export function nameLang(
  name: string,
  works: { language: string; country: string }[],
  override?: string,
): string | undefined {
  const script = scriptOf(name);
  if (!script) return undefined;
  const work = works.find((w) => writtenIn(w.language, script));
  if (work) return languageTag(work.language, work.country);
  const tag = override ?? SCRIPT_DEFAULT[script];
  if (!tag) throw new Error(`no language for the name "${name}" (${script}); add an override`);
  return tag;
}
