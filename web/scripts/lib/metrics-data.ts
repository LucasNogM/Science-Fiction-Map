// Loads data/ for the metrics of section 13: the corpus records as coded works, the control
// sample's light codings, the relations and the events. Only data/ is read, so the metrics come from
// the frozen records.

import fs from "node:fs";
import path from "node:path";

import { level } from "../../src/data/rules.ts";
import { Author, ControlEntry, Event, Relation, Work } from "../../src/data/schema.ts";
import { horizonUnknown } from "./ending.ts";
import type { CodedWork, ContextEvent, Link } from "./metrics.ts";

export type MetricsData = {
  works: CodedWork[];
  /** The control sample's distinct coded finalists that are not in the corpus. */
  control: CodedWork[];
  /** Every finalist entry, to tell which corpus works were finalists. */
  finalists: { work?: string; year: number; coded: boolean; key: string }[];
  relations: Link[];
  events: ContextEvent[];
  records: Work[];
};

/**
 * A book that reprints works of the corpus counts for the share of its pieces that are not in the
 * corpus, so that each text is counted once; with no count of pieces, it counts for half.
 */
export const reprintWeight = (w: Work) => (w.reprints ? (w.reprints.contents ? (w.reprints.contents - w.reprints.works.length) / w.reprints.contents : 0.5) : 1);

export function loadMetricsData(dataDir: string): MetricsData {
  const read = (file: string): unknown => JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
  const records = fs
    .readdirSync(path.join(dataDir, "works"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => Work.parse(read(path.join("works", n))))
    .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const authors = new Map(Author.array().parse(read("authors.json")).map((a) => [a.id, a]));
  const works: CodedWork[] = records.map((w) => ({
    id: w.id,
    year: w.year,
    ...(w.series ? { series: w.series.id, seriesPosition: w.series.position } : {}),
    novum: w.novum.map((n) => n.code),
    modes: w.novum.map((n) => n.mode),
    questions: w.questions.map(({ code, weight }) => ({ code, weight })),
    stance: { society: w.stance.society, novum: w.stance.novum, horizon: w.stance.horizon },
    // Set at assembly from the research; the pilot records, assembled earlier, are read from the note.
    ...(w.stance.horizonUnknown || horizonUnknown(w.stance.horizon, w.stance.note.en) ? { horizonUnknown: true } : {}),
    weight: reprintWeight(w),
    level: level(w.relevance),
    tradition: w.traditions[0]!,
    woman: [...w.authors, ...(w.editors ?? [])].some((id) => authors.get(id)?.gender === "woman"),
    movements: w.movements ?? [],
  }));

  // A finalist for both awards, or in two years, is one work: the first appearance stands for it.
  const entries = ControlEntry.array().parse(read("control-sample.json"));
  const keyOf = (e: ControlEntry) => `${e.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()}|${e.author.toLowerCase()}`;
  const control = new Map<string, CodedWork>();
  for (const e of [...entries].sort((a, b) => a.year - b.year)) {
    if (!e.coding || control.has(keyOf(e))) continue;
    control.set(keyOf(e), {
      id: `control:${keyOf(e)}`,
      year: e.year,
      novum: e.coding.novum,
      questions: e.coding.questions,
      stance: e.coding.stance,
      ...(e.coding.horizonUnknown ? { horizonUnknown: true } : {}),
    });
  }
  return {
    works,
    control: [...control.values()],
    finalists: entries.map((e) => ({ ...(e.work ? { work: e.work } : {}), year: e.year, coded: !!e.coding, key: keyOf(e) })),
    relations: Relation.array()
      .parse(read("relations.json"))
      .map((r) => ({ source: r.source, target: r.target, evidence: r.evidence })),
    events: Event.array()
      .parse(read("events.json"))
      .map((e) => ({ id: e.id, year: e.year, ...(e.novum ? { novum: e.novum } : {}), ...(e.anticipatedBy ? { anticipatedBy: e.anticipatedBy } : {}) })),
    records,
  };
}
