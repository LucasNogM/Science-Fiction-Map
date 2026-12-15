// A small Markdown to HTML converter for the project's own documents, at build time: headings,
// paragraphs, lists (nested by indent), tables, block quotes, code blocks, and inline bold, italics,
// code and links. The documents are the project's, so the subset is all it needs; every text is
// escaped. Links to the web open in a new tab; links to other documents or anchors keep their text
// only, since the page carries no other document.

import { slug } from "./toc.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Inline marks: code first (its content is literal), then links, bold and italics. */
export function inline(text: string): string {
  const codes: string[] = [];
  let s = text.replace(/`([^`]+)`/g, (_m, c: string) => {
    codes.push(`<code>${esc(c)}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, url: string) => (/^https?:\/\//.test(url) ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>` : label));
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^\p{L}\p{N}*])\*([^*\s][^*]*?)\*(?=$|[^\p{L}\p{N}*])/gu, "$1<em>$2</em>");
  s = s.replace(/(^|[^\p{L}\p{N}_])_([^_\s][^_]*?)_(?=$|[^\p{L}\p{N}_])/gu, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => codes[Number(i)]!);
}

const isTableRow = (l: string) => /^\s*\|.*\|\s*$/.test(l);
const isRule = (l: string) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(l);
const cells = (l: string) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
const listItem = /^(\s*)([-*]|\d+\.)\s+(.*)$/;

/** A list from its lines, nested by indent. */
function list(lines: string[]): string {
  type Item = { indent: number; ordered: boolean; text: string };
  const items: Item[] = [];
  for (const l of lines) {
    const m = listItem.exec(l);
    if (m) items.push({ indent: m[1]!.length, ordered: /\d/.test(m[2]!), text: m[3]! });
    else if (items.length) items[items.length - 1]!.text += ` ${l.trim()}`;
  }
  let i = 0;
  const render = (indent: number): string => {
    const ordered = items[i]!.ordered;
    let out = ordered ? "<ol>" : "<ul>";
    while (i < items.length && items[i]!.indent >= indent) {
      const it = items[i]!;
      if (it.indent > indent) {
        out = out.replace(/<\/li>$/, "") + render(it.indent) + "</li>";
        continue;
      }
      out += `<li>${inline(it.text)}</li>`;
      i++;
    }
    return out + (ordered ? "</ol>" : "</ul>");
  };
  let html = "";
  while (i < items.length) html += render(items[i]!.indent);
  return html;
}

/** One document's body (no title, no contents block) to HTML; `###` and below get ids. */
export function toHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i]!;
    if (!l.trim()) {
      i++;
      continue;
    }
    // A code block, as it is.
    if (/^```/.test(l)) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i]!)) body.push(lines[i++]!);
      i++;
      out.push(`<pre><code>${esc(body.join("\n"))}</code></pre>`);
      continue;
    }
    const h = /^(#{3,6})\s+(.*)$/.exec(l);
    if (h) {
      const level = h[1]!.length;
      out.push(`<h${level} id="${slug(h[2]!)}">${inline(h[2]!)}</h${level}>`);
      i++;
      continue;
    }
    if (isTableRow(l) && i + 1 < lines.length && isRule(lines[i + 1]!)) {
      const head = cells(l);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i]!)) rows.push(cells(lines[i++]!));
      out.push(
        `<div class="md-table"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, k) => (k === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`)).join("")}</tr>`)
          .join("")}</tbody></table></div>`,
      );
      continue;
    }
    if (/^>\s?/.test(l)) {
      const body: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i]!)) body.push(lines[i++]!.replace(/^>\s?/, ""));
      out.push(`<blockquote>${toHtml(body.join("\n"))}</blockquote>`);
      continue;
    }
    if (listItem.test(l)) {
      const body: string[] = [];
      while (i < lines.length && lines[i]!.trim() && (listItem.test(lines[i]!) || /^\s+\S/.test(lines[i]!))) body.push(lines[i++]!);
      out.push(list(body));
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i]!.trim() && !/^(#{1,6}\s|```|>|\s*([-*]|\d+\.)\s)/.test(lines[i]!) && !isTableRow(lines[i]!)) para.push(lines[i++]!.trim());
    out.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return out.join("\n");
}

export type Section = { id: string; title: string; html: string };

/**
 * A document's "## " sections as Markdown, its title, contents block and any text before the first
 * section left out: `raw` is the section whole, from its heading's text on.
 */
export function rawSections(markdown: string): { id: string; title: string; body: string; raw: string }[] {
  const body = markdown.replace(/<!-- toc[^>]*-->[\s\S]*?<!-- \/toc -->/, "").replace(/^\*\*Contents\*\*\s*$/m, "");
  return body
    .split(/^## /m)
    .slice(1)
    .map((raw) => {
      const nl = raw.indexOf("\n");
      const title = (nl < 0 ? raw : raw.slice(0, nl)).trim();
      return { id: slug(title), title, body: nl < 0 ? "" : raw.slice(nl + 1), raw };
    });
}

/** A document's "## " sections, rendered. */
export function sections(markdown: string): Section[] {
  return rawSections(markdown).map(({ id, title, body }) => ({ id, title, html: toHtml(body) }));
}
