// Turns the candidates of the sweeps (sweep-*.json) into screening batches: candidates already in
// the seed list, in the records or in another sweep are dropped, and the rest are split into
// batch files of a given size, one per sweep, named <sweep>-NN.txt. Sweeps are read in name order,
// so a candidate found by two sweeps stays with the first. With --only, batches are written only
// for the sweeps named, but every sweep's candidates still count as known.
//
//   node scripts/sweep-batches.ts <screening-dir> <seed-list.txt> <out-dir> [size] [--only=a,b]

import fs from "node:fs";
import path from "node:path";

import { Work } from "../src/data/schema.ts";
import { SweepFile, type SweepCandidate } from "./lib/corpus.ts";

const args = process.argv.slice(2);
const [screeningDir, seedListFile, outDir, sizeArg] = args.filter((a) => !a.startsWith("--"));
const only = args.find((a) => a.startsWith("--only="))?.slice("--only=".length).split(",");
if (!screeningDir || !seedListFile || !outDir) {
  console.error("usage: node scripts/sweep-batches.ts <screening-dir> <seed-list.txt> <out-dir> [size]");
  process.exit(1);
}
const size = Number(sizeArg ?? 20);

const dataDir = path.join(import.meta.dirname, "..", "..", "data");
const normalize = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .split(/[;:]/)[0]!
    .replace(/^(the|a|an|la|le|les|el|los|las|il|lo|der|die|das|o|os|as)\s+/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** A work is known by its title together with its author's surname: titles alone collide ("The Star"). */
const surname = (author: string) => normalize(author.replace(/\(.*?\)/g, " ").split(/,| and | & /)[0]!).split(" ").pop() ?? "";
const key = (title: string, author: string) => `${normalize(title)}|${surname(author)}`;

const known = new Set<string>();
for (const line of fs.readFileSync(seedListFile, "utf8").split(/\r?\n/).filter(Boolean)) {
  const [title = "", author = ""] = line.split("|").map((part) => part.trim());
  known.add(key(title, author));
}
for (const name of fs.readdirSync(path.join(dataDir, "works")).filter((n) => n.endsWith(".json"))) {
  const w = Work.parse(JSON.parse(fs.readFileSync(path.join(dataDir, "works", name), "utf8")));
  const author = (w.authors[0] ?? "").replace(/-/g, " ");
  for (const t of [w.titles.main, w.titles.en, w.titles.first, w.titles.mainLatin]) if (t) known.add(key(t, author));
}

const kept = new Map<string, SweepCandidate[]>();
const dropped: string[] = [];
for (const name of fs.readdirSync(screeningDir).filter((n) => /^sweep-.+\.json$/.test(n)).sort()) {
  const sweep = SweepFile.parse(JSON.parse(fs.readFileSync(path.join(screeningDir, name), "utf8")));
  const list: SweepCandidate[] = [];
  for (const c of sweep.candidates) {
    const keys = [c.title, c.titleEn].filter((t): t is string => Boolean(t)).map((t) => key(t, c.author));
    if (keys.some((k) => known.has(k))) {
      dropped.push(`${sweep.sweep}: ${c.title} (${c.author}, ${c.year})`);
      continue;
    }
    for (const k of keys) known.add(k);
    list.push(c);
  }
  kept.set(sweep.sweep, list);
}

fs.mkdirSync(outDir, { recursive: true });
let batches = 0;
for (const [sweep, list] of kept) {
  if (only && !only.includes(sweep)) continue;
  for (let i = 0; i < list.length; i += size) {
    batches += 1;
    const file = path.join(outDir, `${sweep}-${String(i / size + 1).padStart(2, "0")}.txt`);
    const lines = list
      .slice(i, i + size)
      .map((c) => `${c.title}${c.titleEn ? ` (${c.titleEn})` : ""} | ${c.author} | listed as: ${c.format}, ${c.year} | ${c.tradition} | ${c.why}`);
    fs.writeFileSync(file, `${lines.join("\n")}\n`);
  }
}
const total = [...kept].filter(([sweep]) => !only || only.includes(sweep)).reduce((sum, [, list]) => sum + list.length, 0);
for (const d of dropped) console.log(`sweep-batches: already known: ${d}`);
console.log(`sweep-batches: ${total} new candidates in ${batches} batches; ${dropped.length} already known`);
