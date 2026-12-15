// Checks the files of a corpus sweep: screening batches (screen-*.json) against the protocol's
// gates, and recalibration batches (recal-*.json), Brazilian-title checks (pt-*.json) and sweep
// candidate lists (sweep-*.json) against their schemas. The screening ran under the first
// inclusion rule, a single score of 2; the
// stricter rule is applied when the corpus is built, after the recalibration.
//
//   node scripts/check-screening.ts <dir>

import fs from "node:fs";
import path from "node:path";

import { globalScores, passesInclusion, type Scores } from "../src/data/rules.ts";
import { Tradition } from "../src/data/schema.ts";
import { BrazilianTitleBatch, RecalibrationBatch, ScreeningBatch, SweepFile, type ScreeningEntry } from "./lib/corpus.ts";

const dir = process.argv[2];
if (!dir) {
  console.error("usage: node scripts/check-screening.ts <dir>");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const traditions = new Set(
  Tradition.array()
    .parse(JSON.parse(fs.readFileSync(path.join(root, "data", "traditions.json"), "utf8")))
    .map((t) => t.id),
);
const words = (text: string) => text.trim().split(/\s+/).length;
/**
 * Most batches were screened under the first rule, one score of 2 or more; the last ones under
 * the rule in force. An inclusion is checked against the first, looser rule and an exclusion
 * against the stricter one, so that both kinds of batch pass.
 */
const passesScreening = (r: Scores) => globalScores(r).some((score) => score >= 2) || r.traditionStanding >= 2;

const problems: string[] = [];
/** Not blocking: fixed when the corpus is built or reviewed. */
const warnings: string[] = [];
const seen = new Map<string, string>();
const entries: ScreeningEntry[] = [];
let candidates = 0;
let recalibrated = 0;
let ptChecked = 0;

for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".json")).sort()) {
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
  } catch (error) {
    problems.push(`${name}: invalid JSON: ${(error as Error).message}`);
    continue;
  }
  if (name.startsWith("sweep-")) {
    const parsed = SweepFile.safeParse(data);
    if (!parsed.success) {
      for (const issue of parsed.error.issues.slice(0, 5)) problems.push(`${name}: ${issue.path.join(".")}: ${issue.message}`);
      continue;
    }
    candidates += parsed.data.candidates.length;
    for (const c of parsed.data.candidates) {
      if (!traditions.has(c.tradition)) problems.push(`${name}: ${c.title}: unknown tradition ${c.tradition}`);
    }
    continue;
  }
  if (name.startsWith("recal-")) {
    const parsed = RecalibrationBatch.safeParse(data);
    if (!parsed.success) {
      for (const issue of parsed.error.issues.slice(0, 8)) problems.push(`${name}: ${issue.path.join(".")}: ${issue.message}`);
      continue;
    }
    for (const e of parsed.data.entries) {
      recalibrated += 1;
      if (words(e.justification) > 60) warnings.push(`${name}: ${e.id}: justification has ${words(e.justification)} words (limit 60)`);
    }
    continue;
  }
  if (name.startsWith("pt-")) {
    const parsed = BrazilianTitleBatch.safeParse(data);
    if (!parsed.success) {
      for (const issue of parsed.error.issues.slice(0, 8)) problems.push(`${name}: ${issue.path.join(".")}: ${issue.message}`);
      continue;
    }
    ptChecked += parsed.data.entries.length;
    continue;
  }
  if (!name.startsWith("screen-")) continue;
  const parsed = ScreeningBatch.safeParse(data);
  if (!parsed.success) {
    for (const issue of parsed.error.issues.slice(0, 8)) problems.push(`${name}: ${issue.path.join(".")}: ${issue.message}`);
    continue;
  }
  for (const e of parsed.data.entries) {
    const where = `${name}: ${e.id}`;
    entries.push(e);
    if (seen.has(e.id) && e.decision !== "merge") problems.push(`${where}: id also used in ${seen.get(e.id)}`);
    else seen.set(e.id, name);
    for (const t of e.traditions) if (!traditions.has(t)) problems.push(`${where}: unknown tradition ${t}`);
    if (e.decision === "include" && !(e.relevance && passesScreening(e.relevance))) {
      problems.push(`${where}: included but fails Gate 2 (no score of 2 or more)`);
    }
    if (e.decision === "exclude" && e.gate1 !== "out" && e.relevance && passesInclusion(e.relevance, e.traditions[0]!)) {
      problems.push(`${where}: excluded but passes both gates`);
    }
    if (e.justification && words(e.justification) > 60) warnings.push(`${where}: justification has ${words(e.justification)} words (limit 60)`);
  }
}

const by = (decision: string) => entries.filter((e) => e.decision === decision).length;
for (const w of warnings) console.log(`check-screening: warning: ${w}`);
for (const p of problems) console.log(`check-screening: ${p}`);
console.log(
  `check-screening: ${entries.length} screened (${by("include")} include, ${by("exclude")} exclude, ${by("merge")} merge); ` +
    `${recalibrated} recalibrated; ${ptChecked} Brazilian titles checked; ${candidates} sweep candidates; ${problems.length} problems, ${warnings.length} warnings`,
);
process.exit(problems.length ? 1 : 0);
