# Relation brief: verify candidate pairs

The project maps science fiction through a corpus of 935 works. A **relation** links an earlier
work to a later one that demonstrably drew on it, answered it, subverted it, rewrote it, paid it
homage or continued it. The record research left leads: quotes from sources that name another
corpus work. Your job is to check each candidate pair against its sources and decide whether it is
a relation, and of what kind. You write one file per pair.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write each file whole, with Write, as
soon as you finish that pair.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   section 8 ("Relations between works") in full.
2. Your batch file. Each pair has the earlier work (`source`) and the later one (`target`), with
   title, year, authors and level, the leads that name it (the quote, its source and which record
   reported it) and, sometimes, `flags` to check.

## For each pair

Work **one pair at a time**. At most three page fetches and one search per pair.

- **Check the claim.** Open the lead's source and read the passage. Decide whether it states a link
  between these two works: the later author drew on, answered, rewrote or continued the earlier
  work, or scholarship says so. Drop the pair when the source only notes a resemblance or a
  comparison ("reminiscent of", "often compared to"): similarity is not influence. Also drop it
  when the link is between the authors in general rather than these works, or runs through a film.
- **Direction.** The relation points forward in time. Confirm which work came first; for `flags`
  such as "same year", find out.
- **Type:** `influence`, `response`, `subversion`, `rewriting`, `homage` or `continuation`, as
  section 8 defines them. A story later expanded by its own author into a novel is `rewriting`. A
  sequel by the same author outside a recorded series is `continuation`; say in `notes` that the
  two may form a series.
- **Evidence:** `documented` when the author said so or scholarship agrees, with at least one
  source; `contested` when sources disagree, with sources on both sides; `inferred` only when no
  source states it and you can argue it from the texts, which should be rare here.
- **Strength:** 1 for a minor or partial link, 2 for a significant one, 3 when the later work is
  hard to imagine without the earlier.
- **Description:** in English, at most 50 words: what the later work takes from or does with the
  earlier one, and who says so.
- **Sources:** the pages that support it, each with a short note of what it says. A better source
  than the lead's (the author's own statement, a scholarly study, the SFE) is welcome.

## Output

One file per pair, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\relations\verified\<pair>.json`,
where `<pair>` is the batch's `pair` value (for example `the-sentinel--2001-a-space-odyssey`):

```json
{
  "pair": "earlier-id--later-id",
  "decision": "keep",
  "relation": {
    "source": "earlier-id",
    "target": "later-id",
    "type": "influence",
    "evidence": "documented",
    "strength": 2,
    "description": "At most 50 words.",
    "sources": [{ "label": "The Encyclopedia of Science Fiction, entry \"...\"", "url": "https://...", "note": "What it says." }]
  },
  "reason": null,
  "notes": null
}
```

For a dropped pair, `decision` is `drop`, `relation` is null and `reason` says why in a sentence.
If the direction turns out reversed, keep the pair's file name but swap `source` and `target` in
`relation` and say so in `notes`. The values above are illustrations. When you finish, reply with
one line per pair: pair, decision, type, evidence, strength.
