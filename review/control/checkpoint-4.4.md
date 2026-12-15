# Check of Stage 4.4 (control sample)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [The list](#the-list)
- [Sample for review](#sample-for-review)
- [Block 7 in numbers](#block-7-in-numbers)
- [For review](#for-review)
<!-- /toc -->

## Introduction

Stage 4.4 built the control sample (protocol, section 10): all the Hugo best-novel finalists since
1953 and all the Nebula best-novel finalists since 1966. There are 746 entries (362 from the Hugo
and 384 from the Nebula) and 593 distinct works, of which 152 were finalists for both awards. The
protocol estimated 592.

| Status | Works |
|---|---|
| In the corpus: they use the record (91 full and 94 light) | 185 |
| Already outside Gate 1 at the corpus screening | 8 |
| Light coding: full science fiction | 236 |
| Light coding: boundary | 44 |
| Light coding: outside Gate 1 (almost all fantasy) | 120 |

The science fiction works outside the corpus number 280, within the range of 280 to 330 that the
protocol predicted. The result is in `data/control-sample.json`, validated with no errors. The sheet
[control-sample.md](control-sample.md) gives the status of each finalist, by award and year, and the
coders' notes. The check asks for the list and a sample to be reviewed.

## The list

- **Source:** sfadb, in four lists by award and period, in `review/control/lists/`.
- **Years:** the Hugo runs from 1953 to 2026, with no award in 1954 and 1957, and with two winners
  in 1966 (*Dune* and *This Immortal*), 1993 (*A Fire Upon the Deep* and *Doomsday Book*) and 2010
  (*The City & the City* and *The Windup Girl*). The Nebula runs from 1966 to 2026, with two winners
  in 1967 (*Babel-17* and *Flowers for Algernon*).
- **Serial titles:** eleven Hugo finalists, from 1953 to 1989, are listed under the magazine title.
  They were linked to the book, for example *...And Call Me Conrad* to *This Immortal* and *Here
  Gather the Stars* to *Way Station*.
- **Link to the corpus:** the link is made by title and author. Three cases were linked by hand:
  - *Leviathan Wakes*, by James S. A. Corey, the pen name of the two authors the corpus records;
  - *Dune World*, the serial of the first part of *Dune*;
  - *The Planet Buyer*, the first half of *Norstrilia*.

  These three had been coded before the link, and those codings are not used. Three identical
  titles by other authors were checked and are not the same work: *Palimpsest* (Valente, not
  Stross), *Blackout* (Mira Grant, not Willis) and *Borderline* (Baker, not Frahm).
- **Coding:** in 27 batches, with the SFE and Wikipedia entries for each work and, when neither of
  the two gives the ending, one more page that tells it. The brief is in
  [briefs/control-coding-brief.md](briefs/control-coding-brief.md).

## Sample for review

There are ten coded works, drawn with seed 20261024: two per period from the science fiction or
boundary works and two from those left outside Gate 1. The stance follows the order
society/novum/horizon.

| Stratum | Work | Coding |
|---|---|---|
| SF or boundary, 1953–1969 (41) | *Past Master* (R. A. Lafferty, 1969) | SF; `alternative-society`; −1/−1/+1 |
| | *All Flesh Is Grass* (Clifford D. Simak, 1966) | SF; `alien-contact`; 0/+1/+1 |
| SF or boundary, 1970–1989 (85) | *Fire Time* (Poul Anderson, 1975) | SF; `alien-worlds`; 0/0/0 (ending not found) |
| | *Fourth Mansions* (R. A. Lafferty, 1971) | boundary (science-fantasy); `collective-minds`; 0/0/0 (ending not found) |
| SF or boundary, 1990–2009 (91) | *A Million Open Doors* (John Barnes, 1993) | SF; `alternative-society`; −1/+1/0 |
| | *Gun, With Occasional Music* (Jonathan Lethem, 1995) | SF; `social-engineering`; −2/−1/0 (ending not found) |
| SF or boundary, 2010–2026 (64) | *The Collapsing Empire* (John Scalzi, 2018) | SF; `interstellar-civilization`; −1/−1/0 |
| | *Parasite* (Mira Grant, 2014) | SF; `genetic-engineering`; −1/−1/0 |
| Outside Gate 1 (119) | *Hild* (Nicola Griffith, 2014) | historical novel, no novum |
| | *Powers* (Ursula K. Le Guin, 2009) | fantasy: secondary world with magical powers |

## Block 7 in numbers

| Measure | Value |
|---|---|
| Entries | 746, validated with no errors: 271 with a corpus record, 158 outside Gate 1 and 317 coded |
| Coding | 400 works in 27 batches of about 15 (the last one was split late at night) |
| Check of the codings | All codes exist in codebook 2.0, with valid modes, weights and stance; no work has more than two central questions |
| Sources | The SFE appears in 150 of the 400 codings and Wikipedia in 341; 73 used a third page to find the ending, and 12 had neither of the two |
| Code proposals | 17, kept for the next version of the codebook |
| Agents | 31: 4 for the lists and 27 for coding |
| Cost | ~37 agent hours and ~4.25 million tokens, that is, ~5.5 minutes and ~11 thousand tokens per coded work |
| Duration | 2026-10-24, from 17:55 to 23:40 |

The SFE refused connections (HTTP 429) for much of the night. The coders used Wikipedia and reviews
(Kirkus, Worlds Without End and others).

## For review

- **Gate 1 against the screening:** the 43 works that the corpus screening left out at Gate 2
  received here the same Gate 1 result as in the screening (34 full and 9 boundary). The series
  also came out consistent:
  - boundary: Darkover, Pern, *Machineries of Empire* and *The Locked Tomb*;
  - outside: the three Alvin Maker volumes.

  The only exception was *A Drop of Corruption* (Bennett), coded as boundary (mystery), while the
  screening dropped *The Tainted Cup*, the previous volume of the same series, as secondary-world
  fantasy. At approval, the work moved outside Gate 1, in line with the screening.
- **Gate 1 doubts recorded by the coders:**
  - **Full SF or boundary:**
    - horror: *Parasite*, *The Clone*, *Feed* and *Deadline*;
    - satire: *Kalki* and *Space Opera*;
    - mystery: *Echo*, *Polaris*, *Six Wakes* and *Diplomatic Immunity*.
  - **Boundary or outside:** *Mary Reilly*, *The Book of Skulls*, *Blind Voices*, *The Goblin
    Reservation*, *Orphans of Chaos*, *From the Files of the Time Rangers* and *Sleeping Worlds Have
    No Memory*.
  - **Outside, with an argument for boundary:** *Job: A Comedy of Justice*, *Inferno*, *Jade City*,
    *The Aeronaut's Windlass*, *Updraft* and *Middlegame*.
- **Outside Gate 1 without being fantasy (10):** *Invisible Cities*, *Ragtime*, *The Transmigration
  of Timothy Archer*, *Briar Rose*, *The Girl in the Glass*, *Hild*, *We Are All Completely Beside
  Ourselves*, *Amberlough*, *The Buffalo Hunter Hunter* and *Sour Cherry*.
- **Unknown endings:** 113 of the 280 SF or boundary works have horizon 0. About 80 of them ended
  up that way because no accessible source tells the ending, even with the extra page, and the note
  on each one says so. In the phase 6 comparisons, these works should count as unknown horizon, not
  as neutral. Another way out is a targeted round just to find these endings.
- **Weak sources:** some works were coded only from the short SFE entry or from reviews, among them
  *The Escape Orbit*, *The Exile Waiting*, *Celestis* and *Autumn Angels*. Others were coded only
  from search results: *Ironskin*, *The Midnight Bargain*, *King's Dragon* and *Mockingbird*.
- **Code proposals (17):**
  - **nanotechnology:** *Assemblers of Infinity*, *Crescent City Rhapsody* and *Light Music*;
  - **technological singularity:** *Marooned in Realtime* and *Singularity Sky*;
  - **other novum codes:** superpowers, teleportation, reality-altering drugs, expanded
    consciousness, shapeshifting, digital simulacra, deliberately lived virtual reality, quantum
    computing and physics by consensus;
  - **question codes:** madness and sanity, old age, diplomacy.

  The codebook stays frozen until the end of the phase.
