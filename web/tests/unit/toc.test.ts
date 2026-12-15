import fs from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

import { hasToc, projectMarkdownFiles, renderToc, slug, withToc } from "../../scripts/lib/toc.ts";

const root = path.resolve(import.meta.dirname, "../../..");

test("anchors follow GitHub's rules, accents included", () => {
  expect(slug("Decisões em aberto")).toBe("decisões-em-aberto");
  expect(slug("Metodologia (resumo)")).toBe("metodologia-resumo");
  expect(slug("6. The codebook")).toBe("6-the-codebook");
});

test("only level-2 sections are listed by default, and code blocks are ignored", () => {
  const markdown = ["# Title", "## One", "### Sub", "```", "## Not a heading", "```", "## Two"].join("\n");
  expect(renderToc(markdown)).toBe("<!-- toc -->\n- [One](#one)\n- [Two](#two)\n<!-- /toc -->");
});

test("depth 3 nests the first level of subsections", () => {
  const markdown = ["## One", "### Sub", "#### Deeper", "## Two"].join("\n");
  expect(renderToc(markdown, 3)).toBe(
    "<!-- toc depth=3 -->\n- [One](#one)\n  - [Sub](#sub)\n- [Two](#two)\n<!-- /toc -->",
  );
});

test("repeated headings get numbered anchors, counting unlisted ones", () => {
  const markdown = ["## Notes", "### Notes", "## Notes"].join("\n");
  expect(renderToc(markdown)).toBe("<!-- toc -->\n- [Notes](#notes)\n- [Notes](#notes-2)\n<!-- /toc -->");
});

test("every project Markdown file has an up-to-date table of contents", () => {
  for (const file of projectMarkdownFiles(root)) {
    const markdown = fs.readFileSync(file, "utf8");
    const name = path.relative(root, file);
    expect(hasToc(markdown), `${name} has no table of contents; run pnpm docs:toc`).toBe(true);
    expect(withToc(markdown) === markdown, `${name} has a stale table of contents; run pnpm docs:toc`).toBe(true);
  }
});
