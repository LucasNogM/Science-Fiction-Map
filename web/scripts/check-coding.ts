// Checks a coder's file from a double-coding round against the schema, the codebook and the
// coding rules of docs/protocol.md.
//
//   node scripts/check-coding.ts <coding.json>

import fs from "node:fs";
import path from "node:path";

import { Codebook } from "../src/data/schema.ts";
import { CodingFile } from "./lib/coding.ts";

const file = process.argv[2];
if (!file) {
  console.error("usage: node scripts/check-coding.ts <coding.json>");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const codebook = Codebook.parse(JSON.parse(fs.readFileSync(path.join(root, "data", "codebook.json"), "utf8")));
const codes = new Map(codebook.codes.map((code) => [code.id, code]));

let raw: unknown;
try {
  raw = JSON.parse(fs.readFileSync(file, "utf8"));
} catch (error) {
  console.error(`check-coding: invalid JSON: ${(error as Error).message}`);
  process.exit(1);
}

const parsed = CodingFile.safeParse(raw);
if (!parsed.success) {
  for (const issue of parsed.error.issues) console.error(`check-coding: ${issue.path.join(".")}: ${issue.message}`);
  process.exit(1);
}

const coding = parsed.data;
const problems: string[] = [];
if (coding.codebookVersion !== codebook.version) {
  problems.push(`coded with codebook ${coding.codebookVersion}, the codebook is at ${codebook.version}`);
}
const ids = coding.works.map((w) => w.id);
for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) problems.push(`${id}: coded twice`);

for (const work of coding.works) {
  const check = (id: string, family: "novum" | "question") => {
    const code = codes.get(id);
    if (!code) problems.push(`${work.id}: unknown code "${id}"`);
    else if (code.family !== family) problems.push(`${work.id}: "${id}" is a ${code.family} code`);
  };
  work.novum.forEach((n) => check(n.code, "novum"));
  work.questions.forEach((q) => check(q.code, "question"));
  if (work.novum.length === 0) problems.push(`${work.id}: no novum code`);
  if (work.questions.length === 0) problems.push(`${work.id}: no question code`);
  const central = work.questions.filter((q) => q.weight === 3).length;
  if (central < 1 || central > 2) problems.push(`${work.id}: ${central} central questions`);
  const novumIds = work.novum.map((n) => n.code);
  const questionIds = work.questions.map((q) => q.code);
  if (new Set(novumIds).size !== novumIds.length || new Set(questionIds).size !== questionIds.length) {
    problems.push(`${work.id}: repeated code`);
  }
  if ((work.gate1 === "boundary") !== (work.boundaryKind !== null)) {
    problems.push(`${work.id}: boundaryKind must be set exactly when gate1 is "boundary"`);
  }
}

for (const problem of problems) console.log(`check-coding: ${problem}`);
console.log(`check-coding: ${file}: ${coding.works.length} works, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
