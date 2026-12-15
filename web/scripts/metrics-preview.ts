// Prints a preliminary run of the section 13 metrics over the records in data/works, as Markdown.
// With a pilot-sized set most windows are thin; the point is to see whether the metrics give a
// signal, not to read findings from them.
//
//   node scripts/metrics-preview.ts [K]

import fs from "node:fs";
import path from "node:path";

import { Codebook, Work } from "../src/data/schema.ts";
import { associations, codesOf, gaps, prevalence, resonance, stanceByCode, type CodedWork } from "./lib/metrics.ts";

const k = Number(process.argv[2] ?? 5);
const dataDir = path.join(import.meta.dirname, "..", "..", "data");
const codebook = Codebook.parse(JSON.parse(fs.readFileSync(path.join(dataDir, "codebook.json"), "utf8")));
const labels = new Map(codebook.codes.map((c) => [c.id, c.label.en]));
const records = fs
  .readdirSync(path.join(dataDir, "works"))
  .filter((name) => name.endsWith(".json"))
  .map((name) => Work.parse(JSON.parse(fs.readFileSync(path.join(dataDir, "works", name), "utf8"))));
const works: CodedWork[] = records.map((w) => ({
  id: w.id,
  year: w.year,
  ...(w.series ? { series: w.series.id } : {}),
  novum: w.novum.map((n) => n.code),
  questions: w.questions,
  stance: w.stance,
}));

const fmt = (x: number | null, digits = 2) => (x === null ? "–" : x.toFixed(digits));
const out: string[] = [];

const frequency = new Map<string, number>();
for (const w of works) for (const code of codesOf(w)) frequency.set(code, (frequency.get(code) ?? 0) + 1);
const top = [...frequency].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const used = new Set(top.map(([code]) => code));
out.push(`Works: ${works.length}. Codes in use: ${used.size} of ${codebook.codes.length}.`, "");
out.push("| Code | Works |", "|---|---|", ...top.slice(0, 12).map(([code, n]) => `| ${labels.get(code) ?? code} | ${n} |`), "");
const unused = codebook.codes.filter((c) => !used.has(c.id)).map((c) => c.id);
out.push(`Unused codes (${unused.length}): ${unused.join(", ")}.`, "");

const [mostFrequent] = top;
if (mostFrequent) {
  const rows = prevalence(works, mostFrequent[0]).filter((r) => r.n > 0);
  const thick = rows.filter((r) => !r.thin).length;
  out.push(
    `Prevalence of "${labels.get(mostFrequent[0])}": ${rows.length} non-empty windows, ${thick} with 10 works or more.`,
    "",
  );
}

const pairs = associations(works);
out.push(`Pairs co-occurring in 3 works or more: ${pairs.length}.`, "");
if (pairs.length) {
  out.push(
    "| Pair | Together | Expected | Lift | PMI |",
    "|---|---|---|---|---|",
    ...pairs.slice(0, 8).map((p) => `| ${labels.get(p.a)} + ${labels.get(p.b)} | ${p.together} | ${fmt(p.expected, 1)} | ${fmt(p.lift)} | ${fmt(p.pmi)} |`),
    "",
  );
}
const holes = gaps(works);
out.push(`Gaps (pairs expected in 3 works or more, found in a third of that or less): ${holes.length}.`, "");
for (const g of holes.slice(0, 5)) out.push(`- ${labels.get(g.a)} + ${labels.get(g.b)}: expected ${fmt(g.expected, 1)}, found ${g.together}.`);
if (holes.length) out.push("");

const stanceRows = top
  .map(([code]) => ({ code, society: stanceByCode(works, code, "society"), horizon: stanceByCode(works, code, "horizon") }))
  .filter((r) => r.society);
out.push(`Codes with enough works (5 or more) for stance by theme: ${stanceRows.length}.`, "");
if (stanceRows.length) {
  out.push(
    "| Code | Works | Society (mean ± SE) | Horizon (mean ± SE) |",
    "|---|---|---|---|",
    ...stanceRows.map(
      (r) => `| ${labels.get(r.code)} | ${r.society!.n} | ${fmt(r.society!.mean)} ± ${fmt(r.society!.se)} | ${fmt(r.horizon!.mean)} ± ${fmt(r.horizon!.se)} |`,
    ),
    "",
  );
}

const res = resonance(works, k).filter((r) => r.resonance !== null);
const spread = res.length ? Math.max(...res.map((r) => r.resonance!)) - Math.min(...res.map((r) => r.resonance!)) : 0;
out.push(`Novelty, transience and resonance with K = ${k}: measurable for ${res.length} works; resonance spans ${fmt(spread)}.`, "");
if (res.length) {
  out.push(
    "| Work | Year | Novelty | Transience | Resonance |",
    "|---|---|---|---|---|",
    ...[...res].sort((a, b) => b.resonance! - a.resonance!).map((r) => `| ${r.id} | ${r.year} | ${fmt(r.novelty)} | ${fmt(r.transience)} | ${fmt(r.resonance)} |`),
    "",
  );
}

console.log(out.join("\n"));
