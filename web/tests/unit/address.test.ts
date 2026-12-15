import fs from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

import { mappedCodePoints } from "../../scripts/lib/woff.ts";
import type { AppWork } from "../../src/data/app-data.ts";
import { isRtl, languageTag, nameLang, scriptOf, titleLang, usesSystemSans } from "../../src/data/lang.ts";
import { formatAddress, HOME, NO_FILTERS, parseAddress } from "../../src/state/address.ts";
import { normalize, passes, search, searchIndex } from "../../src/state/filters.ts";

test("the home address is the home page in English", () => {
  for (const hash of ["", "#", "#/", "#/en", "#/en/"]) expect(parseAddress(hash)).toEqual(HOME);
  expect(formatAddress(HOME)).toBe("#/en");
  expect(formatAddress(parseAddress("#/pt?sel=frankenstein"))).toBe("#/pt?sel=frankenstein");
});

test("the documented example reads back as the same state", () => {
  const hash = "#/pt/river?g=minds-machines&sel=neuromancer";
  const a = parseAddress(hash);
  expect(a).toMatchObject({ lang: "pt", screen: "river", sel: "neuromancer", filters: { ...NO_FILTERS, g: ["minds-machines"] } });
  expect(formatAddress(a)).toBe(hash);
});

test("every key of the state survives a round trip", () => {
  const hash = "#/en/lineages/the-total-state?q=total%20state&t=japanese,chinese&lv=core,relevant&g=social-orders&c=artificial-intelligence&y=1900-1950&w=1&m=cyberpunk&sg=dystopia,space-opera&sel=nineteen-eighty-four&by=tradition&axis=horizon&few=1";
  expect(formatAddress(parseAddress(hash))).toBe(hash);
  expect(parseAddress(hash).q).toBe("total state");
});

test("a work link opens its panel over the timeline", () => {
  const a = parseAddress("#/pt/work/frankenstein");
  expect(a).toMatchObject({ lang: "pt", screen: "timeline", sel: "frankenstein" });
  expect(formatAddress(a)).toBe("#/pt/timeline?sel=frankenstein");
});

test("malformed values fall back to the defaults", () => {
  const a = parseAddress("#/xx/nowhere?lv=core,best&y=abc&by=colour&axis=up&sel=Not An Id&t=,,japanese");
  expect(a).toMatchObject({ lang: "en", screen: "home", sel: null, by: "group", axis: "society" });
  expect(a.filters).toMatchObject({ lv: ["core"], y: null, t: ["japanese"] });
  expect(parseAddress("#/en/timeline?y=1950-1900").filters.y).toEqual([1900, 1950]);
  expect(parseAddress("#/en/timeline?y=1984").filters.y).toEqual([1984, 1984]);
});

const work = (over: Partial<AppWork>): AppWork => ({
  id: "w",
  titles: { main: "Main" },
  authors: ["a"],
  year: 1950,
  format: "novel",
  language: "en",
  country: "GB",
  venue: "book",
  traditions: ["anglophone"],
  level: "relevant",
  provisional: false,
  precursor: false,
  relevance: { scores: [1, 1, 1, 1, 1, 1, 1], justification: { en: "j" }, sources: [] },
  novum: [{ code: "artificial-intelligence", mode: "develops", description: { en: "d" } }],
  questions: [{ code: "identity", weight: 2 }],
  stance: { society: 0, novum: 0, horizon: 0, ambivalent: false, note: { en: "n" } },
  ...over,
});

