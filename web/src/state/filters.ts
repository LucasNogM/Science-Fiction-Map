// The shared filters and search (docs/interface.md, "Shared state"): pure functions over the
// exported works, so the page and the tests use the same rules.

import type { AppAuthor, AppWork } from "../data/app-data.ts";
import type { Filters } from "./address.ts";

/** Whether a work passes the filters. `codeGroup` maps each codebook code to its group. */
export function passes(work: AppWork, f: Filters, codeGroup: Map<string, string>): boolean {
  if (f.t.length && !f.t.includes(work.traditions[0] ?? "")) return false;
  if (f.lv.length && !f.lv.includes(work.level)) return false;
  if (f.y && (work.year < f.y[0] || work.year > f.y[1])) return false;
  if (f.w && !work.woman) return false;
  if (f.m && !work.movements?.includes(f.m)) return false;
  if (f.sg.length && !work.subgenres?.some((s) => f.sg.includes(s.id))) return false;
  if (f.g.length || f.c.length) {
    const codes = [...work.novum.map((n) => n.code), ...work.questions.map((q) => q.code)];
    if (f.c.length && !codes.some((c) => f.c.includes(c))) return false;
    if (f.g.length && !codes.some((c) => f.g.includes(codeGroup.get(c) ?? ""))) return false;
  }
  return true;
}

/** Letters that carry their mark in their shape, so decomposition leaves them as they are. */
const FOLD: Record<string, string> = { ł: "l", ı: "i", ø: "o", æ: "ae", œ: "oe", ß: "ss", đ: "d", ð: "d", þ: "th", ħ: "h" };

/** Lower case, without accents or punctuation, so "Ficção" matches "ficcao" and "Stanisław" "stanislaw". */
export function normalize(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[łıøæœßđðþħ]/g, (ch) => FOLD[ch] ?? ch)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export type SearchEntry = { id: string; titles: string; authors: string; level: number; year: number };

const LEVEL_ORDER: Record<string, number> = { core: 0, relevant: 1, context: 2 };

/** Every form of each title (main, transliterated, first published, English, Brazilian) and the author names. */
export function searchIndex(works: AppWork[], authors: Record<string, AppAuthor>): SearchEntry[] {
  const forms = (list: (string | undefined)[]) => [...new Set(list.filter((s): s is string => !!s).map(normalize))].join(" | ");
  return works.map((w) => ({
    id: w.id,
    titles: forms([w.titles.main, w.titles.mainLatin, w.titles.first, w.titles.en, w.titles.es, w.titles.pt]),
    authors: forms([...w.authors, ...(w.editors ?? [])].flatMap((a) => [authors[a]?.name, authors[a]?.nameOriginal, authors[a]?.nameIn?.es, authors[a]?.nameIn?.pt])),
    level: LEVEL_ORDER[w.level] ?? 3,
    year: w.year,
  }));
}

/**
 * The works matching a query: every word of it must appear in the titles or the author names.
 * Titles that start with the query come first, then titles with a word starting with it, then
 * authors; within each, core works first, then by year.
 */
export function search(index: SearchEntry[], query: string): string[] {
  const q = normalize(query);
  if (!q) return [];
  const words = q.split(" ");
  const startsWord = (text: string, word: string) => text.startsWith(word) || text.includes(` ${word}`);
  const scored: { id: string; rank: number; level: number; year: number }[] = [];
  for (const e of index) {
    const all = `${e.titles} | ${e.authors}`;
    if (!words.every((w) => all.includes(w))) continue;
    const titleForms = e.titles.split(" | ");
    const rank = titleForms.some((t) => t.startsWith(q))
      ? 0
      : words.every((w) => startsWord(e.titles, w))
        ? 1
        : words.every((w) => startsWord(all, w))
          ? 2
          : 3;
    scored.push({ id: e.id, rank, level: e.level, year: e.year });
  }
  return scored.sort((a, b) => a.rank - b.rank || a.level - b.level || a.year - b.year).map((s) => s.id);
}
