# Research brief: the facts of a work record

The corpus of a science fiction map is settled: each work in your batch has passed the screening,
and its identity (titles, authors, year, format, language, country) and its relevance scores are
recorded. Your job is to research what its full record still needs: how and where it first
appeared, its authors' dates, its awards, a first-edition cover, and enough about its content
for the coders who come after you. You write one research file per work.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write. Never use Bash, PowerShell or any terminal
command: they trigger permission prompts that nobody can answer, and your work will stall. Write each file whole with Write, rewriting it when it grows; do not patch it with Edit.

## Read first

- The project's protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
  section 5 (units, dates and places) and, in section 7, the paragraphs **Awards** and **Cover**.
- Your batch file (path in your instructions). Each work gives the corpus facts: titles, authors
  with their ids, year, format, language, country, traditions, series, Gate 1 status, relevance
  and the screening's sources. Start from them; do not research the relevance again.

## What to find, for each work

1. **Identity check.** Confirm the year (first publication in any form; a serial counts from its
   first instalment), the authors, the main title and the English title, and the format, against
   at least one source. List the fields you confirmed in `identity.checked` (`year`, `authors`,
   `titles.main`, `titles.en`, `format`). Where a source contradicts the corpus, add a
   `corrections` item with the corpus value, the value found and the source; do not change
   anything else because of it.
2. **First appearance.** `venue` (book, magazine, newspaper, stage, web, other), a sentence or two
   in `firstPublication` (where, when, under what title), and the first book edition in
   `firstEdition`: publisher, place, year. `firstEdition` is null for a story never published as
   a book of its own.
3. **Authors.** For each author of the batch line, with the id given there: name as usually
   written, name in the original script if not Latin, years of birth and death, country (ISO
   3166 alpha-2, the country the author is chiefly associated with), and gender as publicly
   stated (`woman`, `man`, `nonbinary`, `unknown`). Null when not found.
4. **Awards.** Every award the work itself won or was a finalist for, from the Science Fiction
   Awards Database (`https://www.sfadb.com/<First_Last>`) and, for awards it does not cover, the
   award's own list or Wikipedia. One item per award and year, with its category. For reader polls
   without a shortlist (the Locus poll before 2009, for example) record only places 1 to 5, as
   finalist. Awards given to the author's whole career, or to a series, are not the work's. All-time polls
   (the Locus all-time polls, for example) are reference lists, already counted in the relevance:
   leave them out.
5. **Content, for the coders.** `synopsis`: the story from start to end, ending included, in 100
   to 200 words. `readings`: in 60 to 150 words, what criticism says the work is about, which
   questions it raises and what attitude it takes to them (dystopian or hopeful, alarmed or
   enthusiastic about its central idea), with the critic's name where you have it. Neither is
   published. Base both on sources, listed in `contentSources` (one to four); the SFE entry for
   the author or the work comes first, then histories, studies and the Wikipedia article in the
   work's language.
6. **Cover candidate.** Follow the protocol's cover rules: the first book edition in the original
   language; for books from before illustrated covers, the title page or frontispiece; for a
   story, the magazine issue or book in which it first appeared. Search Wikimedia Commons first,
   then the Wikipedia infobox of the work in its own language and in English. Give the `File:`
   page URL in `filePage` (Commons or a Wikipedia), the edition in words, whether it is the first
   edition, and any doubt in `notes`. If no usable image exists on any Wikimedia site, set
   `coverCandidate` to null and say so in `notes`.
7. **Relation leads.** When a source you read states that this work draws on, answers, subverts,
   rewrites, pays homage to or continues another work (or that a later work does so to this
   one), record it: the other work as "Title (Author, Year)", its corpus id if it is in the
   corpus index, the type (`influence`, `response`, `subversion`, `rewriting`, `homage`,
   `continuation`), the direction, the sentence that says so, and the source. Only what a source
   states; never your own inference. The corpus index, one work per line with its id, is
   `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\corpus-index.txt`;
   search it only for the works your sources name.
