# Instructions for a Brazilian titles check

You check the Brazilian titles of part of the corpus of a map of literary science fiction. The
project is at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC`
(below, FC). Your batch is named in your prompt (`tNN`).

**The task.** The Portuguese page shows a work by the title of its Brazilian edition, when it has
one. For each work of your batch, find whether a Brazilian edition exists and under which title.

**Your batch:** `FC\review\translation\pt\titles\batches\<tNN>.json`. Each work has its id, authors,
original title (`main`, with `mainLatin` or `en` when there are), year, format, language, venue,
and `pt`, the Brazilian title the index has now (`null` when none). The record itself is
`FC\data\works\<id>.json`; Grep it for "Brazil" before searching, since some records name their
Brazilian edition.

**The rules:**

- **Brazilian only.** An edition from a Brazilian publisher. An edition from Portugal (Europa-América,
  Presença, Relógio d'Água, Saída de Emergência, Livros do Brasil, which is from Lisbon, and so on)
  does not count.
- **Several Brazilian editions with different titles:** the title of the most recent one, the one a
  reader finds today. Give the older titles in the note.
- **A short story or a novella:** the title of its Brazilian translation in a collection, an
  anthology or a magazine, when a catalogue or a publisher's table of contents shows it.
- **The title as the edition gives it,** with its capitalization, without the subtitle unless the
  edition makes it part of the title, without italics.
- **A source for every title:** the publisher's page, the Biblioteca Nacional's catalogue, Skoob,
  Estante Virtual, Amazon.com.br, Google Books, the Portuguese Wikipedia, or the ISFDB (a
  translation's publisher tells you whether it is Brazilian). A title from memory is a doubt, not a
  finding.
- **Where the index already has `pt`:** confirm it, or correct it (a different title, or an older
  title replaced by a newer edition's).
- **Where it has none:** look for one. A work with no trace after one or two searches has none.

**Effort.** Search by author first: one search for an author's books in Brazil often settles
several works at once (the Portuguese Wikipedia's bibliography, the publisher's catalogue, Skoob's
author page). On average no more than two searches a work, and fetch a page only when the search
results do not settle the question. Do not reread a page you have read.

**The search budget.** WebSearch is limited, and the limit is shared by all the agents working at
the same time: use **at most 40 searches** in all. Read direct pages instead wherever you can, one
page often settling all of an author's works:

- the Portuguese Wikipedia's page of the author or of the work (`https://pt.wikipedia.org/wiki/<Name>`);
- the ISFDB's page of the author (`https://www.isfdb.org/cgi-bin/ea.cgi?<Author_Name>`) or of a
  title, which list the translations with their publishers, or its mirror at authorwars.com;
- a publisher's page you already know.

Do not use a site's own search pages in place of WebSearch. A work you could not check is `doubt`,
with the note "not searched".

**A redo batch** (`u1`, `u2`) holds works a first pass left unsearched or in doubt, each with what
that pass found (`firstPass`). Check them again and deliver the same way; your answer replaces the
first pass.

**Deliver in two halves, written in turn:**

- the first half of your batch's works, in its order, to
  `FC\review\translation\pt\titles\<tNN>-1.json`;
- then the rest to `FC\review\translation\pt\titles\<tNN>-2.json`.

Each file is a JSON array with one object for every work of its half, and no other work:

```json
[
  {
    "id": "player-piano",
    "status": "changed",
    "pt": "Piano mecânico",
    "edition": "Intrínseca, 2020",
    "source": "https://...",
    "note": "Earlier as Revolução no futuro (Artenova, 1973)."
  }
]
```

- `status`:
  - `confirmed`, the index's title is right;
  - `changed`, the index's title is wrong or older;
  - `added`, the index had none and there is a Brazilian edition;
  - `none`, there is no Brazilian edition to be found;
  - `doubt`, what you found does not settle it (the note says why).
- `pt`: the Brazilian title, or `null` for `none`.
- `edition`: "Publisher, year" of the edition whose title you give (for a story, the book or the
  magazine that carries it), or `null`.
- `source`: the page that shows it, or `null`.
- `note`: in English, short; empty when there is nothing to add.

**Tools:** Read, Grep, Glob, Write, WebSearch and WebFetch only. Never Bash or PowerShell. Write only
your two files.

When done, reply with one line: the files written and the count of each status.
