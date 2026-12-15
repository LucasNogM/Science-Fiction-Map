// Writes what the Essay screen reads (web/src/generated/essay.json): the parts of docs/essay.md, each
// as a list of blocks, so that the page carries no Markdown parser and draws its figures live.
//
// The essay's Markdown has three marks of its own:
//
// - `[Title](work:<id>)`: a work, which opens its record over the essay;
// - `[text](map:<address>)`: a screen of the map, the address without `#/<lang>/`, or another part
//   of the essay (`essay/<part>`);
// - a figure or a card, on lines of their own, its caption between them:
//
//       ::: figure <kind> <address>        ::: map <address>
//       caption                            caption
//       :::                                :::
//
//   A figure is drawn on the page (kinds: stance-all, stance-row:<code>, lineage:<id>, canon, and
//   shelf:<era>, an era's core works) and links to the screen it comes from; a card only links to
//   its screen.
//
// Links are written with the placeholders `@work:<id>` and `@map:<address>`, which the page resolves
// in the reader's language. Every work, lineage, code and screen is checked here, so that a wrong id
// fails the build rather than the reader.
//
// The Portuguese and the Spanish are in docs/pt/essay.md and docs/es/essay.md, by the rule of
// export-method.ts: each part names, under its heading, the English part it translates and the hash
// of that English (`<!-- section: introduction · from: 1a2b3c4d -->`); a part whose English has
// changed since is left out, so that the page shows the English, marked.
//
//   node scripts/export-essay.ts

import fs from "node:fs";
import path from "node:path";

import { inline, rawSections, toHtml } from "./lib/md.ts";
import { textHash, TRANSLATIONS, type Translation } from "./lib/translation.ts";

const root = path.join(import.meta.dirname, "..", "..");
const read = (rel: string) => fs.readFileSync(path.join(root, rel), "utf8");
const readIf = (rel: string) => (fs.existsSync(path.join(root, rel)) ? read(rel) : "");

const WORKS = new Set(fs.readdirSync(path.join(root, "data/works")).map((f) => f.replace(/\.json$/, "")));
const LINEAGES = new Set((JSON.parse(read("data/lineages.json")) as { id: string }[]).map((l) => l.id));
const CODES = new Set((JSON.parse(read("data/codebook.json")) as { codes: { id: string }[] }).codes.map((c) => c.id));
const ERAS = new Set((JSON.parse(read("data/eras.json")) as { id: string; kind: string }[]).filter((e) => e.kind === "era").map((e) => e.id));
// The screens of web/src/state/address.ts that a link may open.
const SCREENS = new Set(["timeline", "catalog", "river", "stance", "lineages", "events", "gaps", "tropes", "traditions", "method", "work"]);
const PARTS = new Set(rawSections(read("docs/essay.md")).map((s) => s.id));

type Block = { t: "html"; html: string } | { t: "figure"; kind: string; addr: string; caption: string } | { t: "map"; addr: string; caption: string };
type Body = { title: string; blocks: Block[]; words: number };
/** A part; an era (a part that opens on its years) is shown as a subsection of the section "Eras". */
type Part = { id: string; era: boolean } & Body & Partial<Record<Translation, Body>>;

const problems: string[] = [];
const checkAddr = (addr: string, where: string) => {
  const [screen, sub] = addr.split(/[/?]/);
  if (screen === "essay") {
    if (!sub || !PARTS.has(sub)) problems.push(`${where}: no part of the essay in "${addr}"`);
  } else if (!SCREENS.has(screen!)) problems.push(`${where}: no screen in "${addr}"`);
};

/** The marks of the essay as placeholders that the Markdown converter leaves alone. */
function marks(md: string, where: string): string {
  return md.replace(/\[([^\]]+)\]\((work|map):([^)\s]+)\)/g, (_m, text: string, kind: string, target: string) => {
    if (kind === "work" && !WORKS.has(target)) problems.push(`${where}: no work "${target}"`);
    if (kind === "map") checkAddr(target, where);
    return `\u0001${kind === "work" ? "w" : "m"}${target}\u0002${text}\u0003`;
  });
}
/** The placeholders as links. */
const links = (html: string) =>
  html.replace(/\u0001([wm])([^\u0002]*)\u0002([\s\S]*?)\u0003/g, (_m, k: string, target: string, text: string) => (k === "w" ? `<a class="es-w" href="@work:${target}">${text}</a>` : `<a class="es-m" href="@map:${target}">${text}</a>`));

