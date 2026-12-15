// Regenerates the table of contents of every project Markdown file (README.md, ROADMAP.md,
// docs/*.md). Each file needs a <!-- toc --> ... <!-- /toc --> block, which lists "## " sections;
// <!-- toc depth=3 --> also lists their "### " subsections.
//
//   node scripts/md-toc.ts           rewrite stale tables of contents
//   node scripts/md-toc.ts --check   list files whose table of contents is missing or stale

import fs from "node:fs";
import path from "node:path";

import { hasToc, projectMarkdownFiles, TOC_START, withToc } from "./lib/toc.ts";

const root = path.join(import.meta.dirname, "..", "..");
const check = process.argv.includes("--check");
let problems = 0;

for (const file of projectMarkdownFiles(root)) {
  const name = path.relative(root, file);
  const markdown = fs.readFileSync(file, "utf8");
  if (!hasToc(markdown)) {
    console.log(`md-toc: ${name} has no ${TOC_START} block`);
    problems += 1;
    continue;
  }
  const updated = withToc(markdown);
  if (updated === markdown) continue;
  if (check) {
    console.log(`md-toc: ${name} has a stale table of contents`);
    problems += 1;
  } else {
    fs.writeFileSync(file, updated);
    console.log(`md-toc: updated ${name}`);
  }
}
process.exit(problems > 0 ? 1 : 0);
