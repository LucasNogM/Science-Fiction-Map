// Tables of contents for the project's Markdown files, written between a start marker and
// <!-- /toc -->. By default they list "## " sections only; a start marker of
// <!-- toc depth=3 --> also lists the "### " subsections under each section.

import fs from "node:fs";
import path from "node:path";

export const TOC_START = "<!-- toc -->";
export const TOC_START_DEPTH_3 = "<!-- toc depth=3 -->";
export const TOC_END = "<!-- /toc -->";

const START_PATTERN = /<!-- toc(?: depth=([23]))? -->/;

/** Heading anchor as GitHub and VS Code generate it. */
export function slug(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replace(/ /g, "-");
}

/** Every heading outside code blocks. All of them count for anchors, listed or not. */
function headings(markdown: string): { level: number; text: string }[] {
  const found: { level: number; text: string }[] = [];
  let inFence = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    const match = /^(#{1,6}) (.+)$/.exec(line);
    if (!inFence && match) found.push({ level: match[1]!.length, text: match[2]!.trim() });
  }
  return found;
}

export function renderToc(markdown: string, depth = 2): string {
  const used = new Map<string, number>();
  const items: string[] = [];
  for (const { level, text } of headings(markdown)) {
    // Duplicate anchors get -1, -2… in document order, as GitHub does.
    const base = slug(text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    if (level < 2 || level > depth) continue;
    const anchor = count === 0 ? base : `${base}-${count}`;
    items.push(`${"  ".repeat(level - 2)}- [${text.replace(/`/g, "")}](#${anchor})`);
  }
  const start = depth === 3 ? TOC_START_DEPTH_3 : TOC_START;
  return [start, ...items, TOC_END].join("\n");
}

/** The file with its table of contents regenerated; files without markers come back unchanged. */
export function withToc(markdown: string): string {
  const startMatch = START_PATTERN.exec(markdown);
  const end = markdown.indexOf(TOC_END);
  if (!startMatch || end === -1 || end < startMatch.index) return markdown;
  const depth = startMatch[1] === "3" ? 3 : 2;
  return markdown.slice(0, startMatch.index) + renderToc(markdown, depth) + markdown.slice(end + TOC_END.length);
}

export function hasToc(markdown: string): boolean {
  return START_PATTERN.test(markdown) && markdown.includes(TOC_END);
}

/** README.md and ROADMAP.md at the root, plus everything in docs/. */
export function projectMarkdownFiles(root: string): string[] {
  const inDir = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => name.endsWith(".md")).map((name) => path.join(dir, name)) : []);
  // docs/pt/ and docs/es/ hold the Portuguese and the Spanish of the documents the page shows.
  return [...inDir(root), ...inDir(path.join(root, "docs")), ...inDir(path.join(root, "docs", "pt")), ...inDir(path.join(root, "docs", "es"))];
}
