// Writes src/generated/app-data.json, the part of data/ the page embeds (see src/data/app-data.ts).
// Records are validated first; an invalid record stops the export.
//
// Covers are re-encoded from data/covers/<id>.webp as AVIF at quality 50 (docs/visual-system.md,
// "Budget"). Encoding takes a while, so each result is kept in %LOCALAPPDATA%\fc-dev\covers-avif,
// keyed by the bytes of its WebP, outside the OneDrive-synced project.
//
//   node scripts/export-app-data.ts

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import sharp from "sharp";

import type { AppAuthor, AppData, AppEra, AppEvent, AppLineage, AppSeries, AppWork, AppWorkSubgenre } from "../src/data/app-data.ts";
import { RELEVANCE_DIMENSIONS } from "../src/data/app-data.ts";
import { nameLang, titleLang } from "../src/data/lang.ts";
import { isPrecursor, isProvisional, level } from "../src/data/rules.ts";
import { Author, Codebook, Era, Event, Lineage, Relation, Series, Subgenre, Tradition, Work, type Source } from "../src/data/schema.ts";

const root = path.join(import.meta.dirname, "..", "..");
const dataDir = path.join(root, "data");
const outFile = path.join(import.meta.dirname, "..", "src", "generated", "app-data.json");
const localAppData = process.env.LOCALAPPDATA ?? path.join(os.homedir(), "AppData", "Local");
const coverCache = path.join(localAppData, "fc-dev", "covers-avif");
const AVIF = { quality: 50, effort: 4 };

const read = (file: string): unknown => JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
const readList = (file: string): unknown[] => (fs.existsSync(path.join(dataDir, file)) ? (read(file) as unknown[]) : []);

const codebook = Codebook.parse(read("codebook.json"));
const traditions = Tradition.array().parse(readList("traditions.json"));
const authors = Author.array().parse(readList("authors.json"));
const series = Series.array().parse(readList("series.json"));
const relations = Relation.array().parse(readList("relations.json"));
const lineages = Lineage.array().parse(readList("lineages.json"));
const eras = Era.array().parse(readList("eras.json"));
const subgenres = Subgenre.array().parse(readList("subgenres.json"));
const events = Event.array().parse(readList("events.json"));
const works = fs
  .readdirSync(path.join(dataDir, "works"))
  .filter((name) => name.endsWith(".json"))
  .map((name) => Work.parse(read(path.join("works", name))));

const authorById = new Map(authors.map((a) => [a.id, a]));
const seriesById = new Map(series.map((s) => [s.id, s]));

/**
 * Original names in Han characters alone, or in a script none of the author's works is written in,
 * need their language stated (docs/visual-system.md, "Titles and names in other scripts").
 */
const NAME_LANG: Record<string, string> = {
  "kazuo-ishiguro": "ja",
  "ken-liu": "zh-Hans",
  "halide-edib-ad-var": "ota",
};

const source = (s: Source) => ({ label: s.label, ...(s.url ? { url: s.url } : {}), ...(s.note ? { note: s.note } : {}) });

/**
 * A cover's caption from its fields, joined by commas: a name stands in every language; a text in
 * prose gives its translation, and a language it lacks is left out, so that the page shows the
 * English there, as with any text not yet translated.
 */
type CaptionPart = string | { en: string; es?: string; pt?: string } | undefined;
function caption(parts: CaptionPart[]): { en: string; es?: string; pt?: string } {
  const present = parts.filter((p): p is Exclude<CaptionPart, undefined> => p !== undefined && p !== "");
  const inLang = (lang: "en" | "es" | "pt") => {
    const texts = present.map((p) => (typeof p === "string" ? p : lang === "en" ? p.en : p[lang]));
    return texts.every((t) => t !== undefined) ? texts.join(", ") : undefined;
  };
  const en = inLang("en")!;
  // Names only: the same in every language.
  if (present.every((p) => typeof p === "string")) return { en };
  const es = inLang("es");
  const pt = inLang("pt");
  return { en, ...(es !== undefined ? { es } : {}), ...(pt !== undefined ? { pt } : {}) };
}

