// Merges two independent codings and the adjudicator's own coding into one final coding per work
// (docs/protocol.md, section 12). Rules:
//   - a code is kept when at least two of the three codings have it, or when only the
//     adjudicator has it and the code did not exist, or was narrower, in the version the coders
//     used;
//   - mode: the majority, the adjudicator breaking ties;
//   - question weight: the median of three, the lower of two;
//   - stance: the median of the three codings; ambivalent by majority;
//   - relevance (scored by the two coders only): equal scores stand, otherwise the lower one;
//   - Gate 1 and boundary kind by majority, the adjudicator breaking ties.
// The reviewer's decisions at the gate, if given, are applied last and override all of these.
//
//   node scripts/adjudicate.ts <coder-a.json> <coder-b.json> <adjudicator.json> <out.json> [reviewer.json]

import fs from "node:fs";
import path from "node:path";

import { z } from "zod";

import { Boundary, Codebook, CodebookVersion, Id, NovumMode, StanceValue } from "../src/data/schema.ts";
import { CodingFile, RELEVANCE_DIMENSIONS, STANCE_AXES, type CodingEntry } from "./lib/coding.ts";

/** Ids renamed between codebook versions: old id → current id. */
const RENAMED: Record<string, string> = {
  "alien-artifacts-megastructures": "artifacts-megastructures",
  "lost-worlds": "unexplored-earth",
  "social-control-technology": "social-engineering",
};

/** Codes the coders' version lacked, so only the adjudicator could have used them. */
const NEW_IN_CURRENT = new Set([
  "unexplored-earth",
  "environmental-engineering",
  "justice-vengeance",
  "collective-response",
  "reality-illusion",
]);

/**
 * Codes whose definitions the current version widened, so the coders could not have applied them
 * to the cases now covered. Like new codes, they are kept when only the adjudicator has them.
 */
const WIDENED_IN_CURRENT = new Set([
  "artifacts-megastructures",
  "time-travel",
  "psi-powers",
  "genetic-engineering",
  "biological-alteration",
  "extraordinary-invention",
  "art-culture",
]);

const AdjudicatorFile = z.strictObject({
  coder: z.string(),
  codebookVersion: CodebookVersion,
  works: z.array(
    z.strictObject({
      id: Id,
      gate1: z.enum(["in", "boundary", "out"]),
      boundaryKind: Boundary.nullable(),
      novum: z.array(z.strictObject({ code: Id, mode: NovumMode })),
      questions: z.array(z.strictObject({ code: Id, weight: z.int().min(1).max(3) })),
      stance: z.strictObject({ society: StanceValue, novum: StanceValue, horizon: StanceValue, ambivalent: z.boolean() }),
      // From phase 4 on the adjudicator writes a full coder's file.
      proposals: z.array(z.string()).optional(),
      notes: z.string().optional(),
    }),
  ),
});
type Partial = z.infer<typeof AdjudicatorFile>["works"][number];

/** Changes the reviewer made at the gate: each replaces the listed parts of a work's coding. */
const ReviewerFile = z.strictObject({
  reviewer: z.string(),
  changes: z.array(
    z.strictObject({
      id: Id,
      novum: z.array(z.strictObject({ code: Id, mode: NovumMode })).optional(),
      questions: z.array(z.strictObject({ code: Id, weight: z.int().min(1).max(3) })).optional(),
      stance: z
        .strictObject({ society: StanceValue, novum: StanceValue, horizon: StanceValue, ambivalent: z.boolean() })
        .optional(),
      reason: z.string().min(1),
    }),
  ),
});

const [fileA, fileB, fileC, out, fileReviewer] = process.argv.slice(2);
if (!fileA || !fileB || !fileC || !out) {
  console.error("usage: node scripts/adjudicate.ts <coder-a.json> <coder-b.json> <adjudicator.json> <out.json> [reviewer.json]");
  process.exit(1);
}

const read = (file: string) => JSON.parse(fs.readFileSync(file, "utf8"));
const root = path.join(import.meta.dirname, "..", "..");
const codebook = Codebook.parse(read(path.join(root, "data", "codebook.json")));
const known = new Set(codebook.codes.map((c) => c.id));
const rename = (id: string) => RENAMED[id] ?? id;

