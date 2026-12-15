// Records which English text each Portuguese translation was made from.
//
// After translating (or re-checking a translation), run this to set `ptFrom` to the hash of the
// current English. The validator then reports any translation whose English has changed since.
//
//   node scripts/i18n-stamp.ts [data-dir]            stamp translations that have no ptFrom yet
//   node scripts/i18n-stamp.ts [data-dir] --restamp  also re-stamp stale ones (after re-checking them)

import fs from "node:fs";
import path from "node:path";

import { localizedTexts, textHash } from "./lib/translation.ts";

const args = process.argv.slice(2);
const restamp = args.includes("--restamp");
const dataDir = path.resolve(
  args.find((arg) => !arg.startsWith("--")) ?? path.join(import.meta.dirname, "..", "..", "data"),
);

function jsonFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return jsonFiles(full);
    return entry.name.endsWith(".json") ? [full] : [];
  });
}

let stamped = 0;
for (const file of jsonFiles(dataDir)) {
  const data: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
  let changed = false;
  for (const { text } of localizedTexts(data)) {
    if (text.pt === undefined) continue;
    const hash = textHash(text.en);
    if (text.ptFrom === undefined || (restamp && text.ptFrom !== hash)) {
      text.ptFrom = hash;
      changed = true;
      stamped += 1;
    }
  }
  if (changed) fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}
console.log(`i18n-stamp: ${stamped} translations stamped`);