test("filters combine as and; values within one filter as or", () => {
  const groups = new Map([
    ["artificial-intelligence", "minds-machines"],
    ["identity", "self-identity"],
  ]);
  const w = work({ woman: true, movements: ["cyberpunk"], traditions: ["anglophone", "japanese"] });
  expect(passes(w, NO_FILTERS, groups)).toBe(true);
  expect(passes(w, { ...NO_FILTERS, t: ["japanese"] }, groups)).toBe(false);
  expect(passes(w, { ...NO_FILTERS, t: ["japanese", "anglophone"] }, groups)).toBe(true);
  expect(passes(w, { ...NO_FILTERS, lv: ["core"] }, groups)).toBe(false);
  expect(passes(w, { ...NO_FILTERS, y: [1900, 1950] }, groups)).toBe(true);
  expect(passes(w, { ...NO_FILTERS, y: [1951, 2000] }, groups)).toBe(false);
  expect(passes(w, { ...NO_FILTERS, w: true, m: "cyberpunk" }, groups)).toBe(true);
  expect(passes(work({}), { ...NO_FILTERS, w: true }, groups)).toBe(false);
  expect(passes(w, { ...NO_FILTERS, g: ["self-identity"] }, groups)).toBe(true);
  expect(passes(w, { ...NO_FILTERS, g: ["minds-machines"], c: ["identity"] }, groups)).toBe(true);
  expect(passes(w, { ...NO_FILTERS, c: ["time-travel"] }, groups)).toBe(false);
  const sg = work({ subgenres: [{ id: "dystopia", evidence: "inferred", reason: "r" }] });
  expect(passes(sg, { ...NO_FILTERS, sg: ["space-opera", "dystopia"] }, groups)).toBe(true);
  expect(passes(sg, { ...NO_FILTERS, sg: ["space-opera"] }, groups)).toBe(false);
  expect(passes(work({}), { ...NO_FILTERS, sg: ["dystopia"] }, groups)).toBe(false);
});

test("search ignores accents and case, and ranks titles before authors", () => {
  expect(normalize("Ficção  Científica!")).toBe("ficcao cientifica");
  expect(normalize("Stanisław Lem, Halide Edib Adıvar, Bjørn")).toBe("stanislaw lem halide edib adivar bjorn");
  const works = [
    work({ id: "a", titles: { main: "Mạ́y", en: "The Machine Stops" }, authors: ["forster"], year: 1909 }),
    work({ id: "b", titles: { main: "Machines Like Me" }, authors: ["mcewan"], year: 2019 }),
    work({ id: "c", titles: { main: "Ficções", pt: "Ficções" }, authors: ["machado"], year: 1944, level: "core" }),
  ];
  const index = searchIndex(works, { forster: { name: "E. M. Forster" }, mcewan: { name: "Ian McEwan" }, machado: { name: "Machado de Assis" } });
  expect(search(index, "mach")).toEqual(["b", "a", "c"]);
  expect(search(index, "the machine")).toEqual(["a"]);
  expect(search(index, "ficcoes")).toEqual(["c"]);
  expect(search(index, "forster machine")).toEqual(["a"]);
  expect(search(index, "  ")).toEqual([]);
});

test("titles and names in other scripts get their language and direction", () => {
  expect(scriptOf("Solaris")).toBeNull();
  expect(scriptOf("日本沈没")).toBe("Han");
  expect(scriptOf("ハーモニー")).toBe("Kana");
  expect(titleLang("三体", "zh", "CN")).toBe("zh-Hans");
  expect(titleLang("三體", "zh", "TW")).toBe("zh-Hant");
  expect(titleLang("Solaris", "pl", "PL")).toBeUndefined();
  expect(titleLang("Мы", "ru", "SU")).toBe("ru");
  expect(languageTag("ja", "JP")).toBe("ja");
  expect(isRtl("خالده اديب")).toBe(true);
  expect(isRtl("Мы")).toBe(false);
  expect(usesSystemSans("Мы")).toBe(true);
  expect(nameLang("石黒一雄", [{ language: "en", country: "GB" }], "ja")).toBe("ja");
  expect(nameLang("刘慈欣", [{ language: "zh", country: "CN" }])).toBe("zh-Hans");
  expect(nameLang("לביא תדהר", [{ language: "en", country: "GB" }])).toBe("he");
  expect(() => nameLang("石黒一雄", [{ language: "en", country: "GB" }])).toThrow();
});

test("the WOFF reader finds the characters of the embedded fonts", () => {
  const font = fs.readFileSync(path.join(import.meta.dirname, "..", "..", "src", "fonts", "literata-400-600.woff"));
  const map = mappedCodePoints(font);
  for (const ch of "Aaçãõé“”–") expect(map.has(ch.codePointAt(0)!)).toBe(true);
  expect(map.has("中".codePointAt(0)!)).toBe(false);
});
