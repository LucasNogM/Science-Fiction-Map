// The lanes of the timeline: by novum group (the group of the work's main novum) or, with
// `by=tradition`, by the region of its primary tradition. Twenty traditions would make twenty thin
// lanes, so they are drawn in seven regions, which take the groups' inks in turn.

import type { AppWork } from "../../data/app-data.ts";
import { DATA, GROUP_INK, mainGroup, NOVUM_GROUPS } from "../../data/store.ts";
import { localize, untranslated, type Lang } from "../../i18n.ts";
import type { ColourBy } from "../../state/address.ts";

/** `untr`: the name is still in English on a page in another language. */
export type Band = { id: string; name: string; short: string; ink: string; untr: boolean };

/** The regions, each with its name and its short name for narrow columns, in each language. */
const REGIONS: { id: string; name: Record<Lang, string>; short: Record<Lang, string>; traditions: string[] }[] = [
  { id: "anglophone", name: { en: "Anglophone", es: "Anglófona", pt: "Anglófona" }, short: { en: "Anglo", es: "Anglo", pt: "Anglo" }, traditions: ["anglophone"] },
  {
    id: "western-europe",
    name: { en: "Western Europe", es: "Europa Occidental", pt: "Europa Ocidental" },
    short: { en: "W. Eur.", es: "Eur. Occ.", pt: "Eur. Oc." },
    traditions: ["classical", "francophone", "germanophone", "italian", "iberian", "nordic"],
  },
  {
    id: "eastern-europe",
    name: { en: "Russia and Eastern Europe", es: "Rusia y Europa del Este", pt: "Rússia e Europa Oriental" },
    short: { en: "E. Eur.", es: "Eur. Este", pt: "Eur. Or." },
    traditions: ["russian-soviet", "central-eastern-european"],
  },
  { id: "east-asia", name: { en: "East Asia", es: "Asia Oriental", pt: "Leste Asiático" }, short: { en: "E. Asia", es: "As. Or.", pt: "L. Asiát." }, traditions: ["chinese", "japanese", "korean"] },
  { id: "latin-america", name: { en: "Latin America", es: "América Latina", pt: "América Latina" }, short: { en: "Lat. Am.", es: "Am. Lat.", pt: "Am. Lat." }, traditions: ["latin-american", "brazilian"] },
  {
    id: "south-asia",
    name: { en: "South and Southeast Asia", es: "Sur y Sudeste de Asia", pt: "Sul e Sudeste Asiático" },
    short: { en: "S. Asia", es: "As. Sur", pt: "S. Asiát." },
    traditions: ["south-asian", "southeast-asian"],
  },
  {
    id: "africa-middle-east",
    name: { en: "Africa, the Middle East and others", es: "África, Oriente Medio y otras", pt: "África, Oriente Médio e outras" },
    short: { en: "Afr./ME", es: "Áfr./OM", pt: "Áfr./OM" },
    traditions: ["african", "arabic", "middle-eastern", "other"],
  },
];

const REGION_OF = new Map(REGIONS.flatMap((r) => r.traditions.map((t) => [t, r.id] as const)));
const INKS = Object.values(GROUP_INK);

/** Short group names for the phone's narrow columns. */
const GROUP_SHORT: Record<string, Record<Lang, string>> = {
  "minds-machines": { en: "Minds", es: "Mentes", pt: "Mentes" },
  "life-body": { en: "Life", es: "Vida", pt: "Vida" },
  "space-contact": { en: "Space", es: "Espacio", pt: "Espaço" },
  "time-reality": { en: "Time", es: "Tiempo", pt: "Tempo" },
  "social-orders": { en: "Society", es: "Sociedad", pt: "Ordens" },
  catastrophe: { en: "Collapse", es: "Colapso", pt: "Colapso" },
  "other-novum": { en: "Other", es: "Otros", pt: "Outros" },
};

export function bands(by: ColourBy, lang: Lang): Band[] {
  if (by === "tradition")
    return REGIONS.map((r, i) => ({ id: r.id, name: r.name[lang], short: r.short[lang], ink: INKS[i % INKS.length]!, untr: false }));
  return NOVUM_GROUPS.map((g) => ({ id: g.id, name: localize(g.label, lang), short: GROUP_SHORT[g.id]?.[lang] ?? g.id, ink: GROUP_INK[g.id] ?? "#b3bfcb", untr: untranslated(g.label, lang) }));
}

export function bandOf(w: AppWork, by: ColourBy): string {
  return by === "tradition" ? (REGION_OF.get(w.traditions[0] ?? "") ?? "africa-middle-east") : mainGroup(w);
}

/** Every tradition of the data is in a region; a new one goes to the last, so nothing is lost. */
export const UNPLACED_TRADITIONS = Object.keys(DATA.traditions).filter((t) => !REGION_OF.has(t));
