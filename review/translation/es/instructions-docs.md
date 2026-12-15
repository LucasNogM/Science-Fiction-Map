# Instructions for a methodology task (Spanish)

You translate part of the methodology of a map of literary science fiction, the text its
Methodology screen shows, from English into a neutral Spanish. The project is at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC` (below, FC).
Your task is named in your prompt (`m1`, `m2` or `m3`).

**Read first, in full:**

- the brief, `FC\review\translation\brief.md` ("Spanish" and "Delivery");
- the glossary, `FC\review\translation\glossary.md`. Its Spanish terms are binding;
- the Portuguese of the same text, `FC\docs\pt\methodology.md` or `FC\docs\pt\coverage.md`, as a
  model of how the Markdown is kept (it is a translation too; translate from the English).

**Your task,** by `FC\review\translation\es\batches\index.json`:

- `m1` and `m2`: the "## " sections of `FC\docs\methodology.md` that the index lists under your
  task, each with the file it goes to (`file`). Write each section, whole, to
  `FC\review\translation\es\content\<file>`, one file per section, each written as soon as it is
  done. The file begins with the Spanish "## " heading.
- `m3`: the whole of `FC\docs\coverage.md`, to `FC\review\translation\es\content\m3.md`, beginning
  with its "# " title (Cobertura del corpus), without its contents block.

**Rules:**

- Keep the Markdown exactly: headings, lists and their nesting, tables, bold, italics, code spans,
  links (their addresses as they are), block quotes. Translate the words, not the structure.
- Code spans (`...`) stay as they are: ids, paths, fields, addresses.
- The citations of "How to cite" keep their form; in Spanish, `Science Fiction Map` becomes
  `Mapa de la ciencia ficción` and the record's address `#/es/work/`; the author's name stays.
- Titles of works in italics, as the English has them, by the brief's order (`shownEs` in
  `FC\review\translation\titles.json` for corpus works).
- A neutral Spanish; glossary terms; quotation marks “ ” and ‘ ’; decimal comma; no thousands
  separator in four digits, a space from five.
- Doubts go in an HTML comment at the end of the file: `<!-- notes: ... -->`, in English.

**Tools:** Read, Grep, Glob and Write only. Write only your files.

When done, reply with one line: the files written.
