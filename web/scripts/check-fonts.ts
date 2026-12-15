// Checks that the embedded fonts (src/fonts) cover every Latin character the page shows: the
// exported data, the metrics, the methodology, the essay and the interface strings in every
// language. Titles and names in other scripts are drawn with the reader's system fonts and are not
// checked (docs/visual-system.md).
//
// Literata draws the reading text and the titles, so it must have every character. Poppins draws
// the interface and lacks a few letters of transliterations and the arrow, which fall back to the
// system font; those are listed below, and any other gap fails the check. To add characters, cut the subsets
// again as src/fonts/README.md explains.
//
//   node scripts/check-fonts.ts

import fs from "node:fs";
import path from "node:path";

import { scriptOf } from "../src/data/lang.ts";
import { LABELS, STANCE_MEANING, UI } from "../src/i18n.ts";
import { NO_WORK, SCREEN_INFO, WORK_NAME } from "../src/screens/screens.ts";
import { mappedCodePoints } from "./lib/woff.ts";

const web = path.join(import.meta.dirname, "..");
const fontsDir = path.join(web, "src", "fonts");

/**
 * Letters and signs Poppins lacks, drawn in the system font where the interface shows them: the
 * letters of transliterations, and the arrow of the methodology's tables of relations.
 */
const POPPINS_GAPS = "ĝǎǐǒǔḍḤḥṃṛṣṬṭẓʻʾʿ́―→";
/** Signs the components write themselves: the arrows of previous and next, the mark of a finding that is not robust, the minus of a stance value. */
const COMPONENT_SIGNS = "‹ › ≈ − × · – …";
/** What numbers are set in Barlow Semi Condensed: years, counts, scores, stance values, ranges. */
const NUMBER_SET = `${Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("")}−≈×±·–—…°`;

const strings: string[] = [];
const walk = (v: unknown): void => {
  if (typeof v === "string") {
    // The documents' HTML shows its text, not its tags and their attributes; its code (the
    // methodology's citation) is set in the numbers' face, checked against the numbers set below.
    const text = (s: string) => s.replace(/<code>[\s\S]*?<\/code>/g, "").replace(/<[^>]+>/g, "");
    if (!v.startsWith("data:") && !/^https?:/.test(v)) strings.push(v.includes("<") ? text(v) : v);
  } else if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") Object.values(v).forEach(walk);
};
for (const file of ["app-data.json", "metrics.json", "method.json", "essay.json"]) walk(JSON.parse(fs.readFileSync(path.join(web, "src", "generated", file), "utf8")));
walk(UI);
walk(LABELS);
walk(STANCE_MEANING);
walk([SCREEN_INFO, NO_WORK, WORK_NAME, COMPONENT_SIGNS]);

// Latin letters always. In text with another script, the punctuation and signs of that script's own
// blocks (the Arabic comma, the Japanese full stop, full-width forms) are drawn with it in the system
// font; Latin punctuation is checked everywhere.
const ownPunctuation = (cp: number) => (cp >= 0x0590 && cp < 0x0900) || cp >= 0x2e80;
const needed = new Map<string, number>();
for (const s of strings) {
  const other = scriptOf(s) !== null;
  for (const ch of s) {
    const cp = ch.codePointAt(0)!;
    if (cp < 0x20 || ch.trim() === "" || cp === 0x200c || cp === 0x200d || (cp >= 0xfe00 && cp <= 0xfe0f)) continue;
    if (other && ownPunctuation(cp)) continue;
    const latin = /\p{Script=Latin}/u.test(ch);
    const common = /[\p{Script=Common}\p{Script=Inherited}]/u.test(ch);
    if (latin || common) needed.set(ch, (needed.get(ch) ?? 0) + 1);
  }
}

const covers = (face: string) => mappedCodePoints(fs.readFileSync(path.join(fontsDir, `${face}.woff`)));
const lacking = (face: string, allowed = "") => {
  const map = covers(face);
  return [...needed.keys()].filter((ch) => !map.has(ch.codePointAt(0)!) && !allowed.includes(ch));
};

const problems: string[] = [];
for (const face of ["literata-400-600", "literata-400i"]) {
  const gaps = lacking(face);
  if (gaps.length) problems.push(`${face} lacks ${gaps.map((c) => `"${c}" (U+${c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}, ${needed.get(c)} strings)`).join(", ")}`);
}
for (const face of ["poppins-400", "poppins-400i", "poppins-700"]) {
  const gaps = lacking(face, POPPINS_GAPS);
  if (gaps.length) problems.push(`${face} lacks ${gaps.map((c) => `"${c}" (U+${c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}, ${needed.get(c)} strings)`).join(", ")}`);
}
for (const face of ["barlow-semi-condensed-300", "barlow-semi-condensed-400", "barlow-semi-condensed-700"]) {
  const map = covers(face);
  const gaps = [...NUMBER_SET].filter((c) => c !== " " && !map.has(c.codePointAt(0)!));
  if (gaps.length) problems.push(`${face} lacks ${gaps.map((c) => `"${c}"`).join(", ")} of the numbers set`);
}

if (problems.length) {
  console.error(`check-fonts: the embedded fonts miss characters the page shows; cut the subsets again (src/fonts/README.md)\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-fonts: ${needed.size} characters, all in the embedded fonts (Poppins falls back for ${[...POPPINS_GAPS].filter((c) => needed.has(c)).length} letters and signs)`);
