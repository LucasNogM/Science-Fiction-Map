# Block 5 report (context, part 2)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Numbers](#numbers)
- [Agreement](#agreement)
- [Identity corrections](#identity-corrections)
- [For review](#for-review)
<!-- /toc -->

## Introduction

Block 5 built another 189 light records of context works, the second third of the 566 still to
do. The last third is left for block 6, which closes Stage 4.3 with the check. The split followed
that of block 4: works dealt out among the blocks in turn, one in three to each, and 19 batches by
tradition and period. The records are in [context-2-records.md](context-2-records.md).

## Numbers

| Measure | Value |
|---|---|
| Records | 189 light. With the earlier ones, 747 are validated (361 full and 386 light), with no errors |
| Covers | 134, of which 110 are from the first edition or the first appearance. Licenses: 103 under citation, 28 in the public domain and 3 free. Another 55 were left without a cover |
| Confidence | 146 high, 34 medium and 9 low |
| Relation leads | None, because light research does not look for them |
| Code proposals | 20, in 20 works, kept for the next version |
| Agents | 52: 19 for research, 10 for coding, 13 for double coding (5 of them stalled and redone) and 10 for texts |
| Cost | ~40 agent hours and ~7.9 million tokens, that is, ~13 minutes and ~42 thousand tokens per record |
| Duration | 21:07 to 2:29 |

The 9 low-confidence works are *The Lord from the Spinach Field*, *The Invincible*, *Nest of
Worlds*, *Perfect Society*, *Beyond the Planet Earth*, *The Twenty-Second Century*,
*Patalghar*, *Z for Zachariah* and *Iron Council*.

The cost per record stayed close to block 4 (12 minutes and 38 thousand tokens). The difference
comes from double coding. The agents that coded a whole double batch (10 works) read all the
research at once and never got to write anything. This happened three times, and each agent sat
stalled for 20 to 45 minutes. The fix was to split the batch into halves of 5 works and ask for
each work to be saved as soon as it was coded. With that, each half finished in 5 to 12 minutes.
Block 6 already starts this way.

## Agreement

Nineteen works, one per batch, had double coding and adjudication. Report:
[reliability-context-2.md](reliability-context-2.md).

| Measure | Block 5 | Blocks 4 and 5 together (38 works) |
|---|---|---|
| Gate 1 | 100% agreement | 100% agreement |
| Mean kappa of the testable codes | 0.86 (5 codes) | 0.85 (24 codes) |
| Novum modes | 95% (kappa 0.91) | 88% (kappa 0.77) |
| Stance | alpha 0.97 (society), 0.98 (novum), 0.86 (horizon) | alpha 0.95, 0.97 and 0.93 |

Everything is above the threshold. The modes, which in block 4 had stood at kappa 0.55, returned to
the level of the relevant works when the two samples are combined.

## Identity corrections

Decided by the protocol's rules (section 5):

- **Applied:**
  - *Little Know-it-All Roams the Future* now has its title in the simplified characters of the
    first Shanghai edition, from 1978;
  - *The Uplift War* becomes volume 3 of the Uplift series, as *Startide Rising* was already
    volume 2.
- **Already in the corpus:** the serial of *The Food of the Gods* (1903) and the first part of
  *Rocannon's World* (1964).
- **Kept because the sources disagree or only one source supports the change:**
  - *The Invincible* (1963 serial cited by only one source) and *Yōseiden* (1973 serial cited
    only by Kotobank);
  - the years of *Nest of Worlds*, *Atlas*, *Subway*, *Perfect Society*, *Patalghar*,
    *The Twenty-Second Century*, *The Lord from the Spinach Field* and *Z for Zachariah*;
  - *The Doomed City* stays at 1988, because the 1987 passages are excerpts and not the start of a
    serial (the same criterion as *Stand on Zanzibar*);
  - *The Tragedy of Man* stays at 1862: the title page says 1861, but the book came out in January
    1862;
  - the titles of *Voyage to Kazohinia*, *The Bull's Hour* and *Morning Star of Lingao*, and the
    format of *Quando le radici*;
  - the country of *Make Room! Make Room!*, *Iron Council*, *Anathem* and *Some Desperate Glory*:
    it is not known which edition came out first.

## For review

- **Gate 1:** no record diverges from the corpus. The coders recorded doubts on
  *Philippine Speculative Fiction* (the stories in volume 1 look like fantasy), *Patalghar*
  (perhaps science fantasy), *The Absolute at Large* and *Rostam in the
  Twenty-Second Century*.
- **Writers' objections (7):**
  - low horizon in *The Twenty-Second Century* (a utopia with 0) and in *Irina the Vampire
    Cosmonaut*;
  - the novum of *The Poison Belt* (−1, against the catastrophe rule) and the weight of
    `scientific-responsibility` in *Patalghar*;
  - weak novum codes in *Subway* and *Philippine Speculative Fiction*;
  - `artifacts-megastructures` forced in *The Universal Library*.
- **Coder exception:** *A Psalm for the Wild-Built* got horizon +2 without the sources giving the
  ending, on the strength of the utopian world and the protocol's anchor.
- **Unknown endings:** about 25 works were left with horizon 0 because short research does not
  give the ending, among them *Eifelheim*, *Seveneves*, *Grass*, *Titan*, *The Continuous Katherine
  Mortenhoe* and *The Einstein Intersection*.
- **Research from memory:** in batch 38, the researcher filled in some endings and details from
  memory and flagged this in the notes (the ending of *The Kaiju Preservation Society*, and that of
  *A Psalm for the Wild-Built*). The writers left these details out of the texts.
- **Corpus inconsistencies:**
  - *Lest Darkness Fall* counts by the magazine (1939) and *Tau Zero* by the book (1970), although
    both are short versions expanded later;
  - *Rocannon's World* has its first part recorded, and *The Carpet Makers*, with the same pattern,
    does not;
  - the relevance text of *A Door into Ocean* says it was the first win by a woman of the Campbell
    Memorial, which needs checking;
  - the Brazilian title of *Four Ways to Forgiveness* is that of the expanded edition (*Five Ways*);
  - *Readymade Bodhisattva* is listed as Korean, but the anthology exists only in English.
- **Covers:** in *The Tragedy of Man* and *The Twentieth Century* the cover date does not match the
  book's; in *A Scanner Darkly* the Commons public-domain license is doubtful (the dust jacket is
  by the Quay brothers).
