// Applies the recheck files in review/records/recheck to the records in data/works: each listed
// record gets its revised codes (scripts/lib/recheck.ts) and moves to the codebook's version. A
// record already at that version is left alone. Prints the changes.
//
//   node scripts/apply-recheck.ts

import fs from "node:fs";
import path from "node:path";

import { Codebook, Work } from "../src/data/schema.ts";
import { applyRecheck, loadRechecks } from "./lib/recheck.ts";

const root = path.join(import.meta.dirname, "..", "..");
const read = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));
const codebook = Codebook.parse(read(path.join(root, "data", "codebook.json")));
const rechecks = loadRechecks(root);

let moved = 0;
let changed = 0;
for (const [id, { entry, version }] of rechecks) {
  if (version !== codebook.version) throw new Error(`${id}: rechecked for codebook ${version}, the codebook is at ${codebook.version}`);
  const file = path.join(root, "data", "works", `${id}.json`);
  if (!fs.existsSync(file)) throw new Error(`${id}: no record`);
  const work = Work.parse(read(file));
  if (work.codebookVersion === codebook.version) continue;
  const result = applyRecheck(work, entry, codebook);
  fs.writeFileSync(file, `${JSON.stringify(Work.parse(result.work), null, 2)}\n`);
  moved += 1;
  if (result.changes.length) {
    changed += 1;
    console.log(`apply-recheck: ${id}: ${result.changes.join(", ")}`);
  }
}
console.log(`apply-recheck: ${moved} records moved to codebook ${codebook.version}, ${changed} with changed codes`);
