// Validates data/ against docs/protocol.md.
//
//   node scripts/validate.ts [data-dir] [--strict-translations[=pt,es]]
//
// --strict-translations alone asks every translation; with languages, only those.

import path from "node:path";

import { loadDataset } from "./lib/dataset.ts";
import { LANGUAGE_NAME, TRANSLATIONS, type Translation } from "./lib/translation.ts";
import { validateDataset } from "./lib/validate.ts";

const args = process.argv.slice(2);
const dataDir = path.resolve(
  args.find((arg) => !arg.startsWith("--")) ?? path.join(import.meta.dirname, "..", "..", "data"),
);
const strictArg = args.find((arg) => arg.startsWith("--strict-translations"));
const strict = strictArg === undefined ? false : strictArg.includes("=") ? (strictArg.split("=")[1]!.split(",") as Translation[]) : true;

const { dataset, issues: loadIssues } = loadDataset(dataDir);
const report = validateDataset(dataset, { strictTranslations: strict });
const issues = [...loadIssues, ...report.issues];

for (const issue of issues) {
  const where = issue.path ? `${issue.file} ${issue.path}` : issue.file;
  console.log(`${issue.level === "error" ? "ERROR  " : "warning"} ${where}: ${issue.message}`);
}

const errors = issues.filter((issue) => issue.level === "error").length;
const warnings = issues.length - errors;
const counts = Object.entries(report.counts)
  .map(([name, count]) => `${count} ${name}`)
  .join(", ");
console.log(`\n${dataDir}\n${counts}`);
for (const lang of TRANSLATIONS) console.log(`${report.missingTranslations[lang]} texts without a ${LANGUAGE_NAME[lang]} translation yet`);
console.log(`${errors} errors, ${warnings} warnings`);
process.exit(errors > 0 ? 1 : 0);
