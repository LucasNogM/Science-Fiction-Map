// Builds the Portuguese and Spanish essays the page reads, docs/pt/essay.md and docs/es/essay.md,
// from their parts in review/essay/translation/<lang>/<part>.md, where they are edited one part per
// file (the part's id is the slug of the English heading, as in docs/essay.md).
//
// Each part is first checked against its English part: the same works linked in the same order,
// the same links to the map, the same figures and cards (::: lines), and no line that Markdown would
// read as a list item (a line starting "1910." or "- "). A language with a problem is not written.
// Each part is then marked with the hash of the English it translates
// (`<!-- section: <id> · from: <hash> -->`), the mark by which scripts/export-essay.ts leaves out a
// part whose English has changed since and shows the English instead.
//
//   node scripts/essay-translations.ts           checks, then writes both files
//   node scripts/essay-translations.ts --check   checks only

import fs from "node:fs";
import path from "node:path";

import { rawSections } from "./lib/md.ts";
import { slug } from "./lib/toc.ts";
import { LANGUAGE_NAME, textHash, TRANSLATIONS, type Translation } from "./lib/translation.ts";

const root = path.join(import.meta.dirname, "..", "..");
const read = (rel: string) => fs.readFileSync(path.join(root, rel), "utf8").replace(/\r\n/g, "\n");
const checkOnly = process.argv.includes("--check");

const TITLE: Record<Translation, string> = { pt: "Séculos imaginando o amanhã", es: "Siglos imaginando el mañana" };
const CONTENTS: Record<Translation, string> = { pt: "Sumário", es: "Índice" };

const works = (md: string) => [...md.matchAll(/\]\(work:([a-z0-9-]+)\)/g)].map((m) => m[1]!);
const maps = (md: string) => [...md.matchAll(/\]\(map:([^)\s]+)\)/g)].map((m) => m[1]!);
/** A figure or card by its kind and address, its caption aside. */
const blocks = (md: string) =>
  md
    .split("\n")
    .filter((l) => l.startsWith(":::"))
    .map((l) => l.trim().split(/\s+/).slice(0, 3).join(" "));

const english = rawSections(read("docs/essay.md"));
let failed = false;

for (const lang of TRANSLATIONS) {
  const problems: string[] = [];
  const parts: { id: string; title: string; body: string; hash: string }[] = [];
  for (const en of english) {
    const rel = `review/essay/translation/${lang}/${en.id}.md`;
    if (!fs.existsSync(path.join(root, rel))) {
      problems.push(`${rel}: missing`);
      continue;
    }
    const text = read(rel).trim();
    const nl = text.indexOf("\n");
    const title = text.slice(0, nl < 0 ? undefined : nl).replace(/^## /, "").trim();
    const body = nl < 0 ? "" : text.slice(nl + 1).trim();
    const same = (what: string, a: string[], b: string[]) => {
      if (a.join("|") !== b.join("|")) problems.push(`${rel}: the ${what} differ from the English\n  en: ${a.join(" ")}\n  ${lang}: ${b.join(" ")}`);
    };
    same("work links", works(en.body), works(body));
    same("map links", maps(en.body), maps(body));
    same("figures and cards", blocks(en.body), blocks(body));
    body.split("\n").forEach((line, i) => {
      if (/^(\d+[.)]|[-+*]) /.test(line)) problems.push(`${rel}:${i + 3}: a line Markdown reads as a list: ${line.slice(0, 60)}`);
    });
    parts.push({ id: en.id, title, body, hash: textHash(en.raw) });
  }
  console.log(`essay-translations ${lang}: ${parts.length} of ${english.length} parts, ${problems.length} problems`);
  for (const p of problems) console.log(`  ${p}`);
  if (problems.length) {
    failed = true;
    continue;
  }
  if (checkOnly) continue;
  const out = [
    `# ${TITLE[lang]}`,
    "",
    `<!-- The ${LANGUAGE_NAME[lang]} of docs/essay.md, shown on the page's Essay screen. Each part names the English part it translates and that English's hash; web/scripts/export-essay.ts leaves out a part whose English has changed since. -->`,
    "",
    `**${CONTENTS[lang]}**`,
    "",
    "<!-- toc -->",
    ...parts.map((p) => `- [${p.title}](#${slug(p.title)})`),
    "<!-- /toc -->",
    "",
    ...parts.flatMap((p) => [`## ${p.title}`, `<!-- section: ${p.id} · from: ${p.hash} -->`, "", p.body, ""]),
  ];
  fs.writeFileSync(path.join(root, `docs/${lang}/essay.md`), out.join("\n"));
  console.log(`  -> docs/${lang}/essay.md`);
}
if (failed) process.exitCode = 1;
