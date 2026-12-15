# Stage 4.3 check (context)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Sample for review](#sample-for-review)
- [Agreement](#agreement)
- [Block 6 in numbers](#block-6-in-numbers)
- [Block 6 identity corrections](#block-6-identity-corrections)
- [For review (block 6)](#for-review-block-6)
<!-- /toc -->

## Introduction

Stage 4.3 built the 566 light records still missing for the context works (the other 8 came from
the trial), in three blocks: block 4 (189 records, batches 1 to 19), block 5 (189, batches 20 to
38) and block 6 (188, batches 39 to 57). With it, all 935 works included in the corpus have a
record: 361 full and 574 light, all validated, with no errors.

The check asks for two things: agreement above the threshold and a reviewed sample. What blocks
4 and 5 left for review is in [block-4-report.md](block-4-report.md) and
[block-5-report.md](block-5-report.md). This document covers block 6, the sample and the
agreement of the three blocks together.

The records are in the review sheets [context-1-records.md](context-1-records.md) (block 4),
[context-2-records.md](context-2-records.md) (block 5) and
[context-3-records.md](context-3-records.md) (block 6).

## Sample for review

Ten works drawn at random from the 566, two per stratum of period and tradition (seed 20261024).

| Stratum | Works |
|---|---|
| Outside the anglophone tradition (221) | *Perfect Society* (1965); *2066: Red Star Over America* (2000) |
| Anglophone, before 1900 (12) | *Mellonta Tauta* (1849); *The Narrative of Arthur Gordon Pym of Nantucket* (1837) |
| Anglophone, 1900–1959 (92) | *Solar Lottery* (1955); *Gray Lensman* (1939) |
| Anglophone, 1960–1979 (76) | *The High Crusade* (1960); *Mrs. Frisby and the Rats of NIMH* (1971) |
| Anglophone, 1980 onward (165) | *System Collapse* (2023); *The Dreaming Dragons* (1980) |

## Agreement

Fifty-seven works, one per batch, went through double coding and adjudication. Report:
[reliability-context.md](reliability-context.md); by block,
[reliability-context-1.md](reliability-context-1.md),
[reliability-context-2.md](reliability-context-2.md) and
[reliability-context-3.md](reliability-context-3.md).

| Measure | Stage (57 works) | Block 6 (19 works) |
|---|---|---|
| Gate 1 | 100% agreement | 100% agreement |
| Mean kappa of the testable codes | 0.85 (38 codes) | 0.82 (5 codes) |
| Novum modes | 90% (kappa 0.81) | 95% (kappa 0.88) |
| Stance | alpha 0.96 (society), 0.95 (novum), 0.95 (horizon) | alpha 0.98, 0.90 and 1.00 |

Everything is above the threshold, and no code fell into "revise". The lowest, still above the
threshold, are `colonialism-empire` and `evolution-transcendence` (0.63), `space-colonization`
(0.64) and `human-nature` (0.68).

## Block 6 in numbers

| Measure | Value |
|---|---|
| Records | 188 light; with the earlier ones, 935 validated (361 full and 574 light), with no errors |
| Covers | 126 (109 from the first edition or first appearance); 62 without a cover |
| Confidence | 106 high, 78 medium, 4 low (*The Road to Ein Harod*, *Anno 7603*, *The Steam Man of the Prairies*, *The Space Traders*) |
| Code proposals | 18 in the batch codings, kept for the next version |
| Agents | 50: 21 for research (2 helpers), 11 for coding, 8 for double coding and 10 for texts |
| Cost | ~32 agent hours and ~7.4 million tokens (~10 minutes and ~39 thousand tokens per record) |
| Duration | Started on the night of 2026-10-21 with the research for batches 39 to 46 and resumed on 2026-10-24, from 11:15 to 14:25 |

The first night stopped because of a mistake of mine: a check command asked for permission and
the run sat waiting until morning. The research already launched finished and nothing was lost;
the block was resumed with single-process commands, with nothing that asks for permission.

From the start, double coding was done in halves of five works, saving one work at a time: each
half took 3 to 12 minutes, with no stalls. Over the whole stage, the 566 records cost ~108 agent
hours and ~22.5 million tokens.

Batch 42 was researched without the SFE, which refused connections for the whole session; that
is why its ten works have medium confidence.

## Block 6 identity corrections

Decided by the protocol's rules (section 5):

- **Applied:** *After a Million Years* changes to the English title of the only published
  translation, *A Million Years After*; *Where Late the Sweet Birds Sang* gains its first part
  in 1974 (the novella in *Orbit 15*), as with *Rocannon's World*.
- **Already in the corpus:** the first parts of *Forward the Foundation* (1991), *Second
  Foundation* (1948) and *The Man Who Awoke* (1933).
- **Left unchanged, because the sources disagree or only one source supports the change:** the
  years of *Utopia* (an unsourced 2006 serial, and the expanded book), *The Blue Peril*, *El
  paraíso de las mujeres*, *The Road to Ein Harod*, *Anno 7603* and *The Space Traders*; the
  language of *I Burn Paris*; the titles of *Beyond the Barrier of Time*, *The Lion that Eats the
  Crescent Moon*, *Das Jesus-Video*, *Orașele înecate*, *The Steam Man of the Prairies* and *The
  Speed of Dark*; the format of *The Legion of Time*; the series of *GRM* (the sequel is not in
  the corpus); the country of *Shikasta*, *The Chrysalids*, *The City and the Stars* and
  *Accelerando* (it is not known which edition came out first).

## For review (block 6)

- **Gate 1:** *Nova Express* (fabulation) and *Nightflyers* (horror) were coded as boundary,
  against the corpus. The coders recorded doubts on *Philippine Speculative Fiction*, *Legend of
  the World's Superheroes* (close to out), *The Space Traders* (satire) and *The Iron Dragon's
  Daughter*.
- **Writers' objections (5):** `alien-worlds` without grounds in *Beyond the Barrier of Time*;
  `biological-alteration` in *After a Million Years*; `psi-powers` for superheroes in *Legend of
  the World's Superheroes*; the *originates* mode in *Burning Chrome* (a 1986 collection, after
  *Neuromancer*); the horizon 0 of *Light*, which one review would put at +1.
- **Weak sources or sources outside the research:** *The Twelfth Manu* was coded from an
  academic abstract; the synopsis of *The Weapon Shops of Isher* comes from the French Wikipedia;
  that of *Zima Blue*, from the TV episode; endings and details of *Venus City*, *Anno 7603*,
  *The Legion of Time*, *Synners* and *Deep Wheel Orcadia* come from reviews and texts the agents
  read outside the research file.
- **Unknown endings:** about 25 works were left with horizon 0 because the short research does
  not give the ending, among them *Queen of Angels*, *Software*, *Helliconia Summer*, *The First
  Fifteen Lives of Harry August* and *The Mountain in the Sea*.
- **Awards to check:** reader-poll placings (SF Site) counted as finalist for *Light* and
  *Accelerando*; the eight Prometheus Hall of Fame entries for *It Can't Happen Here*; the awards
  of the title novella counted for *The Fifth Head of Cerberus*; the awards Egan declined, for
  *Teranesia*.
- **Conflicting author data:** Berilo Neves's birth (1899 or 1901) and the country of Sibylle
  Berg (CH or DE), Elhanan Leib Lewinsky (LT or UA) and Laurence Manning (CA or US).
- **Covers:** for *I Burn Paris* (1931 versus 1929) and *Mosquito* (1945 versus 1956) the date of
  the cover does not match that of the book.