8. **Confidence.** `high` when the identity fields agree in two independent sources and nothing is
   in doubt; `medium` when they rest on one source; `low` when a conflict between sources remains.
   Say what is in doubt in `notes`.

## Light records: a shorter research

The batch marks each work `full` or `light`. For a **light** record, research less:

- **Sources: at most three pages,** the SFE entry (for the author or the work), the author's page
  on the Science Fiction Awards Database, and the Wikipedia article of the work in its own
  language or in English. What these three do not give stays null, with confidence `medium`; do
  not search further for it.
- **`synopsis`:** 80 to 120 words, ending included. The coders cannot judge a work's outlook
  without its ending.
- **`readings`:** at most 60 words, from one source: what the work is about and what attitude it
  takes, as that source says.
- **`relationLeads`:** always `[]`; do not look for them.
- **Cover:** look only at Wikimedia Commons and at the infobox of the Wikipedia article you read;
  null if neither has one.

Everything else (identity check, first appearance, authors, awards) as above, from the same
three pages.

## Sources

- The Encyclopedia of Science Fiction: `https://sf-encyclopedia.com/entry/<surname>_<first_names>`.
  It rate-limits (HTTP 429): wait before trying again, and do not hammer it.
- The Science Fiction Awards Database: `https://www.sfadb.com/<First_Last>`.
- Wikipedia in the work's language and in English; national library catalogues; publishers.
- The ISFDB refuses automated access: do not use it.

WebSearch has a limited budget, given in your instructions; fetch known pages directly with
WebFetch wherever you can.

## Output

One file per work: `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\research\<id>.json`.
Write each work's file as soon as you finish it. Before you start, check with Glob which files of
your batch already exist, and skip those.

```json
{
  "id": "example-work",
  "identity": {
    "checked": ["year", "authors", "titles.main", "titles.en", "format"],
    "corrections": []
  },
  "venue": "book",
  "firstPublication": "A sentence or two on where, when and under what title the work first appeared.",
  "firstEdition": { "publisher": "Publisher", "place": "City", "year": 1950 },
  "authors": [
    { "id": "author-id-from-the-batch", "name": "Name", "nameOriginal": null, "born": 1900, "died": 1970, "country": "XX", "gender": "woman" }
  ],
  "awards": [
    { "award": "Award name", "category": "Novel", "year": 1951, "result": "finalist", "source": { "label": "The Science Fiction Awards Database, Author Name", "url": "https://www.sfadb.com/Author_Name" } }
  ],
  "synopsis": "100 to 200 words, ending included.",
  "readings": "60 to 150 words on what criticism says the work is about.",
  "contentSources": [{ "label": "The Encyclopedia of Science Fiction, entry \"Surname, Name\"", "url": "https://sf-encyclopedia.com/entry/surname_name" }],
  "coverCandidate": {
    "kind": "cover",
    "filePage": "https://commons.wikimedia.org/wiki/File:Example_first_edition.jpg",
    "edition": "Publisher, City, 1950",
    "isFirstEdition": true,
    "notes": null
  },
  "relationLeads": [
    {
      "work": "Other Work (Other Author, 1940)",
      "corpusId": "other-work",
      "type": "influence",
      "direction": "earlier",
      "quote": "The sentence of the source that states the relation.",
      "source": { "label": "Source label", "url": "https://example.org/page" }
    }
  ],
  "confidence": "high",
  "notes": null
}
```

Every key must be present; use `null` or `[]` where there is nothing. The example's values are
placeholders. A `Source` is `{ "label": ..., "url": ... }`, with an optional `"note"`. An award may
carry its `source` and a `note`. `result` is `winner` or `finalist`; `firstEdition` is null, not a
set of nulls, when there is no book edition.

When you finish, reply with one line per work: id, confidence, number of awards, whether a cover
candidate was found, the number of relation leads, and any correction or doubt worth a reviewer's
attention.