const a = CodingFile.parse(read(fileA));
const b = CodingFile.parse(read(fileB));
const c = AdjudicatorFile.parse(read(fileC));
// In the pilot the coders worked with an older codebook than the adjudicator; only then can a code
// that the adjudicator alone used be one the coders could not have chosen.
const codersOlder = a.codebookVersion !== codebook.version || b.codebookVersion !== codebook.version;
const index = <T extends { id: string }>(works: T[]) => new Map(works.map((w) => [w.id, w]));
const worksA = index(a.works);
const worksB = index(b.works);
const worksC = index(c.works);

const median = (values: number[]) => {
  const sorted = [...values].sort((x, y) => x - y);
  return sorted.length % 2 ? sorted[(sorted.length - 1) / 2]! : sorted[sorted.length / 2 - 1]!;
};
const majority = <T>(values: T[], tieBreak: T): T => {
  const counts = new Map<T, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const top = Math.max(...counts.values());
  const leaders = [...counts].filter(([, n]) => n === top).map(([v]) => v);
  return leaders.length === 1 ? leaders[0]! : tieBreak;
};

type Coding = Pick<CodingEntry, "novum" | "questions" | "stance" | "gate1" | "boundaryKind">;
const normalize = (coding: Coding): Coding => ({
  ...coding,
  novum: coding.novum.map((n) => ({ ...n, code: rename(n.code) })),
  questions: coding.questions.map((q) => ({ ...q, code: rename(q.code) })),
});

