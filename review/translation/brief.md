# Translation brief: Portuguese (pt-BR) and neutral Spanish

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [What is translated](#what-is-translated)
- [Rules for both languages](#rules-for-both-languages)
- [Portuguese](#portuguese)
- [Spanish](#spanish)
- [Delivery](#delivery)
- [Checklist](#checklist)
<!-- /toc -->

## Introduction

The map's records are written in English. They are translated into Brazilian Portuguese and into
a neutral Spanish, for readers of the page in those languages. A translation says what the English
says, no more and no less, in the plain, exact prose of the English, so that a reader of any of the
three languages reads the same record. The terms come from the glossary
(`review/translation/glossary.md`), which binds every translator.

## What is translated

Each record's texts, given with their paths in the source file of a batch:

| Path | What it is |
|---|---|
| `relevance.justification` | why the work is relevant, with its evidence |
| `novum[n].description` | one sentence describing a speculative element of the work |
| `extrapolation` | what the novum changes in the world of the work |
| `tension.poles[n]` | one pole of the work's central tension: a short noun phrase |
| `tension.description` | the tension between the two poles |
| `questions[n].note` | where a question the work discusses shows in it |
| `stance.note` | why the work has its stance on three axes; it may tell the ending |
| `texts.premise` | the starting situation, without spoilers |
| `texts.discussion` | what the work explores |
| `texts.significance` | why the work matters to the genre; marked as a spoiler in some records |
| `boundary.note` | why the work is a boundary case of science fiction |

Not translated: ids, code ids, the names of people, and any title the rules below keep as it is.

The rest of the content, with each text's key (`<file>::<path>`) and a note on what it is, in the
task files `c1` to `c8`:

- the codebook's definitions, inclusions and exclusions (its labels come from the glossary);
- the descriptions of the eras and movements, the scopes of the traditions and the definitions of
  the subgenres (their names come from the glossary);
- the events, each a label (a short headline) and a description;
- the lineages, each a title, a summary and its steps;
- the relations between works, each a description.

The Methodology page's documents, `docs/methodology.md` and `docs/coverage.md`, are translated as
Markdown: the same headings, lists, tables, links and code spans, in the same order, with the
headings translated, the code spans as they are, and the titles of works in italics where the
English has them.

## Rules for both languages

- **Say what the English says.** Add nothing, explain nothing, leave nothing out. Where the English
  is vague, the translation is as vague; where it hedges ("perhaps", "is said to"), it hedges.
- **Keep the spoilers where they are.** A premise tells no ending in English and tells none in
  translation; a stance note or a significance marked as a spoiler may tell it, and keeps it.
- **Length.** About as long as the English; the texts of the record (premise, discussion,
  significance) are at most 60 words in English and at most 70 in translation.
- **Register.** Plain, exact, unhurried prose, as in an encyclopedia or a good review; no
  evaluative words the English does not have ("masterpiece", "genial"), no flourishes.
- **Terms.** The glossary's, always: the codes, the stance's axes, the modes, the formats, the
  traditions, the movements. A code named inside a text is in lower case, without italics.
- **Titles of works,** in the corpus or out of it, are given in this order:
  - the title of a published edition in the language (the language's section below says where
    to find it);
  - for a work written in the language, its own title;
  - for a work whose original is in the Latin alphabet, its original title, in its usual short
    form (Somnium, Altneuland, Operette morali);
  - for a work in another script, its English title, the one it is known by across languages
    (Frankenstein in Baghdad, Harmony), with the original beside it on the page.
  - The index `review/translation/titles.json` has each corpus work's main, English and Brazilian
    titles, and `shown`, the title the Portuguese page shows by this order: a Portuguese text
    citing a corpus work uses `shown`. Titles are written without italics; where a bare title
    could be misread ("for 1984"), the sentence makes it plain ("to write 1984").
- **What comes from the work, not from the English.** The records were written in English, so
  their English is the source of every translation. What they take from a work written in
  another language (a name, a term the work coins, a quotation) reaches the English through the
  work's English translation, and that translation is no authority for Portuguese or Spanish: the
  work itself and its translation in the language are.
- **Names.**
  - People (authors, critics, translators) keep the spelling the record gives them, the one the
    page shows beside the work.
  - Characters, places and the terms a work coins take, in this order:
    - the form of the work's published translation in the language, confirmed by a search;
    - for a work written in the language, its own form;
    - for a work written in English, the English form of a name, while a term with a plain
      meaning is translated (Erewhon's Musical Banks: "Bancos Musicais");
    - for a work written in another language, the original's: a term with a plain meaning is
      translated from the original (Zamyatin's *Blagodetel* is "Benfeitor" from the Russian, not
      from the English "Benefactor"), and a name keeps the original's form, romanized as the
      record romanizes it.
  - No form of one's own beyond these steps; every form not confirmed in a published translation
    is listed in the notes.
  - A search is worth it where a work has an edition in the language and a text uses a name or a
    term the work coins (Newspeak, psychohistory); at most three searches for a record. A name
    the published translation keeps as it is needs no search.
  - Real places take their usual name in the language (London: Londres; New York: Nova York,
    Nueva York).
- **Quotations** from a work written in another language come from its published translation in
  the language when there is one; otherwise they are translated from the original if it can be
  read, or from the English, which the notes then say.
- **Gender.** Follow the work and its published translation in the language, not the English
  record's grammar. Where a work makes a point of gender (*Ancillary Justice* calls everyone
  "she"), keep the point as the published translation keeps it.
- **Markup.** None: the English texts carry no markup, not even italics, and neither do the
  translations.
- **Doubts.** A doubt about a term, a title or a reading goes in the notes of the record, with what
  was chosen. Never change a glossary term in a text; raise it in the notes.

## Portuguese

- **Brazilian Portuguese,** in the current spelling.
- **Titles:** the order above, its first step the Brazilian edition (`pt` in the index for a corpus
  work; for a work outside the corpus, only an edition established beyond doubt).
- **Quotation marks:** “ ” and ‘ ’ within them; decimal comma (0,55); thousands with a point
  (1.667).
- **Words to avoid:** anglicisms where a Portuguese word is current (*performance*: desempenho;
  *insight*: percepção); the page keeps *spoiler*, *cyberpunk*, *steampunk*, *space opera*.
- **Forms:** the noun *a ficção científica*, abbreviated FC; *novum* is invariable (o novum, os
  nova only where a plural cannot be avoided).

## Spanish

- **A neutral Spanish,** understood alike in Spain and in Latin America:
  - no *vosotros* and no *vos*; no address to the reader at all;
  - where the vocabulary of the two parts, the word understood in both, or the plainer one
    (*computadora*, *automóvil*);
  - no regional slang or idiom.
- **Titles:** the order above, its first step a Spanish-language edition established beyond doubt,
  from Spain or from Latin America. For the work of each record, give its Spanish title, with the
  source that shows it, in the delivery (`title`), or say that none was found.
- **Quotation marks:** “ ” and ‘ ’ within them; decimal comma (0,55); no thousands separator in
  four digits, a space from five (1667, 10 579).
- **Forms:** *la ciencia ficción*, abbreviated CF; *novum* is invariable; the Spanish *novela* is
  the English *novel*, and the English *novella* is a *novela corta*.

## Delivery

One file per batch and language, `review/translation/sample/<language>-<batch>.json`, as JSON:

```json
{
  "frankenstein": {
    "texts": {
      "texts.premise": "the translation",
      "novum[0].description": "the translation"
    },
    "title": { "es": "Frankenstein o el moderno Prometeo", "source": "where it was found" },
    "notes": "doubts, with what was chosen; empty if none"
  }
}
```

- Every path of the source, and no other.
- `title` only in Spanish; `null` for `es` when no Spanish edition was found.
- The file is written once, complete; nothing else is written.

The bulk translation (stage 9.1 on) delivers differently, so that every record is saved as soon as
it is done:

- **Records:** one file per record, `review/translation/<language>/works/<id>.json`, with `texts`,
  `notes` and, in Spanish, `title`, as above; each written once, right after the record is
  translated, before the next one is read.
- **The rest of the content:** for a task `cN`, a JSON object of key and translation, with a
  `_notes` key for the doubts, in two halves written in turn: `content/cN-1.json`, then
  `content/cN-2.json`, under `review/translation/<language>/`.
- **The documents:** the Markdown of the task's sections, `content/mN.md`.

## Checklist

- [ ] Every path of every record translated, none added.
- [ ] Glossary terms used; codes named in lower case.
- [ ] Titles by the rules of the language, without italics.
- [ ] Spoilers neither added nor removed; the premise tells no ending.
- [ ] Each text about as long as its English.
- [ ] Quotation marks and numbers in the language's form.
- [ ] Doubts in the notes.
