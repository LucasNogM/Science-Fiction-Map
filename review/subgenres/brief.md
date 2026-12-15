# Subgenre classification: brief for the coders

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [The subgenres](#the-subgenres)
- [Rules](#rules)
- [Sources](#sources)
- [Output](#output)
<!-- /toc -->

## Introduction

The project maps 935 works of literary science fiction. Each work now gets its subgenres: none to
three, from a closed list. You classify one batch of about 30 works,
`review/subgenres/batches/sg-NN.json`, and write one file of results. Change no other file.

A subgenre is a recognised set of conventions of setting, tone and plot. The project already
records the speculative elements of each work as novum codes (the `novum` list in your batch:
time travel, alien contact, artificial intelligence…) and the literary movements it belongs to
(`movements`). Those are not subgenres, and you do not repeat them here.

## The subgenres

Read the definitions in `data/subgenres.json`; they decide. The ids:

| id | Name | In short |
|---|---|---|
| `space-opera` | Space opera | adventure among the stars, romantic in tone; includes new space opera, space western |
| `planetary-romance` | Planetary romance | one alien world whose nature shapes the plot; includes sword and planet |
| `hard-sf` | Hard SF | the science is central and rigorous; includes mundane SF; may join another subgenre |
| `military-sf` | Military SF | armed forces and the ethics of war, from the 1950s on |
| `cyberpunk` | Cyberpunk | networks, corporations, altered bodies, the street; includes postcyberpunk, biopunk |
| `steampunk` | Steampunk | an alternate 19th century of steam and clockwork; includes dieselpunk |
| `dystopia` | Dystopia | a functioning society worse than ours, as a warning |
| `utopia` | Utopia | a society better than ours, as a model or a question; includes ambiguous utopias, solarpunk |
| `apocalyptic` | Apocalyptic and post-apocalyptic | a civilisation-scale catastrophe and its aftermath; includes disaster fiction |
| `lost-world` | Lost world | an isolated place on Earth with a lost race or survivors of the past; includes hollow Earth |
| `extraordinary-voyage` | Extraordinary voyage | a Verne-style scientific adventure of travel, mostly before 1914; includes the edisonade |
| `dying-earth` | Dying Earth | the Earth of a remote future, the sun failing, science become legend |

`prehistoric` and `technothriller` were on the list during the classification and taken off
afterwards, with two and three works (`curation.json`, `_retired`).

`alternate-history` is in the list too, but you never assign it: every work with the novum code
`alternate-history` gets it automatically.

## Rules

1. **None to three per work, most important first.** Many works have none: a novel of ideas set in
   the present, a fable, a satire of manners, a story whose only convention is its novum. Do not
   force a work into a subgenre.
2. **The definition decides, not the label alone.** A book marketed as "space opera" that is set on
   one world and shaped by it is a planetary romance. A dystopia whose order has collapsed is
   apocalyptic.
3. **Boundaries:**
   - Dystopia × apocalyptic: is there a functioning oppressive order (dystopia), or has order
     collapsed (apocalyptic)? Both when the work shows both: a tyranny built on the ruins.
   - Utopia × dystopia: the work's own verdict on the society.
   - Space opera × planetary romance × military SF: many worlds and adventure; one world that
     shapes the plot; the armed forces and the ethics of war.
   - Extraordinary voyage × lost world: the journey and its wonders; the isolated place it reaches.
   - Military SF is from the 1950s on; earlier future-war tales are already coded by their novum.
   - Hard SF is a mode: give it only when the rigour of the science is something the work is known
     for, and give it with another subgenre when one also applies.
4. **Evidence.** For each subgenre you give:
   - `"evidence": "named"` when a source calls the work so (or calls it by a term the definition
     includes, such as "sword and planet" or "disaster novel"). Give the source with the words it
     uses in `note`.
   - `"evidence": "inferred"` when you found no source that names it but the definition plainly
     applies to the work. Give the `reason` in one sentence. Searches are scarce, so do not leave
     out a subgenre the work plainly has only because the page you opened does not use the word:
     a plain fit without a source is `inferred`. A doubtful fit stays out (rule 5).
5. **When in doubt, leave it out,** and say so in the work's `doubt` field.

## Sources

- **First, the work's Wikipedia article** (any language), whose lead and categories often name
  the genre: "a dystopian novel", "a space opera", "Category: Post-apocalyptic novels". **Open it
  directly with WebFetch, without searching:** `https://en.wikipedia.org/wiki/<Title_with_underscores>`,
  then `<Title>_(novel)`, `<Title>_(short_story)` or the author's article; for a work outside
  English, the Wikipedia of its language. Web searches are limited and shared by all the coders,
  so use WebSearch only when a direct page does not exist, and never more than about two searches
  per work. If WebSearch stops answering, go on with direct pages alone.
- **The Encyclopedia of Science Fiction (sf-encyclopedia.com):** do not open its pages; its server
  refuses many readers at once. Cite an SFE entry only when a WebSearch result shows its text.
- **Also good:** the ISFDB, the publisher's page, a critic, a scholarly article, a library record.
  Reader shelves (Goodreads tags) are not sources.
- **The SFE theme entries already read name these works** (cite the theme entry, its URL in
  `data/subgenres.json`, if the work is in your batch):
  - Space Opera: *The Skylark of Space*, *The Legion of Space*, *The Star Kings*, *Consider
    Phlebas*, *A Fire Upon the Deep*, *Ancillary Justice*.
  - Planetary Romance: *Lieut. Gullivar Jones: His Vacation*, *Big Planet*, *The Green Odyssey*,
    *The Book of the New Sun*, *Golden Witchbreed*, *A Woman of the Iron People*.
  - Military SF: *Starship Troopers*, *The Genetic General*, *Bill, the Galactic Hero*, *The
    Forever War*, *Hammer's Slammers*, *Old Man's War*.
  - Steampunk: *Morlock Night*, *The Anubis Gates*, *Homunculus*, *The Difference Engine*,
    *Mortal Engines*, *Boneshaker*.
  - Dystopias: *We*, *Brave New World*, *Nineteen Eighty-Four*, *Fahrenheit 451*, *Stand on
    Zanzibar*, *The Handmaid's Tale*.
  - Utopias: *Utopia*, *Looking Backward*, *News from Nowhere*, *A Modern Utopia*, *The
    Dispossessed*.
  - Disaster: "The Star", *The Purple Cloud*, *The Day of the Triffids*, *The Drowned World*,
    *The Sheep Look Up*, *Lucifer's Hammer*.
  - Post-Holocaust: *The Last Man*, *The Scarlet Plague*, *Earth Abides*, *The Death of Grass*,
    *Alas, Babylon*, *The Road*.
- Do not invent a URL, a title or a quotation. If a page did not open, do not cite it.

## Output

Write `review/subgenres/results/sg-NN.json` (the same number as your batch), with every work of
the batch in the batch's order, including those with no subgenre:

```json
{
  "batch": "sg-07",
  "works": [
    {
      "id": "nineteen-eighty-four",
      "subgenres": [
        {
          "id": "dystopia",
          "evidence": "named",
          "source": { "label": "Wikipedia: Nineteen Eighty-Four", "url": "https://en.wikipedia.org/wiki/Nineteen_Eighty-Four", "note": "\"a dystopian novel\"" }
        }
      ]
    },
    {
      "id": "some-light-work",
      "subgenres": [
        { "id": "lost-world", "evidence": "inferred", "reason": "Explorers find a surviving prehistoric people on an isolated plateau." }
      ],
      "doubt": "Could also be an extraordinary voyage; the journey is brief."
    },
    { "id": "another-work", "subgenres": [] }
  ]
}
```

Then return a short report: how many works got each subgenre, how many none, and the doubts.
