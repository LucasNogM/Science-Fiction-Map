// The readings of which lineage texts tell how a work ends (protocol, section 9), from
// review/context/lineage-spoilers/*.json, as written by the agents that read them:
//   { "lineages": { "<id>": { "summary": { "spoiler": bool, "why": "..." },
//                             "steps": [{ "work": "<id>", "spoiler": bool, "why": "...", "gives": "..." }] } } }

import fs from "node:fs";
import path from "node:path";

type Reading = { lineages: Record<string, { summary?: { spoiler: boolean }; steps?: { work: string; spoiler: boolean }[] }> };

export type SpoilerMarks = Map<string, { summary: boolean; steps: Map<string, boolean> }>;

/**
 * Each lineage's marks: whether its summary tells an ending, and each step's judgement. The files
 * are read in the order of their names, a later one overriding what it names, so the
 * coordinator's decisions (spoilers-3-curation.json) come after the two readings.
 */
export function lineageSpoilers(root: string): SpoilerMarks {
  const dir = path.join(root, "review", "context", "lineage-spoilers");
  const marks: SpoilerMarks = new Map();
  if (!fs.existsSync(dir)) return marks;
  for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".json")).sort()) {
    const reading = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")) as Reading;
    for (const [id, l] of Object.entries(reading.lineages)) {
      const m = marks.get(id) ?? { summary: false, steps: new Map<string, boolean>() };
      if (l.summary) m.summary = !!l.summary.spoiler;
      for (const s of l.steps ?? []) m.steps.set(s.work, !!s.spoiler);
      marks.set(id, m);
    }
  }
  return marks;
}
