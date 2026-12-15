// The recheck of existing records against a new major version of the codebook (protocol, section
// 6): review/records/recheck/<list>.json, written by the agents of the recheck brief. A changed
// record gets the complete revised lists of novum and question codes; an entry the recheck kept
// keeps its text from the record, unless it is a question whose weight changed and whose note was
// rewritten to match.

import fs from "node:fs";
import path from "node:path";

import { z } from "zod";

import { CodebookVersion, Id, NovumMode, type Codebook, type Work } from "../../src/data/schema.ts";

const Text = z.strictObject({ en: z.string().min(1) });

export const RecheckEntry = z.strictObject({
  id: Id,
  changed: z.boolean(),
  novum: z.array(z.strictObject({ code: Id, mode: NovumMode, description: Text })).min(1).max(3).optional(),
  questions: z
    .array(z.strictObject({ code: Id, weight: z.int().min(1).max(3), note: Text.nullable().optional() }))
    .min(1)
    .max(6)
    .optional(),
  reason: z.string().min(1),
});
export type RecheckEntry = z.infer<typeof RecheckEntry>;

export const RecheckFile = z.strictObject({
  list: z.string().min(1),
  codebookVersion: CodebookVersion,
  works: z.array(RecheckEntry),
});

/** Every recheck entry in review/records/recheck, by work id, with the codebook version it targets. */
export function loadRechecks(root: string): Map<string, { entry: RecheckEntry; version: string }> {
  const dir = path.join(root, "review", "records", "recheck");
  const out = new Map<string, { entry: RecheckEntry; version: string }>();
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".json")).sort()) {
    const file = RecheckFile.parse(JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")));
    for (const entry of file.works) out.set(entry.id, { entry, version: file.codebookVersion });
  }
  return out;
}

/**
 * Applies a recheck entry to a record and moves it to the given codebook version. Returns the
 * revised record and a line per change; throws on a code the codebook does not have, a new entry
 * without its sentence, or broken weight limits.
 */
export function applyRecheck(work: Work, entry: RecheckEntry, codebook: Codebook): { work: Work; changes: string[] } {
  const family = new Map(codebook.codes.map((c) => [c.id, c.family]));
  const light = work.texts === undefined;
  const changes: string[] = [];
  if (!entry.changed) return { work: { ...work, codebookVersion: codebook.version }, changes };
  if (!entry.novum || !entry.questions) throw new Error(`${work.id}: a changed record needs both lists`);

  const oldNovum = new Map(work.novum.map((n) => [n.code, n]));
  const novum = entry.novum.map((n) => {
    if (family.get(n.code) !== "novum") throw new Error(`${work.id}: "${n.code}" is not a novum code of codebook ${codebook.version}`);
    const old = oldNovum.get(n.code);
    if (!old) changes.push(`+${n.code} (${n.mode})`);
    else if (old.mode !== n.mode) changes.push(`${n.code} mode ${old.mode} → ${n.mode}`);
    return { code: n.code, mode: n.mode, description: old?.description ?? n.description };
  });
  for (const code of oldNovum.keys()) if (!novum.some((n) => n.code === code)) changes.push(`−${code}`);

  const oldQuestions = new Map(work.questions.map((q) => [q.code, q]));
  const questions = entry.questions.map((q) => {
    if (family.get(q.code) !== "question") throw new Error(`${work.id}: "${q.code}" is not a question code of codebook ${codebook.version}`);
    const old = oldQuestions.get(q.code);
    if (!old) changes.push(`+${q.code} ${q.weight}`);
    else if (old.weight !== q.weight) changes.push(`${q.code} ${old.weight} → ${q.weight}`);
    if (light) return { code: q.code, weight: q.weight };
    // A reweighted question may bring a note rewritten for its new weight.
    const rewritten = old && old.weight !== q.weight && q.note && q.note.en !== old.note?.en;
    if (rewritten) changes.push(`${q.code} note rewritten`);
    const note = rewritten ? q.note! : (old?.note ?? q.note ?? undefined);
    if (!note) throw new Error(`${work.id}: the new question "${q.code}" of a full record needs a note`);
    return { code: q.code, weight: q.weight, note };
  });
  for (const code of oldQuestions.keys()) if (!questions.some((q) => q.code === code)) changes.push(`−${code}`);

  const central = questions.filter((q) => q.weight === 3).length;
  if (central < 1 || central > 2) throw new Error(`${work.id}: ${central} questions at weight 3; the protocol allows one or two`);
  return { work: { ...work, codebookVersion: codebook.version, novum, questions }, changes };
}
