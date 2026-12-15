// Assembles the phase-5 data from the working files:
//   - data/relations.json: the pilot's relations (review/relations/pilot-relations.json), plus the verified pairs
//     (review/relations/verified) and the directed searches from the core works
//     (review/relations/core-search) and the context works (review/relations/context-search); one
//     relation per pair of works;
//   - data/eras.json: the eras and movements of review/context/eras, less those marked to drop;
//   - review/context/movements.json: each work's movements, from the members the sources name,
//     read by scripts/assemble-works.ts;
//   - data/events.json: the events of review/context/events, with the works that anticipated them;
//   - data/lineages.json: the lineages of review/context/lineages, their steps in chronological order.
// Every entry is checked against the schema and the rules of the protocol (sections 8 and 9);
// anything that fails is reported and left out. The coordinator's decisions on what the agents
// delivered are in review/context/curation.json, applied here with their reasons:
//   - relations: { "<source>--<target>": { "drop": "<reason>" } or { "reason": "...", and any of "type",
//     "evidence", "strength", "description", "addSources", "source", "target" } }, the last two to
//     move a relation (to a series' first volume, say);
//   - eras: { "<id>": { "drop": "<reason>" } or { "dropMembers": [...], "reason": "..." } };
//   - events: { "<id>": { "drop": "<reason>" } or { "dropAnticipations": [...], "reason": "..." } };
//   - lineages: { "<id>": { "reason": "...", and any of "dropSteps": [...], "texts": { "<work>": "..." },
//     "summary": "..." } }.
//
//   node scripts/assemble-context.ts

import fs from "node:fs";
import path from "node:path";

import { Era, Event, Lineage, Relation, Work, type Source } from "../src/data/schema.ts";
import { lineageSpoilers } from "./lib/spoilers.ts";

const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file: string, data: unknown) => fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
const jsonFiles = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(".json")).sort() : []);
const report: string[] = [];

type Curation = {
  relations?: Record<string, { drop?: string; reason?: string; addSources?: RawSource[] } & Partial<Pick<RawRelation, "type" | "evidence" | "strength" | "source" | "target" | "description">>>;
  eras?: Record<string, { drop?: string; dropMembers?: string[]; reason?: string }>;
  events?: Record<string, { drop?: string; dropAnticipations?: string[]; reason?: string }>;
  lineages?: Record<string, { dropSteps?: string[]; texts?: Record<string, string>; summary?: string; reason?: string }>;
};
const curationFile = path.join(root, "review", "context", "curation.json");
const curation = (fs.existsSync(curationFile) ? read(curationFile) : {}) as Curation;

