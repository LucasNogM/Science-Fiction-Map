// Assembles the subgenres of the works (phase 8, stage 8.0b) from the coders' results in
// review/subgenres/results/sg-NN.json (see review/subgenres/brief.md). Each assignment is checked
// against data/subgenres.json and the schema: an unknown or derived subgenre, a named one without
// its source, an inferred one without its reason, a repeat or a fourth one is reported and left out.
// The coordinator's decisions are in review/subgenres/curation.json, applied with their reasons:
//   { "<work>": { "set": [<assignment>...], "reason": "..." } } replaces the work's subgenres;
//   { "<work>": { "add": [<assignment>...], "reason": "..." } } adds to them;
//   { "<work>": { "drop": ["<subgenre>"...], "reason": "..." } } removes some;
//   { "_retired": { "<subgenre>": "<reason>" } } takes out a subgenre dropped from the list after
//   the coders used it, from every work.
// Writes review/subgenres/subgenres.json (read by scripts/assemble-works.ts) and the subgenres of
// each record in data/works, after its movements.
//
//   node scripts/assemble-subgenres.ts

import fs from "node:fs";
import path from "node:path";

import { Subgenre, Work, WorkSubgenre } from "../src/data/schema.ts";

const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const dir = path.join(root, "review", "subgenres");
const report: string[] = [];

const subgenres = new Map(Subgenre.array().parse(read(path.join(root, "data", "subgenres.json"))).map((s) => [s.id, s]));
const worksDir = path.join(root, "data", "works");
const workIds = new Set(fs.readdirSync(worksDir).filter((n) => n.endsWith(".json")).map((n) => n.slice(0, -5)));

type RawAssignment = { id?: string; evidence?: string; source?: { label?: string; url?: string | null; note?: string | null } | null; reason?: string | null };
type Curation = Record<string, { set?: RawAssignment[]; add?: RawAssignment[]; drop?: string[]; reason?: string }>;
const curationFile = path.join(dir, "curation.json");
const { _retired: retiredReasons = {}, ...curation } = (fs.existsSync(curationFile) ? read(curationFile) : {}) as Curation & { _retired?: Record<string, string> };
const retired = new Map(Object.keys(retiredReasons).map((id) => [id, 0]));

function clean(raw: RawAssignment, where: string): WorkSubgenre | null {
  const source = raw.source?.label
    ? { label: raw.source.label, ...(raw.source.url ? { url: raw.source.url } : {}), ...(raw.source.note ? { note: raw.source.note } : {}) }
    : undefined;
  const parsed = WorkSubgenre.safeParse({
    id: raw.id,
    evidence: raw.evidence,
    ...(source ? { source } : {}),
    ...(raw.reason ? { reason: raw.reason.trim() } : {}),
  });
  if (!parsed.success) {
    report.push(`${where}: ${parsed.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    return null;
  }
  const s = subgenres.get(parsed.data.id);
  if (!s) return report.push(`${where}: unknown subgenre "${parsed.data.id}"`), null;
  if (s.fromCode) return report.push(`${where}: "${s.id}" comes from a novum code and is not assigned by hand`), null;
  return parsed.data;
}

const assigned = new Map<string, WorkSubgenre[]>();
const seen = new Set<string>();
const files = fs.existsSync(path.join(dir, "results")) ? fs.readdirSync(path.join(dir, "results")).filter((n) => n.endsWith(".json")).sort() : [];
for (const n of files) {
  const file = read(path.join(dir, "results", n)) as { works: { id: string; subgenres?: RawAssignment[] }[] };
  for (const w of file.works) {
    if (!workIds.has(w.id)) {
      report.push(`results/${n}: ${w.id} is not in the corpus`);
      continue;
    }
    if (seen.has(w.id)) report.push(`results/${n}: ${w.id} was already classified in another batch; the later one is kept`);
    seen.add(w.id);
    const list: WorkSubgenre[] = [];
    for (const raw of w.subgenres ?? []) {
      if (raw.id && retired.has(raw.id)) {
        retired.set(raw.id, retired.get(raw.id)! + 1);
        continue;
      }
      const s = clean(raw, `results/${n}: ${w.id}`);
      if (!s) continue;
      if (list.some((x) => x.id === s.id)) report.push(`results/${n}: ${w.id}: "${s.id}" twice, kept once`);
      else if (list.length === 3) report.push(`results/${n}: ${w.id}: more than three subgenres, "${s.id}" left out`);
      else list.push(s);
    }
    assigned.set(w.id, list);
  }
}

for (const [id, decision] of Object.entries(curation)) {
  if (!workIds.has(id)) {
    report.push(`curation: ${id} is not in the corpus`);
    continue;
  }
  const cleaned = (list: RawAssignment[]) => list.map((raw) => clean(raw, `curation: ${id}`)).filter((s): s is WorkSubgenre => !!s);
  if (decision.set) assigned.set(id, cleaned(decision.set).slice(0, 3));
  if (decision.drop) assigned.set(id, (assigned.get(id) ?? []).filter((s) => !decision.drop!.includes(s.id)));
  if (decision.add) {
    const list = [...(assigned.get(id) ?? [])];
    for (const s of cleaned(decision.add)) if (!list.some((x) => x.id === s.id)) list.push(s);
    if (list.length > 3) report.push(`curation: ${id}: more than three subgenres after the additions; the first three kept`);
    assigned.set(id, list.slice(0, 3));
  }
}

// The map assemble-works.ts reads, and the records themselves.
const map = Object.fromEntries([...assigned.entries()].filter(([, list]) => list.length).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(path.join(dir, "subgenres.json"), `${JSON.stringify(map, null, 2)}\n`);
let changed = 0;
for (const id of workIds) {
  const file = path.join(worksDir, `${id}.json`);
  const record = read(file) as Record<string, unknown>;
  const list = map[id];
  const next: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(record)) {
    if (key === "subgenres") continue;
    next[key] = value;
    if (key === "traditions" && !("movements" in record) && list) next.subgenres = list;
    if (key === "movements" && list) next.subgenres = list;
  }
  const parsed = Work.safeParse(next);
  if (!parsed.success) {
    report.push(`works/${id}.json: schema: ${parsed.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    continue;
  }
  const text = `${JSON.stringify(next, null, 2)}\n`;
  if (text !== fs.readFileSync(file, "utf8")) {
    fs.writeFileSync(file, text);
    changed++;
  }
}

const counts = new Map<string, number>();
for (const list of Object.values(map)) for (const s of list) counts.set(s.id, (counts.get(s.id) ?? 0) + 1);
const named = Object.values(map).flat().filter((s) => s.evidence === "named").length;
const total = Object.values(map).flat().length;
for (const [id, count] of retired) report.push(`retired "${id}": ${count} assignments left out (${retiredReasons[id]})`);
for (const line of report) console.log(`assemble-subgenres: ${line}`);
console.log(
  `assemble-subgenres: ${seen.size} of ${workIds.size} works classified, ${Object.keys(map).length} with a subgenre; ` +
    `${total} assignments, ${named} named and ${total - named} inferred; ${changed} records changed\n  ` +
    [...subgenres.values()].filter((s) => !s.fromCode).map((s) => `${s.id} ${counts.get(s.id) ?? 0}`).join(", "),
);
