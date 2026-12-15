# Instructions for a record batch (Spanish)

You translate the records of a map of literary science fiction from English into a neutral Spanish.
The project is at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC`
(below, FC). Your batch is named in your task (`rNN`).

**Read first, in full:**

- the brief, `FC\review\translation\brief.md`. It governs everything; its "Spanish" section and its
  "Delivery" section, which describes the bulk format you use;
- the glossary, `FC\review\translation\glossary.md`. Its Spanish terms are binding;
- two approved deliveries, as models of the style: `FC\review\translation\es\works\frankenstein.json`
  and `FC\review\translation\es\works\solaris.json`.

**Your batch:** `FC\review\translation\es\batches\<rNN>.json`. It is a list of records. Each record
has:

- `titles` and `shownTitle`, the title the Spanish page shows for that work (the Spanish edition's,
  found beforehand: you do not search for it);
- `authors`, `year`, `language` (the work's original language), `format`, `level` and `record`
  (full or light);
- `significanceIsSpoiler`;
- `codes`;
- `texts`: each with a `path`, a `role` and the `en` text.

To cite another corpus work, look up its `shownEs` title in `FC\review\translation\titles.json`
(Grep it by id or by English title).

**Work one record at a time.** Translate every text of a record. Then immediately Write
`FC\review\translation\es\works\<id>.json` as
`{ "texts": { "<path>": "<Spanish>", ... }, "notes": "..." }`. Only then go on to the next record.
Never hold several records before writing. No `title` field: the titles are settled.

**The rules that matter most** (the brief has them all):

- A neutral Spanish, the same in Spain and Latin America: no *vosotros*, no *vos*, no regional
  words or idioms; where the two differ, the word understood in both.
- Say exactly what the English says, in plain, exact prose.
- Use the glossary terms. Name codes in lower case.
- Use `shownTitle` and `shownEs` for titles, without italics.
- No markup.
- Quotation marks “ ” and ‘ ’; decimal comma (0,55); no thousands separator in four digits, a
  space from five (1667, 10 579).
- *la ciencia ficción*, abbreviated CF; *novum* invariable; an English *novel* is a *novela*, a
  *novella* a *novela corta*.
- The `texts.*` fields are at most 75 words.
- Keep the spoilers where they are; the premise tells no ending.
- Titles of reference books, lists and series without a Spanish edition stay as the English gives
  them: "Pringle's 100 Best Novels" is "las 100 Best Novels de Pringle", "Roberts's History" is "la
  History de Roberts", never a translation that reads as a description.
- Follow the Spanish sentence, not the English one: no calques; recast a sentence whose English
  order reads badly, and keep each phrase attached to what it modifies, so that no reading is
  ambiguous.
- Names, coined terms and quotations come from the work's published Spanish translation, else from
  the original, never from the English record's wording. Search only where the brief says it is
  worth it: **at most 10 WebSearch calls for your whole batch**, since WebSearch is shared by all
  the agents at work and the titles search needs it; a form you could not confirm goes in the
  notes.
- Some works' Spanish titles are still being searched: use `shownTitle` and `shownEs` as they are
  now; the citations are brought up to date afterwards.
- The `notes` are in English: doubts, choices and every form not confirmed in a published
  translation. Leave them empty if there are none.

**Tools:** Read, Grep, Glob, Write, WebSearch and WebFetch only. Never Bash or PowerShell. Write only
the files of your records.

When done, reply with one line: how many records you wrote, and any you could not finish.
