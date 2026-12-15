# Phase 5 gate (relations, lineages and context)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Relations](#relations)
- [Eras, movements, events and series](#eras-movements-events-and-series)
- [Lineages](#lineages)
- [Phase 5 in numbers](#phase-5-in-numbers)
- [For review](#for-review)
<!-- /toc -->

## Introduction

Phase 5 built the context of the map in three blocks:

- **Block 9:** the relations drawn from the record research and the directed search from the core
  works; the eras, the movements and the historical events.
- **Block 10:** the short relation search from the 578 context works, two new movements and two
  missing series.
- **Block 11:** the twelve lineages.

The gate asks you to review the lineages and a sample of the relations. Three files serve it:

- `review/context/lineage-review.md`: each lineage with its summary, its steps and the relation
  between consecutive steps where one is recorded, the works shared between lineages and the
  writers' notes.
- `review/relations/relations-review.xlsx`: the Review tab holds the 31 contested and inferred
  relations and a fixed random sample of 40 documented ones; the Relations tab holds all 280, each
  with the working file it came from.
- `review/relations/context-review.md`: the relations, the eras and movements with their members,
  the events with the works that anticipated them, and the works outside the corpus that the
  sources named.

The data pass the validator with no errors (the 16 warnings are those of phase 4), the typecheck
is clean and the 82 tests pass.

The gate was approved on 2026-10-26, with the two decisions below. The snapshot is in
`.snapshots/2026-10-26-phase-5.zip`.

## Relations

| Measure | Value |
|---|---|
| Relations | 280 |
| By working stage | pilot 11; verified pairs 115; core search 58; context search 96 |
| By evidence | documented 249; contested 17; inferred 14 |
| By type | influence, response, homage, continuation, subversion and rewriting, in that order of frequency |
| Dropped in curation | 34 verified pairs, plus the decisions recorded in `review/context/curation.json` |

Every curation decision is recorded in `review/context/curation.json`, with its reason. The rules
the decisions follow:

- **Similarity is not influence:** a comparison by a reviewer, a shared premise or "in the
  tradition of" does not make a relation.
- **A work, not an author:** when a source names only the author, or the author's ideas, the
  relation is marked inferred, or dropped when no single work is the obvious one.
- **A source that was read:** a relation seen only in a search snippet is marked inferred.
- **Series:** order within a series is never a relation, and a debt that a whole series owes is
  recorded on its first volume.
- **The same author:** a theme an author deepened across their own work is not a relation; a
  sequel outside a series stays as a continuation.

## Eras, movements, events and series

- **Eras:** 7, from the precursors (to 1817) to the global turn (2000 on).
- **Movements:** 20, seven of them outside the anglophone tradition, with 155 works in at least
  one; future-war fiction and steampunk were added in block 10.
- **Events:** 92, from 1815 to 2022; 31 have works that anticipated them, each with its source.
- **Series:** 148, with Oxford Time Travel (Willis) and Cosmicomiche (Calvino) added in block 10.

## Lineages

| Lineage | Steps | Years | Outside the anglophone tradition | Core / relevant / context |
|---|---|---|---|---|
| The creature and its creator | 12 | 1818–2021 | 4 | 4 / 4 / 4 |
| The total state | 11 | 1908–2015 | 5 | 6 / 4 / 1 |
| Utopias and their shadows | 13 | 1516–2020 | 4 | 6 / 7 / 0 |
| First contact | 12 | 1657–2021 | 6 | 5 / 7 / 0 |
| Machines that think | 12 | 1872–2025 | 4 | 1 / 7 / 4 |
| The end of the world and after | 12 | 1826–2015 | 3 | 4 / 8 / 0 |
| Journeys into space | 13 | 160–2019 | 7 | 6 / 6 / 1 |
| The altered body | 12 | 1844–2014 | 2 | 3 / 9 / 0 |
| Gender and society | 12 | 1666–2013 | 3 | 2 / 10 / 0 |
| Empire and colonization | 12 | 1741–2016 | 6 | 5 / 6 / 1 |
| Networks and simulations | 12 | 1909–2020 | 3 | 2 / 9 / 1 |
| Deep time | 13 | 1805–2010 | 6 | 5 / 5 / 3 |
| **Total** | **146** | | **53** | **49 / 82 / 15** |

- **How they were built:** one agent per lineage chose the steps among the works that carry the
  theme's codes and wrote the texts from the records alone, without new research. Summaries run
  from 114 to 118 words, step texts from 59 to 69.
- **Shared works:** the first drafts shared 16 works. After the coordinator's review, six remain in
  two lineages each, because they are central to both: *The Island of Doctor Moreau*, *Brave New
  World*, *The Handmaid's Tale*, *Ancillary Justice*, *Two Planets* and Cyrano's *The States and
  Empires of the Moon*. The 146 steps hold 140 distinct works.
- **Relations between steps:** 13 of the 134 links between consecutive steps have a recorded
  relation, which the interface will show; the others join on thematic grounds, as the protocol
  allows.

## Phase 5 in numbers

| Block | Agents | Cost | Duration |
|---|---|---|---|
| 9 | 32 | ~49 agent hours, ~5 million tokens | 2026-10-25, 13:55 to 21:00 |
| 10 | 50, plus 9 for the translation | ~64 agent hours and ~4.7 million tokens, plus ~0.6 million for the translation | 2026-10-25 22:02 to 2026-10-26 07:10 |
| 11 | 12 | ~2 agent hours, ~2.2 million tokens | 2026-10-26, 20:35 to 21:30 |

## For review

- **Lineages** (`lineage-review.md`). Points worth a look:
  - *Machines that think* has four context works and no relation between consecutive steps: after
    the review, every core and relevant candidate before 1958 belonged to another lineage.
  - *The total state* ends with a context work (*2084: The End of the World*, 2015), the only
    candidate after 2008.
  - *Utopias and their shadows* has two Le Guin works in a row (1973 and 1974).
  - *The creature and its creator* has four context works among its last five steps; *Deep time*
    has three.
  - *Heart of a Dog* stands at 1968, its publication year, though written in 1925.
- **Relations** (`relations-review.xlsx`, Review tab): the 31 contested and inferred relations and
  the sample of 40 documented ones. Column Decision: ok, change or drop.
- **Decision: collections that reprint works of the corpus.** *Her Smoke Rose Up Forever* (1990)
  collects four Tiptree stories that are also in the corpus; the anthology *Dark Matter* (2000)
  reprints *The Comet*, *Black No More* and *The Space Traders*. Phase 6 would count their codes
  twice. Recommendation: in block 12, record which corpus works a collection or anthology reprints,
  and count each text once in the metrics. **Approved on 2026-10-26.**
- **Decision: gaps in the corpus.** The sources named works outside the corpus as ancestors or
  answers; the most cited are Cherryh's *Foreigner* (named by Martine and by Leckie), Conrad's
  *Heart of Darkness*, Wylie's *The Disappearance*, Deighton's *SS-GB* and Calvino's *Invisible
  Cities*, and the 407 outside works in `context-review.md`. Recommendation: keep the corpus as it
  is, since adding works now would reopen screening and records; list the gaps among the
  limitations of the essay (phase 10). **Approved on 2026-10-26.**
- **Not part of this gate:** the page does not yet show lineages, eras, movements or events; phase
  8 builds those screens.
