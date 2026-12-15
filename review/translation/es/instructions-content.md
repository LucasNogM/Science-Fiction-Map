# Instructions for a content task (Spanish)

You translate part of the content of a map of literary science fiction from English into a neutral
Spanish. The project is at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC`
(below, FC). Your task is named in your prompt (`cN`).

**Read first, in full:**

- the brief, `FC\review\translation\brief.md`. It governs everything; see "What is translated",
  "Spanish" and "Delivery";
- the glossary, `FC\review\translation\glossary.md`. Its Spanish terms are binding.

**Your task:** `FC\review\translation\es\batches\<cN>.json`. It holds:

- `about`: what the texts are;
- `items`: each with a `key` (`<file>::<path>`), the `en` text and a `context` saying what it is.

**Deliver in two halves, written in turn:**

- the first half of the items, as one JSON object of key and translation, with a `_notes` key for
  your doubts (in English; empty if none), to `FC\review\translation\es\content\<cN>-1.json`;
- then the rest, the same way, to `FC\review\translation\es\content\<cN>-2.json`.

Every key of the task appears in exactly one half, and no other key appears.

**Rules:**

- A neutral Spanish, the same in Spain and Latin America: no *vosotros*, no *vos*, no regional
  words.
- Say exactly what the English says, in plain, exact prose.
- Use the glossary terms. A code named inside a text takes its glossary label, in lower case.
- Titles of works follow the brief's order, using `shownEs` from `FC\review\translation\titles.json`
  for corpus works (Grep it by id or English title). No italics, no markup.
- Names, coined terms and quotations follow the brief's rules ("What comes from the work, not from
  the English").
- A lineage's name, where it appears, is the one its own task gives it (`lineages.json::[i].title`);
  in the relations, translate the lineage's English name plainly.
- Quotation marks “ ” and ‘ ’; decimal comma; no thousands separator in four digits, a space from
  five.

**Tools:** Read, Grep, Glob, Write, WebSearch and WebFetch only (few searches: WebSearch is shared by
all the agents at work). Never Bash or PowerShell. Write only your two files.

When done, reply with one line: the files written.
