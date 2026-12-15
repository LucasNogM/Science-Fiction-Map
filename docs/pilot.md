# Pilot report

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Selection](#selection)
- [Codebook](#codebook)
- [Reliability](#reliability)
- [Adjudication](#adjudication)
- [Records](#records)
- [Relations](#relations)
- [Covers](#covers)
- [Levels](#levels)
- [Preliminary metrics](#preliminary-metrics)
- [Time](#time)
- [Control sample](#control-sample)
- [Review](#review)
<!-- /toc -->

## Introduction

Before the method is applied to the whole corpus, it was tried on 30 works. The pilot had four
aims: to settle the codebook and freeze it as version 1.0, to measure whether two independent
codings agree, to produce complete records and see what writing them involves, and to check that
the rest of the pipeline (covers, relations, metrics and the page) works on real data.

This report records what was done and what was decided. The protocol itself is
[protocol.md](protocol.md); the agreement figures are in [reliability-pilot.md](reliability-pilot.md); the
codes are in [codebook.md](codebook.md).

## Selection

The 30 works were chosen to cover the eras, traditions, formats and hard cases the corpus will
meet, not to be the 30 most important works.

| Requirement | Works |
|---|---|
| A precursor (before 1810) | *Somnium* (1634) |
| A play and a poem | *R.U.R.* (1920), *Aniara* (1956) |
| A series assessed volume by volume | *The Fifth Season* and *The Obelisk Gate*; *Foundation*, *Dune*, *Japan Sinks*, *Neuromancer* and *The Three-Body Problem* as first volumes |
| Boundary works | *Somnium*, *The Fifth Season*, *The Obelisk Gate*, *Frankenstein in Baghdad*, *Death of the Author* |
| A work from 2025 | *Death of the Author* |
| Stories and novellas | *Sultana's Dream*, *The Machine Stops*, *Story of Your Life*, *The Invention of Morel*, *The Time Machine* |
| First published in a magazine or newspaper | *Twenty Thousand Leagues*, *The Time Machine*, *O Presidente Negro*, *Andromeda*, *Roadside Picnic*, *The Three-Body Problem*, among others |

They come from 13 traditions: anglophone, francophone, central and eastern European, Russian and
Soviet, Brazilian, Latin American, Nordic, Japanese, Chinese, Arabic, South Asian, the classical
tradition (for *Somnium*, in Latin) and, as a secondary tradition, African (*Death of the
Author*).

## Codebook

The codebook went through the three steps of [protocol.md](protocol.md#6-the-codebook).

1. **Open coding.** The seed codebook (0.1) was applied freely to the 30 works, and codes were
   proposed wherever it fell short. This produced version 0.2, with seven new codes:
   `alien-worlds`, `social-engineering`, `labor-automation`, `love-desire`,
   `displacement-exile`, `discovery-wonder` and `art-culture`.
2. **Double coding.** Two independent coders applied 0.2 to all 30 works (section
   [Reliability](#reliability)). They also wrote down where the codebook failed them: 31
   proposals, all listed in [reliability-pilot.md](reliability-pilot.md#proposals-from-the-coders).
3. **Consolidation and freeze.** The proposals were resolved and the codebook was frozen as
   1.0, with 35 novum codes and 40 question codes.

**Changes in 1.0.**

| Change | Codes | Why |
|---|---|---|
| New question codes | `justice-vengeance`, `collective-response`, `reality-illusion` | Proposed independently for several works (*Frankenstein in Baghdad*; *Japan Sinks* and *The Ministry for the Future*; *The Invention of Morel*) |
| New novum code | `environmental-engineering` | The technologies of *Sultana's Dream* (solar power, weather control) had no code |
| Renamed and widened | `artifacts-megastructures` (was `alien-artifacts-megastructures`), `unexplored-earth` (was `lost-worlds`) | The obelisks of the Broken Earth are human relics; the ocean of *Twenty Thousand Leagues* is unexplored, not hidden |
| Redefined | `scientific-responsibility` | Kappa 0.27, the only code below 0.4. It now covers what makers owe for their work, and excludes general attitudes to technology |
| Clarified | `time-travel`, `psi-powers`, `genetic-engineering`, `biological-alteration`, `extraordinary-invention`, `art-culture` | Devices that show the future; precognition acquired through language; selective breeding; divergent evolution; an invention next to other codes; authorship |

The protocol changed with it: acclaim can reach 3 through constant presence in reference lists
for works from before the awards; Gate 1 gained two boundary kinds (`supernatural-frame` and
`frame-narrative`) and a list of features that do not make a work a boundary case by themselves
(an unexplained novum, as in *Kindred*; a dream frame; satire inside a coherent frame); and a
rule of last resort says that a doubtful judgement takes the conservative value: closer to zero
for stance, lower for scores and weights.

**Proposals not adopted.** A question code for eugenics (covered by `social-engineering` and
`race-racism`), one for national identity (covered by `displacement-exile`), one for humanity's
moral worth (*The Three-Body Problem*), a novum code for altered sex and reproduction (now under
`biological-alteration`), and one for the defence of a new world view (*Somnium*). Each would
have served one or two works; they can be reopened if the corpus shows the need.

## Reliability

The two coders worked from the same instructions and never saw each other's output. All
figures are in [reliability-pilot.md](reliability-pilot.md); in brief:

| Measure | Result | Verdict |
|---|---|---|
| Gate 1 decision | 97% agreement, kappa 0.89 | keep |
| Codes frequent enough to test (5 works or more) | 13 of 71 | |
| Mean kappa of those codes | 0.83; 12 keep, 1 redefine | keep |
| Novum modes | 86% agreement, kappa 0.73 | keep |
| Stance axes | alpha 0.93 to 0.98 | reliable |
| Relevance scores | alpha 0.76 to 0.94; representativeness tentative | reliable |

Most codes are too rare in 30 works for a kappa; their raw agreement was 87% or more. The one
weak code, `scientific-responsibility`, was redefined. Representativeness (alpha 0.76) is
usable but is the score to watch in the corpus check of phase 4.

These are two passes of the same kind of coder. They show that the procedure is stable, not
that independent human judges would agree; the reviewer's checks at each gate stand in for that.

## Adjudication

The two codings were made with 0.2; the final records use 1.0. A third, open coding with 1.0
(the adjudication) settled the differences by fixed rules, applied by
`web/scripts/adjudicate.ts`:

- a code is kept when at least two of the three codings have it, or when only the adjudication
  has it because it is new in 1.0 or was widened in 1.0 (the coders' version could not cover
  the case);
- if more than six questions survive, the lowest weights go first;
- modes go by majority, the adjudication breaking ties;
- a question weight is the median of the three, and the lower one when only two codings have
  the code;
- stance values are the median of the three codings, and ambivalence goes by majority;
- relevance scores, given by the two coders only, stand when equal and take the lower value
  otherwise;
- Gate 1 and the boundary kind go by majority.

The reviewer's decisions at the gate are applied last, from `review/pilot-coding/reviewer.json`,
and override these rules. Every decision is logged with the work, and the review sheet shows it
next to each record.

## Records

All 30 works have a complete record in `data/works`. Each record is assembled by
`web/scripts/assemble-records.ts` from four inputs, produced in this order:

1. **Research.** One file per work with the bibliographic facts and their sources: dates, titles,
   authors, format, first edition, awards, Brazilian editions, documented relations and a cover
   candidate. Each work was researched by two passes working through the list in opposite
   directions, which kept the work moving when one pass stalled.
2. **Coding.** The final coding of the previous sections.
3. **Texts.** Written against the final coding and the research. The drafters could not change a
   code, but could object to one; their five objections are listed for the reviewer.
4. **Assembly and validation.** The validator reports no errors.

| Measure | Result |
|---|---|
| Confidence | 10 high, 18 medium, 2 low |
| Brazilian titles found | 23 of 30 |
| Codes per work | 2.2 novum codes, 5.1 questions |
| Texts (premise, discussion, significance) | means of 54, 51 and 53 words; none over 60 |

The two low-confidence records each have one conflict between sources: the place of first
publication of *Frankenstein in Baghdad* (Beirut or Cologne), and the first book edition of *The
Three-Body Problem* (Chongqing, 2008, or Chengdu, 2007).

**ISFDB.** The ISFDB refused every automated request (HTTP 403), so the bibliographic data comes
from the SFE, award databases, library catalogues and publishers. The ISFDB should be checked by
hand for the records it would most likely correct before the corpus is frozen.

## Relations

The research found 11 relations between pilot works, all of them in published sources; none is
inferred.

| Evidence | Relations |
|---|---|
| Documented (8) | *Frankenstein* → *R.U.R.*, *Frankenstein in Baghdad*; *The Time Machine* → *We*, *Andromeda*; *We* → *Nineteen Eighty-Four*; *Brave New World* → *Nineteen Eighty-Four*; *Foundation* → *Dune*; *Japan Sinks* → *The Three-Body Problem* |
| Contested (3) | *The Time Machine* → *The Machine Stops*, *O Presidente Negro*; *We* → *Brave New World* |

Two are rated decisive (strength 3): *Frankenstein in Baghdad* as a rewriting of *Frankenstein*,
and the debt of *Nineteen Eighty-Four* to *We*. *The Time Machine* is the most connected work,
with four later works linked to it. The link between the two Broken Earth volumes is left to the
series record, as the protocol requires; `web/scripts/relation-candidates.ts` now skips such
pairs.

## Covers

`web/scripts/fetch-covers.ts` takes the cover candidate from each research file, fetches it
through the Wikimedia API with its license metadata, and stores a WebP thumbnail of at most
160×240 pixels.

| Measure | Result |
|---|---|
| Covers found | 28 of 30 |
| From the first edition | 19, two of them title pages (*Frankenstein*, *Somnium*) |
| From a later edition | 9, each with a note saying why |
| Where | 9 on Wikimedia Commons, 19 on Wikipedia as non-free files |
| License | 9 public domain, 19 used as a citation: low resolution, to identify the work |
| Weight | 212 kB for 28 covers, 7.6 kB each on average |

The later editions are the first English editions of *Japan Sinks* and *Roadside Picnic*; the
Orbit paperbacks of *The Fifth Season* and *The Obelisk Gate*, probably the first editions but
not confirmed; an unidentified Chinese edition of *The Three-Body Problem*; the London edition of
*The Time Machine*, three weeks after New York; the first illustrated edition of *Twenty
Thousand Leagues* (1871); and, for two stories first published in a magazine or an anthology,
the first book that collected them (*The Machine Stops*, 1928; *Story of Your Life*, 2002).
*Aniara* and *Sultana's Dream* have no usable image on any Wikimedia site.

Covers that the research does not find are expensive: a dedicated search for the last four took
78 minutes and found two, both from later editions.

**Weight in the page.** Embedded as base64, the covers grow by a third: 283 kB here. At the
current size, 350 covers would add about 3.3 MB to the page; at 120×180, about 1.8 MB. The whole
page with the 30 records is 626 kB (344 kB compressed), of which about 120 kB is record data;
350 records would add about 1.4 MB in English and about as much again in Portuguese. The size
budget belongs to the interface design (phase 7).

**Rights.** Nineteen covers rely on fair use, a doctrine of United States law. Whether the
published page uses them, replaces them or drops them is a decision for publication (phase 11).

## Levels

The protocol asks the pilot to check that the computed levels match the reviewer's judgement.
With the adjudicated scores the 30 works fall into 16 core, 12 relevant and 2 context. The pilot
was chosen from landmark works, so a high share of core works is expected; the corpus as a whole
should have far fewer.

Cases worth the reviewer's attention:

- *Somnium* is core with a global total of 11, because two dimensions (historical role and
  innovation) score 3. The "two 3s" rule lets a narrow but foundational work reach core.
- *The Fifth Season* is core by total (13) with a single 3; *The Obelisk Gate*, its sequel, is
  relevant (8), as a volume should be when it passes on its own merits but less strongly.
- *O Presidente Negro* (total 6) and *Death of the Author* (5, provisional) are context.

The reviewer found the computed levels right, so the thresholds stay as they are.

## Preliminary metrics

The metrics of [protocol.md](protocol.md#13-metrics) are implemented in
`web/scripts/lib/metrics.ts`, with unit tests, and `web/scripts/metrics-preview.ts` runs them over
the records. Thirty works are too few for findings; the question is only whether each metric
gives a signal that makes sense.

| Metric | On the pilot | Signal |
|---|---|---|
| Code use | 68 of 75 codes used | The unused ones are rare themes: pandemic, alternate history, future war and four others |
| Prevalence | No 20-year window reaches 10 works | None at this size. The corpus will average about 30 works per window, with thin early windows |
| Association | 15 pairs in 3 works or more | Yes. The strongest are personhood with scientific responsibility (*Frankenstein*, *R.U.R.*, *Planet of the Apes*, lift 7.5) and alien contact with the limits of knowledge (*Solaris*, *Roadside Picnic*, *The Three-Body Problem*, lift 5) |
| Gaps | None | None at this size: no pair is expected in 3 works |
| Stance by theme | 8 codes reach 5 works | Yes. Every work about freedom and control depicts a dystopia (society −2.0 in all six); works about technology and progress lean hopeful (horizon +0.6) |
| Novelty and resonance | K = 5: 20 works measurable | Yes. *We* has the highest resonance (0.27): it departed from what came before in a direction later works followed. *Nineteen Eighty-Four* has the lowest (−0.22): it resembles its predecessors more than its successors |

The protocol's K = 20 needs 41 works or more, so here the test used K = 5 (and K = 10, with only
10 works measurable). The figures are those after the review. The metrics behave as intended; their thresholds can only be judged on the
corpus.

## Time

Each step ran as language-model agents working in parallel batches of about ten works, so the
measures below are agent run times, not human working hours.

| Step | Measured | Per work |
|---|---|---|
| Research | 30 works in 2 h 20 min, with up to six agents (two passes per batch); about 12 agent-hours | about 25 agent-minutes, including the overlap between passes; one pass alone did 3 to 4 works an hour |
| Double coding | 24 to 26 minutes per coder for all 30 works | under a minute |
| Adjudication | about 8 minutes for the third coding and the merge | |
| Texts | 44 to 53 minutes per agent for 10 works | about 5 agent-minutes |
| Covers | seconds per cover for the script; 78 minutes to search for the last four | |
| Assembly, validation, build and tests | under a minute | |

Research is the bottleneck, and the sources set its pace: the ISFDB refused access and the SFE
rate-limited requests. Two passes per batch kept the work moving but researched some works
twice; a single pass per batch, with more batches in parallel, would waste less.

## Control sample

The protocol left the control sample's scope open until the end of the pilot: all Hugo and Nebula
best-novel finalists, or none.

- **Size.** There were 592 distinct finalists in October 2026. About 280 to 330 of them would be
  science fiction outside the corpus and need a light coding; the rest are fantasy (listed with
  the reason for exclusion) or works already in the corpus.
- **Measured cost.** In the pilot, one coder took about 24 minutes to code 30 works in full
  (Gate 1, novum, questions, stance and relevance). A light coding drops the relevance scores and
  all texts, so 300 works are about ten such batches, which can run in parallel, plus one pass to
  collect the finalist lists from the awards' own records.
- **What it buys.** Research question 7 (canon and acclaim) depends on it entirely. Without the
  sample, the comparison of today's canon with what was acclaimed at the time cannot be made.
- **Risk.** The light coding has no texts to check against, so its errors are harder to see. The
  pilot's agreement on codes and stance (above) suggests it is reliable enough for aggregate
  comparisons, which is all the sample is used for.

**Decision: include all finalists.** The cost is small next to the corpus itself, and it is the
only way to answer question 7.

## Review

The 30 records are laid out for reading in `review/pilot-records.md`, with the adjudication notes
and research notes next to each. The reviewer decided the open points as follows.

**Coding.**

- *`biological-alteration`.* Version 1.0 widened it to humans whose biology differs from ours
  and to the divergent evolution of humanity, prompted by *The Left Hand of Darkness* and *The
  Time Machine*. The coders worked with 0.2, so neither work had received it. It now replaces
  `alien-worlds` in *The Left Hand of Darkness* and is added to *The Time Machine*, and the
  adjudication rule treats widened codes like new ones.
- *Planet of the Apes:* the mode of `alternative-society` is now "develops": the ape society is
  built seriously in order to satirize humans, not mocked itself.
- *O Presidente Negro:* the stance stays at +1 on all three axes, the work's own attitude, though
  the "better" society commits genocide and a satirical reading would make the values negative.

**Boundaries.** *Frankenstein in Baghdad* stays a magic-realism boundary work: the creature is
animated by a soul, not by science, and its claim to the field rests on the Frankenstein archetype
and on its reception as science fiction (SFE entry, Clarke Award shortlist, Grand Prix de
l'Imaginaire). *Death of the Author* stays a frame narrative, though its realist frame also has
science-fictional elements.

**Titles.** A record's main title (`main`) is the one the work is usually known by, in its own
language; `first` holds the title of first publication when it differs. *O Presidente Negro*
first appeared as *O Choque das Raças*.

**Levels and the control sample**, as set out above.

**Still open.** Cover rights and the size budget belong to later phases (7 and 11). With the
records approved, Appendix A of the protocol now shows the final *Frankenstein* record.