const finalWorks: CodingEntry[] = [];
for (const id of [...worksC.keys()]) {
  const ea = worksA.get(id);
  const eb = worksB.get(id);
  const ec = worksC.get(id)!;
  if (!ea || !eb) throw new Error(`${id} is missing from a coder's file`);
  const [ca, cb, cc] = [normalize(ea), normalize(eb), normalize(ec as Partial)];
  const codings = [
    { name: "A", coding: ca },
    { name: "B", coding: cb },
    { name: "C", coding: cc },
  ];
  const decisions: string[] = [];

  const pick = <T extends { code: string }>(family: "novum" | "questions", limit: number, weightOf?: (items: T[]) => number) => {
    const candidates = new Map<string, { who: string[]; items: T[]; ranks: number[] }>();
    for (const { name, coding } of codings) {
      (coding[family] as unknown as T[]).forEach((item, rank) => {
        const entry = candidates.get(item.code) ?? { who: [], items: [], ranks: [] };
        entry.who.push(name);
        entry.items.push(item);
        entry.ranks.push(rank);
        candidates.set(item.code, entry);
      });
    }
    const kept = [...candidates].filter(([code, { who }]) => {
      const onlyAdjudicatorCould = codersOlder && (NEW_IN_CURRENT.has(code) || WIDENED_IN_CURRENT.has(code));
      const keep = who.length >= 2 || (who.length === 1 && who[0] === "C" && onlyAdjudicatorCould);
      if (who.length < 3) decisions.push(`${keep ? "kept" : "dropped"} ${code} (${who.join(", ")})`);
      return keep;
    });
    // Over the limit, the least important go first: by weight when there is one, then by support.
    kept.sort(
      ([, x], [, y]) =>
        (weightOf ? weightOf(y.items) - weightOf(x.items) : 0) ||
        y.who.length - x.who.length ||
        median(x.ranks) - median(y.ranks),
    );
    for (const [code] of kept.slice(limit)) decisions.push(`dropped ${code} (over the limit of ${limit})`);
    return kept.slice(0, limit);
  };

  const novum = pick<{ code: string; mode: CodingEntry["novum"][number]["mode"] }>("novum", 3)
    .map(([code, { items, who }]) => {
      const fromC = items[who.indexOf("C")];
      return { code, mode: majority(items.map((i) => i.mode), fromC?.mode ?? items[0]!.mode) };
    })
    .sort((x, y) => {
      const rank = (code: string) => median(codings.map(({ coding }) => coding.novum.findIndex((n) => n.code === code)).filter((r) => r >= 0));
      return rank(x.code) - rank(y.code);
    });

  const weightOf = (items: { weight: number }[]) =>
    items.length === 2 ? Math.min(...items.map((i) => i.weight)) : median(items.map((i) => i.weight));
  const questions = pick<{ code: string; weight: number }>("questions", 6, weightOf).map(([code, { items }]) => ({
    code,
    weight: weightOf(items),
    support: items.length,
    total: items.reduce((sum, i) => sum + i.weight, 0),
  }));
  const central = questions.filter((q) => q.weight === 3);
  if (central.length === 0 && questions.length) {
    const top = [...questions].sort((x, y) => y.total - x.total)[0]!;
    top.weight = 3;
    decisions.push(`raised ${top.code} to weight 3 so the work has a central question`);
  } else if (central.length > 2) {
    for (const q of [...central].sort((x, y) => y.support - x.support || y.total - x.total).slice(2)) {
      q.weight = 2;
      decisions.push(`lowered ${q.code} to weight 2 (at most two central questions)`);
    }
  }

  const stance = Object.fromEntries(
    STANCE_AXES.map((axis) => [axis, median(codings.map(({ coding }) => coding.stance[axis]))]),
  ) as Record<(typeof STANCE_AXES)[number], number>;
  const ambivalent = majority(codings.map(({ coding }) => coding.stance.ambivalent), cc.stance.ambivalent);

  const relevance =
    ea.relevance && eb.relevance
      ? (Object.fromEntries(
          RELEVANCE_DIMENSIONS.map((dimension) => [dimension, Math.min(ea.relevance![dimension], eb.relevance![dimension])]),
        ) as NonNullable<CodingEntry["relevance"]>)
      : undefined;

  const gate1 = majority(codings.map(({ coding }) => coding.gate1), cc.gate1);
  const boundaryKind =
    gate1 === "boundary"
      ? majority(
          codings.filter(({ coding }) => coding.gate1 === "boundary").map(({ coding }) => coding.boundaryKind),
          cc.boundaryKind,
        )
      : null;
  if (new Set(codings.map(({ coding }) => coding.gate1)).size > 1) {
    decisions.push(`Gate 1 ${gate1}${boundaryKind ? ` (${boundaryKind})` : ""} by majority`);
  }

  for (const code of [...novum.map((n) => n.code), ...questions.map((q) => q.code)]) {
    if (!known.has(code)) throw new Error(`${id}: ${code} is not in codebook ${codebook.version}`);
  }

  finalWorks.push({
    id,
    gate1,
    boundaryKind,
    novum,
    questions: [...questions]
      .sort((x, y) => y.weight - x.weight || y.support - x.support)
      .map(({ code, weight }) => ({ code, weight })),
    stance: { ...stance, ambivalent },
    ...(relevance ? { relevance } : {}),
    proposals: [],
    notes: decisions.join("; "),
  });
}

if (fileReviewer) {
  const review = ReviewerFile.parse(read(fileReviewer));
  for (const change of review.changes) {
    const work = finalWorks.find((w) => w.id === change.id);
    if (!work) throw new Error(`reviewer: unknown work ${change.id}`);
    const changed = (["novum", "questions", "stance"] as const).filter((part) => change[part]);
    for (const part of changed) Object.assign(work, { [part]: change[part] });
    for (const code of [...work.novum.map((n) => n.code), ...work.questions.map((q) => q.code)]) {
      if (!known.has(code)) throw new Error(`reviewer: ${change.id}: ${code} is not in codebook ${codebook.version}`);
    }
    work.notes = [work.notes, `${changed.join(" and ")} set at review: ${change.reason}`].filter(Boolean).join("; ");
  }
}

const result = CodingFile.parse({ coder: "final (adjudicated)", codebookVersion: codebook.version, works: finalWorks });
fs.writeFileSync(out, `${JSON.stringify(result, null, 2)}\n`);
const changed = finalWorks.filter((w) => w.notes).length;
console.log(`adjudicate: ${out} (${finalWorks.length} works, ${changed} with decisions)`);
