# Relation brief: short search from the context works

The project maps science fiction through a corpus of 935 works. A **relation** links an earlier
work to a later one that demonstrably drew on it, answered it, subverted it, rewrote it, paid it
homage or continued it. The 574 context works had a light research that looked for no relations.
Your job is a short search, for each work in your batch, of the relations it has with other works
of the corpus, in both directions. You write one file per work.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob, Grep and Write (load WebSearch and WebFetch with
ToolSearch if they are not loaded). Never use Bash, PowerShell or any terminal command: they
trigger permission prompts that nobody can answer, and your work will stall. Write each file whole,
with Write, as soon as you finish that work.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   section 8 ("Relations between works") only: find its line with Grep (`^## 8`) and read from
   there to the next `## ` heading.
2. Your batch file. Each work has its id, title, original title, year, authors, language and
   `knownPairs`: the relations already recorded for it. Do not repeat them.

Do not read the corpus index whole. It is at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\work-index.txt`,
one line per work (id | title | original title | year | authors | tradition | level | novum codes).
When a source names another work, check whether it is in the corpus with Grep on that file
(case-insensitive, a distinctive word of the title or the author's surname), and take its id from
the matching line. A relation can only link two works of the index.

## For each work

Work **one work at a time**, about five minutes each. At most three page fetches and one search
per work.

- **Where to look, in this order:**
  1. the English Wikipedia article on the work (or on its author, when the work has none),
     especially the sections on influences, reception and legacy;
  2. for a work not written in English, the Wikipedia article in its original language;
  3. the work's or the author's entry in The Encyclopedia of Science Fiction
     (sf-encyclopedia.com). The SFE often refuses connections (HTTP 429) when many agents use it:
     if it does, do not retry; say so in `notes` and go on.
  4. one search, such as "<title> influenced by" or "<title> <author> inspired", when the pages
     above say nothing.
- **What counts:** a source that states a link between this work and another work of the index:
  an earlier work it drew on, answered or rewrote, or a later work that drew on it, answered it,
  subverted it, rewrote it, paid it homage or continued it. Similarity or comparison is not a
  relation ("in the tradition of", "recalls", "often compared to"). Links between authors in
  general, links through films, and the order within a series do not count.
- **How many:** at most four relations per work: the strongest and best documented. **None is a
  normal answer** for a minor work: most context works will have none or one. Do not stretch a
  comparison into a relation.
- **Each relation:** `source` (the earlier work), `target` (the later), `type`, `evidence`,
  `strength` and `description` as section 8 defines them, and `sources`. The work of your batch can
  be either the source or the target. The description is in English, at most 50 words: what the
  later work takes from or does with the earlier one, and who says so. `documented` needs at least
  one source; `contested`, sources on both sides.

## Output

One file per work, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\relations\context-search\<id>.json`,
also when no relation was found:

```json
{
  "work": "context-work-id",
  "relations": [
    {
      "source": "earlier-id",
      "target": "later-id",
      "type": "influence",
      "evidence": "documented",
      "strength": 1,
      "description": "At most 50 words.",
      "sources": [{ "label": "...", "url": "https://...", "note": "What it says." }]
    }
  ],
  "searched": [{ "label": "...", "url": "https://..." }],
  "notes": null
}
```

When a source names a relation to a work that is not in the index, list it in `notes` (title,
author, year), since it may point to a gap in the corpus. The values above are illustrations. When
you finish, reply with one line per work: id, the relations found (source → target, type,
evidence), or "none".
