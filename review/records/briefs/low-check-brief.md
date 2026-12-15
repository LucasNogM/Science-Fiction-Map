# Directed check brief: records with low confidence

The project maps science fiction through a corpus of works, each with a record. The research left
a few records at low confidence because two sources disagree on an identity fact: usually the year,
sometimes the place of the first edition, the first title, the format or an author's dates. Before
the corpus is frozen, each conflict has to be settled or shown to be unsettleable. Your job is to
look for the source that settles it. You do not change any project file except your own output.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write one file per work, whole, with
Write, as soon as you finish that work.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`:
   section 5 ("Units, dates and places"), which says which date, place, title and format a work
   takes, and section 11 ("Verification and confidence").
2. Your batch file. Each work has its corpus identity (`corpus`), the research's account of the
   first publication and first edition, the fields already verified, the record's `note`, which
   describes the conflict, and the research's `proposedCorrections`.

## For each work

Work **one work at a time**. At most four searches and eight page fetches per work.

- Read the note and name the conflict in one line: which field, which values, which sources.
- Look for a source that settles it, better than those already read:
  - national library catalogues (Library of Congress, British Library, BnF, DNB, Biblioteca
    Nacional de España, Biblioteca Nacional de Chile, National Library of Poland, Russian State
    Library, National Library of Korea, and the like) and WorldCat;
  - the publisher's own records, or a copyright page reproduced in Google Books or the Internet
    Archive;
  - dated contemporary reviews (Kirkus, Publishers Weekly, newspapers), which fix a release date;
  - specialist bibliographies (Fantlab, the author's official site, scholarly editions);
  - the SFE, when the research could only read it through search excerpts.

  The ISFDB refuses automated access (HTTP 403): do not try it.
- Decide by the rules of section 5. A change needs a source of at least the same standing as the
  one it contradicts; when the sources still disagree after your search, keep the corpus value.
- Set the confidence the record deserves now: `high` if every conflict is settled, `medium` if
  nothing remains in doubt but some field is still unchecked, `low` if a conflict remains.

## Output

One file per work, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\low-check\<id>.json`:

```json
{
  "id": "example-id",
  "conflicts": [
    {
      "field": "year",
      "corpus": "1986",
      "decision": "keep",
      "value": "1986",
      "reason": "One sentence: what settles it, or why it stays as it is.",
      "sources": [{ "label": "Biblioteca Nacional, catalogue record", "url": "https://..." }]
    }
  ],
  "verified": ["year"],
  "confidence": "medium",
  "note": "The record's confidence note rewritten in two or three sentences: what was in doubt and how it stands now."
}
```

- `field` is one of `year`, `bookYear`, `firstPartYear`, `titles.main`, `titles.first`,
  `titles.en`, `format`, `country`, `language`, `series`, `authors`, or `author:<author id>.born`
  or `author:<author id>.died` for an author's dates.
- `decision` is `keep` or `change`; `value` is the value the record should have.
- `verified` lists the identity fields (`year`, `authors`, `titles.main`, `titles.en`,
  `titles.pt`, `format`) that you confirmed in a source.

The values in the example are illustrations. When you finish, reply with one line per work: id,
each conflict with its decision and value, and the new confidence.
