# Phase 6 gate: metrics and findings

**Contents**

- [Introduction](#introduction)
- [What to read](#what-to-read)
- [What was done](#what-was-done)
- [Decisions](#decisions)
- [Not part of this gate](#not-part-of-this-gate)

## Introduction

The gate of phase 6 is your reading of the findings. This note says what to read, what changed
in review, and two decisions for the later phases.

## What to read

1. [docs/findings.md](../../docs/findings.md): the summary first, then the seven questions, the
   robustness and the limitations. This is the document the essay will rest on.
2. [findings-tables.md](findings-tables.md): the 37 numbered tables it cites, only where a claim
   needs checking.
3. [robustness.md](robustness.md): which candidate findings hold in every variant.
4. The two reviews, [a](findings-review-a.md) and [b](findings-review-b.md), if you want to see
   what was corrected.

## What was done

- **Tables:** `web/scripts/findings-tables.ts` writes the numbers as readable tables, so that each
  claim cites one and a reviewer can check it without running code.
- **Checks added for the findings:** the stance per era and the path of the alternative society
  under the level and series variants; the canon against the anglophone corpus only; the number
  of codes per work in each set; the novelty and resonance across all works.
- **Review:** two agents checked every claim separately. They found 42 and 47 problems, mostly
  wording stronger than the numbers, and 16 wrong numbers or counts. All were corrected. Three
  changed what the findings say:
  - the horizon is "near zero or mildly positive", not "positive throughout": under the variants
    it dips below zero in 1930–1949;
  - the finalists left out of the canon end more hopefully mainly because the canon also holds
    books never shortlisted; and the control sample, coded lightly, has a fifth fewer questions
    per work, so part of the canon's question gaps is coding;
  - large falls after events are as common as large rises; the 1938–1960 rises rest on two
    themes.

## Decisions

1. **Resonance on the page (phase 8).** Only 6 of the 20 most resonant works hold under the
   variants, and resonance barely separates the works. Recommendation: show it only in the
   exploration views, with the robust marks, and tell the turning points (question 3) through the
   relations and the lineages. **Approved on 2026-10-31.**
2. **The light coding of the control sample.** It records fewer questions per work than the
   corpus records, which weakens the comparison of questions in question 7. Recommendation: keep
   it as a stated limitation, as the findings now do; recoding the 280 finalists in full would
   cost a block of agents and reopen phase 4. **Approved on 2026-10-31.**

**Phase 6 approved on 2026-10-31.**

## Not part of this gate

The page does not show the metrics yet: the interface is designed in phase 7 and built in phase
8. The findings will be rewritten as an essay in phase 10, where the limitations also name the
works the corpus lacks.
