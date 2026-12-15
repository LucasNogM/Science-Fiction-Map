// Writes docs/codebook.md, a readable view of data/codebook.json.
//
//   node scripts/codebook-doc.ts

import fs from "node:fs";
import path from "node:path";

import { Codebook } from "../src/data/schema.ts";
import { TOC_END, TOC_START_DEPTH_3, withToc } from "./lib/toc.ts";

const root = path.join(import.meta.dirname, "..", "..");
const codebook = Codebook.parse(JSON.parse(fs.readFileSync(path.join(root, "data", "codebook.json"), "utf8")));

const FAMILIES = {
  novum: {
    title: "Novum codes: what the work speculates about",
    lead:
      "A novum code names the speculative element itself: the departure from the reader's reality " +
      "that the work presents as possible through science, technology or reasoned extrapolation.",
  },
  question: {
    title: "Question codes: what the work discusses",
    lead:
      "A question code names what the speculation is used to explore: a human, social or " +
      "philosophical question the work takes up.",
  },
} as const;

const count = (family: "novum" | "question") => codebook.codes.filter((code) => code.family === family).length;
const groupCount = (family: "novum" | "question") => codebook.groups.filter((group) => group.family === family).length;

const lines: string[] = [
  `# Codebook v${codebook.version}`,
  "",
  "**Contents**",
  "",
  TOC_START_DEPTH_3,
  TOC_END,
  "",
  "## Introduction",
  "",
  "The codebook is the shared vocabulary for saying what each work in the corpus is about. Every",
  "work record is coded with codes from two families:",
  "",
  `- **Novum codes** (${count("novum")}) say what the work speculates about: artificial intelligence,`,
  "  time travel, a pandemic. A work gets one to three, the main one first. Each comes with a mode",
  "  that says how the work treats the idea: it originates it, develops it, uses it as a",
  "  convention, subverts it, or satirizes it.",
  `- **Question codes** (${count("question")}) say what the work discusses through that speculation:`,
  "  identity, state power, the limits of knowledge. A work gets one to six, each weighted 3",
  "  (central), 2 (developed) or 1 (present). One or two of them are central.",
  "",
  `Codes are arranged in groups (${groupCount("novum")} for novum codes, ${groupCount("question")} for questions) that make the`,
  "list easier to read and that the interface uses to cluster themes. Works are coded with the",
  "codes themselves, never with a group.",
  "",
  "Each entry gives the code's label and identifier, a definition, what it includes and excludes",
  "(this is what decides between neighbouring codes), and two example works, written as",
  "*Title (Author, year of first publication)*.",
  "",
  `This is version ${codebook.version}. Versions are MAJOR.MINOR. Versions 0.x come before the pilot freezes the`,
  "codebook as 1.0 for the whole corpus. After that, a minor version (1.1, 1.2…) only clarifies",
  "wording or examples, while a new major version changes what the codes cover, and every work",
  "coded with an older major version is recoded. Each work record states the version it was coded",
  "with. The rules for applying the codes are in [protocol.md](protocol.md#6-the-codebook), and",
  "the record they go into is described in [section 7](protocol.md#7-the-analytical-record).",
  "",
  "> This file is generated from `data/codebook.json` by `web/scripts/codebook-doc.ts`. Edit the",
  "> JSON, not this file.",
  "",
];

for (const family of ["novum", "question"] as const) {
  const codes = codebook.codes.filter((code) => code.family === family);
  lines.push(`## ${FAMILIES[family].title} (${codes.length})`, "", FAMILIES[family].lead, "");
  for (const group of codebook.groups.filter((g) => g.family === family)) {
    lines.push(`### ${group.label.en}`, "");
    for (const code of codes.filter((c) => c.group === group.id)) {
      lines.push(`#### ${code.label.en} · \`${code.id}\``, "", code.definition.en, "");
      if (code.includes) lines.push(`- **Includes:** ${code.includes.en}`);
      if (code.excludes) lines.push(`- **Excludes:** ${code.excludes.en}`);
      lines.push(`- **Examples:** ${code.examples.map((example) => `*${example}*`).join("; ")}`, "");
    }
  }
}

const out = path.join(root, "docs", "codebook.md");
fs.writeFileSync(out, withToc(lines.join("\n")));
console.log(`codebook-doc: ${out} (${codebook.codes.length} codes)`);