const words = (html: string) => html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

function checkFigure(kind: string, where: string) {
  if (kind === "stance-all" || kind === "canon") return;
  const [k, id] = kind.split(":");
  if (k === "stance-row" && id && CODES.has(id)) return;
  if (k === "lineage" && id && LINEAGES.has(id)) return;
  if (k === "shelf" && id && ERAS.has(id)) return;
  problems.push(`${where}: no figure "${kind}"`);
}

/** A part's body as blocks: its text as HTML, its figures and cards apart. */
function blocks(body: string, where: string): Block[] {
  const out: Block[] = [];
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  let text: string[] = [];
  const flush = () => {
    const md = text.join("\n").trim();
    text = [];
    if (!md) return;
    let html = links(toHtml(marks(md, where)));
    // The years of an era, alone in italics at the head of its part.
    if (!out.length) html = html.replace(/^<p><em>([^<]*)<\/em><\/p>/, '<p class="es-years">$1</p>');
    out.push({ t: "html", html });
  };
  for (let i = 0; i < lines.length; i++) {
    const open = /^::: (figure|map) (\S+)(?: (\S+))?\s*$/.exec(lines[i]!);
    if (!open) {
      text.push(lines[i]!);
      continue;
    }
    flush();
    const caption: string[] = [];
    while (++i < lines.length && lines[i]!.trim() !== ":::") caption.push(lines[i]!.trim());
    if (i >= lines.length) problems.push(`${where}: a "${open[1]}" block is never closed`);
    const html = links(inline(marks(caption.join(" "), where)));
    if (open[1] === "figure") {
      checkFigure(open[2]!, where);
      if (!open[3]) problems.push(`${where}: the figure "${open[2]}" names no screen`);
      else checkAddr(open[3], where);
      out.push({ t: "figure", kind: open[2]!, addr: open[3] ?? "", caption: html });
    } else {
      checkAddr(open[2]!, where);
      out.push({ t: "map", addr: open[2]!, caption: html });
    }
  }
  flush();
  return out;
}

const bodyOf = (title: string, md: string, where: string): Body => {
  const bs = blocks(md.replace(/<!--[\s\S]*?-->/g, ""), where);
  return { title, blocks: bs, words: bs.reduce((a, b) => a + (b.t === "html" ? words(b.html) : 0), 0) };
};

const MARK = /<!-- section: ([\w-]+) · from: ([0-9a-f]{8}) -->/;
const stale: string[] = [];

const english = read("docs/essay.md");
const parts: Part[] = rawSections(english).map((s) => {
  const body = bodyOf(s.title, s.body, `en ${s.id}`);
  const first = body.blocks[0];
  return { id: s.id, era: first?.t === "html" && first.html.startsWith('<p class="es-years">'), ...body };
});
const hashes = new Map(rawSections(english).map((s) => [s.id, textHash(s.raw)]));
for (const lang of TRANSLATIONS) {
  for (const s of rawSections(readIf(`docs/${lang}/essay.md`))) {
    const m = MARK.exec(s.body);
    if (!m) throw new Error(`export-essay: the ${lang} part "${s.title}" names no English part`);
    const part = parts.find((p) => p.id === m[1]);
    if (!part) problems.push(`${lang} "${s.title}": no English part "${m[1]}"`);
    else if (m[2] !== hashes.get(part.id)) stale.push(`${lang} ${part.id}`);
    else part[lang] = bodyOf(s.title, s.body, `${lang} ${part.id}`);
  }
}
if (problems.length) throw new Error(`export-essay: ${problems.length} problems\n${problems.join("\n")}`);

const target = path.join(import.meta.dirname, "..", "src", "generated", "essay.json");
fs.writeFileSync(target, JSON.stringify({ parts }));
const size = fs.statSync(target).size;
const figures = parts.flatMap((p) => p.blocks).filter((b) => b.t !== "html").length;
const inLang = (lang: Translation) => `${parts.filter((p) => p[lang]).length} in ${lang}`;
console.log(
  `export-essay: ${parts.length} parts (${parts.filter((p) => p.era).length} eras), ${parts.reduce((a, p) => a + p.words, 0)} words, ${figures} figures and cards; ${TRANSLATIONS.map(inLang).join(", ")}${stale.length ? `; stale: ${stale.join(", ")}` : ""}; ${(size / 1000).toFixed(1)} kB -> ${target}`,
);
