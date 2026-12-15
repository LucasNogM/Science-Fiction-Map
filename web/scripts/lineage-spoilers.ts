// Marks the lineage texts that tell how a work ends (protocol, section 9), from the readings in
// review/context/lineage-spoilers: `spoiler` on those steps and `summarySpoiler` on those summaries
// of data/lineages.json, the rest unmarked. Reports any step no reading covers. It also writes the
// summaries the coordinator rewrote (review/context/curation.json, lineages.<id>.summary), so that a
// summary tells no ending. assemble-context.ts applies both when it writes the file again.
//
//   node scripts/lineage-spoilers.ts

import fs from "node:fs";
import path from "node:path";

import { Lineage } from "../src/data/schema.ts";
import { lineageSpoilers } from "./lib/spoilers.ts";

const root = path.join(import.meta.dirname, "..", "..");
const file = path.join(root, "data", "lineages.json");
const lineages = Lineage.array().parse(JSON.parse(fs.readFileSync(file, "utf8")));
const marks = lineageSpoilers(root);
const curationFile = path.join(root, "review", "context", "curation.json");
const rewritten = ((fs.existsSync(curationFile) ? JSON.parse(fs.readFileSync(curationFile, "utf8")) : {}).lineages ?? {}) as Record<string, { summary?: string }>;
const missing: string[] = [];
let steps = 0;
let summaries = 0;
let summariesRewritten = 0;
const marked = lineages.map((l) => {
  const m = marks.get(l.id);
  if (!m) missing.push(`${l.id} (the whole lineage)`);
  const { summarySpoiler: _, ...rest } = l;
  if (m?.summary) summaries++;
  const summary = rewritten[l.id]?.summary;
  if (summary && summary.trim() !== l.summary.en) summariesRewritten++;
  return Lineage.parse({
    ...rest,
    ...(summary ? { summary: { ...l.summary, en: summary.trim() } } : {}),
    ...(m?.summary ? { summarySpoiler: true } : {}),
    steps: l.steps.map(({ spoiler: __, ...s }) => {
      if (m && !m.steps.has(s.work)) missing.push(`${l.id}: ${s.work}`);
      if (m?.steps.get(s.work)) steps++;
      return m?.steps.get(s.work) ? { ...s, spoiler: true } : s;
    }),
  });
});
fs.writeFileSync(file, `${JSON.stringify(marked, null, 2)}\n`);
for (const m of missing) console.log(`lineage-spoilers: no reading for ${m}`);
console.log(`lineage-spoilers: ${steps} of ${lineages.reduce((a, l) => a + l.steps.length, 0)} steps and ${summaries} of ${lineages.length} summaries marked, ${summariesRewritten} summaries rewritten -> ${file}`);