let encoded = 0;
async function avif(id: string, webp: Buffer): Promise<Buffer> {
  const key = crypto.createHash("sha1").update(webp).update(JSON.stringify(AVIF)).digest("hex").slice(0, 16);
  const cached = path.join(coverCache, `${id}-${key}.avif`);
  if (fs.existsSync(cached)) return fs.readFileSync(cached);
  const bytes = await sharp(webp).avif(AVIF).toBuffer();
  fs.mkdirSync(coverCache, { recursive: true });
  fs.writeFileSync(cached, bytes);
  encoded++;
  return bytes;
}

async function exportWork(work: Work): Promise<AppWork> {
  const coverFile = path.join(dataDir, "covers", `${work.id}.webp`);
  let cover: AppWork["cover"];
  if (work.cover && fs.existsSync(coverFile)) {
    const webp = fs.readFileSync(coverFile);
    const { width = 0, height = 0 } = await sharp(webp).metadata();
    const { edition } = work.cover;
    cover = {
      src: `data:image/avif;base64,${(await avif(work.id, webp)).toString("base64")}`,
      width,
      height,
      kind: work.cover.kind,
      firstEdition: work.cover.firstEdition,
      edition: caption([edition.publisher, edition.place, String(edition.year)]),
      ...(work.cover.credit ? { credit: caption([work.cover.credit]) } : {}),
      license: work.cover.license,
      ...(work.cover.source.url ? { sourceUrl: work.cover.source.url } : {}),
    };
  }
  const people = [...work.authors, ...(work.editors ?? [])];
  const lang = titleLang([work.titles.main, work.titles.first ?? ""].join(" "), work.language, work.country);
  const r = work.relevance;
  // The subgenres assigned by hand, then those that are a novum code the work carries.
  const workSubgenres: AppWorkSubgenre[] = [
    ...(work.subgenres ?? []).map((s) => ({
      id: s.id,
      evidence: s.evidence,
      ...(s.source ? { source: source(s.source) } : {}),
      ...(s.reason ? { reason: s.reason } : {}),
    })),
    ...subgenres.filter((s) => s.fromCode && work.novum.some((n) => n.code === s.fromCode)).map((s) => ({ id: s.id, evidence: "code" as const })),
  ];
  return {
    id: work.id,
    titles: work.titles,
    ...(lang ? { titleLang: lang } : {}),
    authors: work.authors,
    ...(work.editors?.length ? { editors: work.editors } : {}),
    ...(people.some((id) => authorById.get(id)?.gender === "woman") ? { woman: true as const } : {}),
    year: work.year,
    ...(work.circa ? { circa: true as const } : {}),
    ...(work.bookYear ? { bookYear: work.bookYear } : {}),
    ...(work.firstPartYear ? { firstPartYear: work.firstPartYear } : {}),
    ...(work.writtenYear ? { writtenYear: work.writtenYear } : {}),
    format: work.format,
    language: work.language,
    country: work.country,
    venue: work.venue,
    traditions: work.traditions,
    ...(work.movements?.length ? { movements: work.movements } : {}),
    ...(workSubgenres.length ? { subgenres: workSubgenres } : {}),
    level: level(r),
    provisional: isProvisional(work.year),
    precursor: isPrecursor(work.year),
    ...(work.boundary ? { boundary: work.boundary } : {}),
    ...(work.series ? { series: work.series } : {}),
    ...(work.reprints ? { reprints: work.reprints } : {}),
    relevance: {
      scores: RELEVANCE_DIMENSIONS.map((d) => r[d]),
      ...(r.levelOverride ? { override: r.levelOverride } : {}),
      justification: r.justification,
      sources: r.sources.map(source),
    },
    novum: work.novum,
    questions: work.questions,
    stance: work.stance,
    ...(work.extrapolation ? { extrapolation: work.extrapolation } : {}),
    ...(work.tension ? { tension: work.tension } : {}),
    ...(work.texts ? { texts: work.texts } : {}),
    ...(work.awards?.length ? { awards: work.awards } : {}),
    ...(cover ? { cover } : {}),
  };
}