const works = new Map(
  fs
    .readdirSync(path.join(root, "data", "works"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => Work.parse(read(path.join(root, "data", "works", n))))
    .map((w) => [w.id, w]),
);

/** Sources from the working files: a null or missing URL is left out. */
type RawSource = { label?: string; url?: string | null; note?: string | null };
const sources = (list: RawSource[] | undefined): Source[] =>
  (list ?? [])
    .filter((s) => s.label)
    .map((s) => ({ label: s.label!, ...(s.url ? { url: s.url } : {}), ...(s.note ? { note: s.note } : {}) }));

// --- Relations ------------------------------------------------------------------------------------

type RawRelation = { source: string; target: string; type: string; evidence: string; strength: number; description: string; sources?: RawSource[] };
// The pilot's relations (phase 2) are the starting point; data/relations.json is this script's output.
const relations = Relation.array().parse(read(path.join(root, "review", "relations", "pilot-relations.json")));
const pilotCount = relations.length;
const pairKey = (a: string, b: string) => [a, b].sort().join("|");
const byPair = new Map(relations.map((r) => [pairKey(r.source, r.target), r]));

function addRelation(raw: RawRelation, from: string) {
  const decision = curation.relations?.[`${raw.source}--${raw.target}`];
  if (decision?.drop) return report.push(`${from}: dropped by curation (${decision.drop})`);
  const { type = raw.type, evidence = raw.evidence, strength = raw.strength, source = raw.source, target = raw.target, description = raw.description } = decision ?? {};
  raw = { ...raw, type, evidence, strength, source, target, description, sources: [...(raw.sources ?? []), ...(decision?.addSources ?? [])] };
  const relation = Relation.safeParse({
    source: raw.source,
    target: raw.target,
    type: raw.type,
    evidence: raw.evidence,
    strength: raw.strength,
    description: { en: String(raw.description ?? "").trim() },
    sources: sources(raw.sources),
  });
  if (!relation.success) return report.push(`${from}: schema: ${relation.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
  const r = relation.data;
  const [s, t] = [works.get(r.source), works.get(r.target)];
  if (!s || !t) return report.push(`${from}: ${!s ? r.source : r.target} is not in the corpus`);
  if (s.year > t.year) return report.push(`${from}: points back in time (${r.source} ${s.year} > ${r.target} ${t.year})`);
  if (s.series && s.series.id === t.series?.id) return report.push(`${from}: inside the series ${s.series.id}`);
  if (r.evidence === "documented" && !r.sources?.length) return report.push(`${from}: documented without a source`);
  if (r.evidence === "contested" && (r.sources?.length ?? 0) < 2) return report.push(`${from}: contested with fewer than two sources`);
  const key = pairKey(r.source, r.target);
  if (byPair.has(key)) return report.push(`${from}: pair already recorded (${byPair.get(key)!.source} -> ${byPair.get(key)!.target}), kept the first`);
  byPair.set(key, r);
  relations.push(r);
}

let dropped = 0;
for (const n of jsonFiles(path.join(root, "review", "relations", "verified"))) {
  const file = read(path.join(root, "review", "relations", "verified", n)) as { decision: string; relation: RawRelation | null };
  if (file.decision !== "keep" || !file.relation) {
    dropped++;
    continue;
  }
  addRelation(file.relation, `verified/${n}`);
}
const verifiedCount = relations.length - pilotCount;
const searchCounts: number[] = [];
for (const dir of ["core-search", "context-search"]) {
  const before = relations.length;
  for (const n of jsonFiles(path.join(root, "review", "relations", dir))) {
    const file = read(path.join(root, "review", "relations", dir, n)) as { relations: RawRelation[] };
    file.relations.forEach((r, i) => addRelation(r, `${dir}/${n}#${i}`));
  }
  searchCounts.push(relations.length - before);
}
relations.sort((a, b) => works.get(a.source)!.year - works.get(b.source)!.year || a.source.localeCompare(b.source) || a.target.localeCompare(b.target));
write(path.join(root, "data", "relations.json"), relations);

// --- Eras and movements ---------------------------------------------------------------------------

type RawEra = {
  id: string;
  kind: string;
  name: string;
  start: number;
  end?: number | null;
  traditions?: string[] | null;
  description: string;
  members?: { work: string }[];
  drop?: boolean;
};
const eras: Era[] = [];
const movements = new Map<string, string[]>();
for (const n of jsonFiles(path.join(root, "review", "context", "eras"))) {
  const raw = read(path.join(root, "review", "context", "eras", n)) as RawEra;
  const decision = curation.eras?.[raw.id];
  if (raw.drop || decision?.drop) {
    report.push(`eras/${n}: dropped${decision?.drop ? ` by curation (${decision.drop})` : ""}`);
    continue;
  }
  if (decision?.dropMembers) raw.members = (raw.members ?? []).filter((m) => !decision.dropMembers!.includes(m.work));
  const traditions = (raw.traditions ?? []).filter((t) => t !== "all" && t !== "others");
  const era = Era.safeParse({
    id: raw.id,
    kind: raw.kind,
    name: { en: raw.name },
    start: raw.start,
    ...(raw.end ? { end: raw.end } : {}),
    description: { en: raw.description.trim() },
    ...(traditions.length ? { traditions } : {}),
  });
  if (!era.success) {
    report.push(`eras/${n}: schema: ${era.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    continue;
  }
  eras.push(era.data);
  if (era.data.kind !== "movement") continue;
  for (const m of raw.members ?? []) {
    if (!works.has(m.work)) {
      report.push(`eras/${n}: member ${m.work} is not in the corpus`);
      continue;
    }
    movements.set(m.work, [...new Set([...(movements.get(m.work) ?? []), era.data.id])]);
  }
}
eras.sort((a, b) => (a.kind === b.kind ? a.start - b.start || a.id.localeCompare(b.id) : a.kind === "era" ? -1 : 1));
write(path.join(root, "data", "eras.json"), eras);
write(path.join(root, "review", "context", "movements.json"), Object.fromEntries([...movements.entries()].sort()));

// --- Events -----------------------------------------------------------------------------------------

type RawEvent = {
  id: string;
  year: number;
  category: string;
  label: string;
  description?: string | null;
  novum?: string[];
  anticipatedBy?: { work: string; source?: RawSource }[];
  sources?: RawSource[];
};
const events: Event[] = [];
const eventIds = new Set<string>();
for (const n of jsonFiles(path.join(root, "review", "context", "events"))) {
  const file = read(path.join(root, "review", "context", "events", n)) as { events: RawEvent[] };
  for (const raw of file.events) {
    if (eventIds.has(raw.id)) {
      report.push(`events/${n}: ${raw.id} is a duplicate id, left out`);
      continue;
    }
    const decision = curation.events?.[raw.id];
    if (decision?.drop) {
      report.push(`events/${n}: ${raw.id} dropped by curation (${decision.drop})`);
      continue;
    }
    const anticipated = (raw.anticipatedBy ?? []).filter((a) => !decision?.dropAnticipations?.includes(a.work)).filter((a) => {
      const w = works.get(a.work);
      if (!w) report.push(`events/${n}: ${raw.id}: ${a.work} is not in the corpus`);
      else if (w.year > raw.year) report.push(`events/${n}: ${raw.id}: ${a.work} (${w.year}) is later than the event (${raw.year})`);
      return w && w.year <= raw.year;
    });
    const event = Event.safeParse({
      id: raw.id,
      year: raw.year,
      category: raw.category,
      label: { en: raw.label },
      ...(raw.description ? { description: { en: raw.description } } : {}),
      ...(raw.novum?.length ? { novum: raw.novum } : {}),
      ...(anticipated.length ? { anticipatedBy: [...new Set(anticipated.map((a) => a.work))] } : {}),
      sources: [...sources(raw.sources), ...sources(anticipated.map((a) => a.source).filter((s): s is RawSource => !!s))],
    });
    if (!event.success) {
      report.push(`events/${n}: ${raw.id}: schema: ${event.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
      continue;
    }
    eventIds.add(raw.id);
    events.push(event.data);
  }
}
events.sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
write(path.join(root, "data", "events.json"), events);

// --- Lineages ---------------------------------------------------------------------------------------

type RawLineage = { id: string; title: string; summary: string; steps: { work: string; text: string }[] };
const lineages: Lineage[] = [];
// The texts that tell how a work ends, read in review/context/lineage-spoilers (phase 8.4).
const spoilers = lineageSpoilers(root);
for (const n of jsonFiles(path.join(root, "review", "context", "lineages"))) {
  const raw = read(path.join(root, "review", "context", "lineages", n)) as RawLineage;
  const decision = curation.lineages?.[raw.id];
  const steps = raw.steps
    .filter((s) => !decision?.dropSteps?.includes(s.work))
    .filter((s) => {
      if (!works.has(s.work)) report.push(`lineages/${n}: ${s.work} is not in the corpus`);
      return works.has(s.work);
    });
  // A stable sort: steps of the same year keep the order the agent gave them.
  const ordered = [...steps].sort((a, b) => works.get(a.work)!.year - works.get(b.work)!.year);
  if (ordered.some((s, i) => s !== steps[i])) report.push(`lineages/${n}: steps put back in chronological order`);
  const told = spoilers.get(raw.id);
  const lineage = Lineage.safeParse({
    id: raw.id,
    title: { en: raw.title },
    summary: { en: (decision?.summary ?? raw.summary).trim() },
    ...(told?.summary ? { summarySpoiler: true } : {}),
    steps: ordered.map((s) => ({ work: s.work, text: { en: (decision?.texts?.[s.work] ?? s.text).trim() }, ...(told?.steps.get(s.work) ? { spoiler: true } : {}) })),
  });
  if (!lineage.success) {
    report.push(`lineages/${n}: schema: ${lineage.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    continue;
  }
  lineages.push(lineage.data);
}
write(path.join(root, "data", "lineages.json"), lineages);

for (const line of report) console.log(`assemble-context: ${line}`);
console.log(
  `assemble-context: ${relations.length} relations (${pilotCount} earlier, ${verifiedCount} verified pairs, ${searchCounts[0]} from the core search, ${searchCounts[1]} from the context search; ${dropped} pairs dropped); ` +
    `${eras.filter((e) => e.kind === "era").length} eras and ${eras.filter((e) => e.kind === "movement").length} movements (${movements.size} works in a movement); ${events.length} events; ` +
    `${lineages.length} lineages (${lineages.reduce((sum, l) => sum + l.steps.length, 0)} steps)`,
);
