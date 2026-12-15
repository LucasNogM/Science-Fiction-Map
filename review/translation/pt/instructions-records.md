# Instructions for a record batch (Portuguese)

You translate the records of a map of literary science fiction from English into Brazilian
Portuguese. The project is at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC`
(below, FC). Your batch is named in your task (`rNN`).

**Read first, in full:**

- the brief, `FC\review\translation\brief.md`. It governs everything, and its "Delivery" section
  describes the bulk format you use;
- the glossary, `FC\review\translation\glossary.md`. Its terms are binding;
- two approved deliveries, as models of the style: `FC\review\translation\pt\works\frankenstein.json`
  and `FC\review\translation\pt\works\we.json`.

**Your batch:** `FC\review\translation\pt\batches\<rNN>.json`. It is a list of records. Each record
has:

- `titles` and `shownTitle`, the title the Portuguese page shows for that work;
- `authors`, `year`, `language` (the work's original language), `format`, `level` and `record`
  (full or light);
- `significanceIsSpoiler`;
- `codes`;
- `texts`: each with a `path`, a `role` and the `en` text.

To cite another corpus work, look up its `shown` title in `FC\review\translation\titles.json` (Grep
it by id or by English title).

**Work one record at a time.** Translate every text of a record. Then immediately Write
`FC\review\translation\pt\works\<id>.json` as
`{ "texts": { "<path>": "<Portuguese>", ... }, "notes": "..." }`. Only then go on to the next record.
Never hold several records before writing.

**The rules that matter most** (the brief has them all):

- Say exactly what the English says, in plain, exact prose.
- Use the glossary terms. Name codes in lower case.
- Use `shownTitle` and `shown` for titles, without italics.
- No markup.
- Quotation marks “ ” and ‘ ’; decimal comma; thousands with a point.
- The `texts.*` fields are at most 70 words.
- Keep the spoilers where they are; the premise tells no ending.
- Titles of reference books, lists and series without a Brazilian edition stay as the English
  gives them: "Pringle's 100 Best Novels" is "os 100 Best Novels de Pringle", "Roberts's History"
  is "a History de Roberts", never a translation that reads as a description.
- Follow the Portuguese sentence, not the English one: no calques ("decaiu em", "por quem …
  esquadrinham"); recast a sentence whose English order reads badly, and keep each phrase
  attached to what it modifies, so that no reading is ambiguous.
- Names, coined terms and quotations come from the work's published Brazilian translation, else
  from the original, never from the English record's wording. Search only where the brief says it
  is worth it, at most three searches for a record.
- The `notes` are in English: doubts, choices and every form not confirmed in a published
  translation. Leave them empty if there are none.

**Tools:** Read, Grep, Glob, Write, WebSearch and WebFetch only. Never Bash or PowerShell. Write only
the files of your records.

When done, reply with one line: how many records you wrote, and any you could not finish.