// Only the people the page names: the authors and editors of the works.
const named = new Set(works.flatMap((w) => [...w.authors, ...(w.editors ?? [])]));
const worksBy = (id: string) => works.filter((w) => w.authors.includes(id) || w.editors?.includes(id));
const authorsOut: Record<string, AppAuthor> = {};
for (const a of authors) {
  if (!named.has(a.id)) continue;
  const lang = a.nameOriginal ? nameLang(a.nameOriginal, worksBy(a.id), NAME_LANG[a.id]) : undefined;
  authorsOut[a.id] = {
    name: a.name,
    ...(a.nameOriginal ? { nameOriginal: a.nameOriginal } : {}),
    ...(lang ? { nameLang: lang } : {}),
    ...(a.nameIn ? { nameIn: a.nameIn } : {}),
    ...(a.born ? { born: a.born } : {}),
    ...(a.died ? { died: a.died } : {}),
    ...(a.country ? { country: a.country } : {}),
    ...(a.note ? { note: a.note } : {}),
  };
}
const missing = [...named].filter((id) => !authorById.has(id));
if (missing.length) throw new Error(`authors missing from data/authors.json: ${missing.join(", ")}`);

const workIds = new Set(works.map((w) => w.id));
const seriesOut: Record<string, AppSeries> = {};
for (const s of series) if (works.some((w) => w.series?.id === s.id)) seriesOut[s.id] = { title: s.title, authors: s.authors, volumes: s.volumes };

const data: AppData = {
  codebookVersion: codebook.version,
  groups: codebook.groups.map((g) => ({ id: g.id, family: g.family, label: g.label })),
  codes: Object.fromEntries(codebook.codes.map((c) => [c.id, { family: c.family, group: c.group, label: c.label }])),
  traditions: Object.fromEntries(traditions.map((t) => [t.id, { name: t.name, scope: t.scope }])),
  subgenres: subgenres.map((s) => ({ ...s, sources: s.sources.map(source) })),
  authors: authorsOut,
  series: seriesOut,
  works: (await Promise.all(works.map(exportWork))).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id)),
  relations: relations.map(({ sources: _, ...r }) => r),
  lineages: lineages.map((l): AppLineage => l),
  eras: eras.map((e): AppEra => e).sort((a, b) => a.start - b.start || a.id.localeCompare(b.id)),
  events: events
    .map((e): AppEvent => ({ ...e, sources: e.sources.map(source) }))
    .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id)),
};

// Every id the page follows must lead somewhere.
const broken = [
  ...data.relations.flatMap((r) => [r.source, r.target]),
  ...data.lineages.flatMap((l) => l.steps.map((s) => s.work)),
  ...data.events.flatMap((e) => e.anticipatedBy ?? []),
  ...data.works.flatMap((w) => w.reprints?.works ?? []),
].filter((id) => !workIds.has(id));
if (broken.length) throw new Error(`ids with no work: ${[...new Set(broken)].join(", ")}`);
const seriesMissing = data.works.filter((w) => w.series && !seriesById.has(w.series.id)).map((w) => w.id);
if (seriesMissing.length) throw new Error(`works in a series missing from data/series.json: ${seriesMissing.join(", ")}`);

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(data)}\n`);
const coverBytes = data.works.reduce((sum, w) => sum + (w.cover?.src.length ?? 0), 0);
const mb = (n: number) => (n / 1048576).toFixed(2);
console.log(
  `export-app-data: ${data.works.length} works (${data.works.filter((w) => w.cover).length} with covers, ${encoded} encoded now), ` +
    `${Object.keys(data.authors).length} authors, ${data.relations.length} relations, ${data.lineages.length} lineages, ` +
    `${data.eras.length} eras and movements, ${data.events.length} events; ${mb(fs.statSync(outFile).size)} MB ` +
    `(covers ${mb(coverBytes)} MB as base64)`,
);
