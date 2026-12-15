# Relation brief: directed search from the core works

The project maps science fiction through a corpus of 935 works. A **relation** links an earlier
work to a later one that demonstrably drew on it, answered it, subverted it, rewrote it, paid it
homage or continued it. The 72 core works are the corpus's most influential works, and the record
research found only part of their relations. Your job is to search, for each core work in your
batch, the relations it has with other works of the corpus, in both directions. You write one file
per core work.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write each file whole, with Write, as
soon as you finish that work.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   section 8 ("Relations between works") in full.
2. The corpus index, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\work-index.txt`:
   one line per work (id, title, original title, year, authors, tradition, level, novum codes). A
   relation can only link two works of this index.
3. Your batch file. Each core work has its id, title, year and authors, and `knownPairs`: the
   pairs already found for it. Do not repeat them.

## For each core work

Work **one work at a time**. At most four page fetches and two searches per work.

- **Where to look:** the work's entry or its author's entry in The Encyclopedia of Science Fiction
  (sf-encyclopedia.com), and the English Wikipedia article on the work, especially the sections on
  influences, reception and legacy. One search such as "<title> influence on" may find a study or
  an interview.
- **What counts:** a source that states a link between this work and another work of the index:
  an earlier work it drew on, answered or rewrote, or a later work that drew on it, answered it,
  subverted it, rewrote it, paid it homage or continued it. Similarity or comparison is not a
  relation. Links between authors in general, links through films, and order within a series of
  the index do not count.
- **How many:** at most six relations per core work: the strongest and best documented.
- **Each relation:** `source` (the earlier work), `target` (the later), `type`, `evidence`,
  `strength` and `description` as section 8 defines them, and `sources`. The description is in
  English, at most 50 words: what the later work takes from or does with the earlier one, and who
  says so. `documented` needs at least one source; `contested`, sources on both sides.

## Output

One file per core work, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\relations\core-search\<id>.json`:

```json
{
  "work": "core-work-id",
  "relations": [
    {
      "source": "earlier-id",
      "target": "later-id",
      "type": "response",
      "evidence": "documented",
      "strength": 2,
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
you finish, reply with one line per core work: id, the relations found (source → target, type,
evidence).
