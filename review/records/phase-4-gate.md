# Phase 4 gate (stages 4.5 to 4.7)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [4.5 Covers](#45-covers)
- [4.6 Reliability](#46-reliability)
- [4.7 Closing](#47-closing)
- [Block 8 in numbers](#block-8-in-numbers)
- [For review](#for-review)
<!-- /toc -->

## Introduction

Block 8 closes phase 4 with three stages:

- **4.5:** the missing covers.
- **4.6:** the reliability of all the double coding in the phase.
- **4.7:** the closing, with the validation of all records, the check of those with low
  confidence and the review-by-exception spreadsheet.

The gate asks for two things, and both are met:

- **Validation:** the 935 records pass the validator, with no errors.
- **Agreement:** it is above the threshold on every measure.

The gate was approved on 2026-10-25, together with stages 4.3 and 4.4 (`checkpoint-4.3.md` and
`review/control/checkpoint-4.4.md`). The snapshot is in `.snapshots/2026-10-25-phase-4.zip`.

## 4.5 Covers

| Measure | Before | After |
|---|---|---|
| Records with a cover | 704 of 935 | 853 of 935 (91%) |
| Full records with a cover | 310 of 361 | 350 of 361 |
| Light records with a cover | 394 of 574 | 503 of 574 |

**How it was done:**

- **Script:** downloaded again the 9 covers from the research that had failed. The script did
  not read file pages from Wikipedias in other languages (Hebrew, Korean, Romanian, Arabic) or
  pages of books scanned in DjVu, and now it does.
- **Search:** 16 agents searched for the remaining 222 works, leaving out the ISFDB, which
  refuses automated access. These were the sources:
  - the Wikipedia in the original language and Commons;
  - the Open Library and the Internet Archive;
  - library holdings, publisher catalogs and specialist sites, such as FantLab, Aladin,
    Douban and La Tercera Fundación.
- **Workflow:** the cover workflow now accepts images from outside the wikis, always with the
  source page and the license recorded in the record.
- **Check:** I looked at the downloaded images one by one, because the agents cannot see images.
  - I rejected 13 images. In 6 the edition was a different one: *Não Verás País Nenhum*
    (Global), *Der Letzte seiner Art* and *Ausgebrannt* (Bastei paperback), *La primera calle de
    la soledad* (Planeta), *Limbo* (Spanish) and *The Space Traders* (with a new preface). The
    other 7 were a library binding, a table of contents, a text page, a photo of the volume on a
    shelf, a photo too small, or a postage stamp.
  - 11 Open Library images were the title page, not the cover, of the right edition. They were
    recorded as title pages.
  - The image for *Star Sapphire* showed two covers side by side and was cropped.

**Search result:** 140 of the 222 works got an image.

- 108 are from the first edition or the first magazine appearance, and 32 from a later edition,
  each with a note.
- 93 are book covers, 30 magazine covers and 17 title pages.
- Adding the earlier covers, the 853 split into 643 `citation`, 196 in the public domain, 10
  `cc-by-sa` and 4 `cc0`. Of these, 164 are not from the first edition.

**No cover:** 82 works, mostly Japanese (18) and South Asian (10). They include 11 full
records:

- Japanese: *10 Billion Days and 100 Billion Nights*, *At the End of the Endless Stream*,
  *Bokko-chan* and *The Undersea Warship*;
- South Asian: *Sultana's Dream* and *The Diary of a Space Traveller*;
- other traditions: *And Still the Earth* (Brazilian), *Death Ray on a Coral Island*
  (Chinese), *La ciudad muerta de Korad* (Latin American), *Lisboa no Ano 2000* (Iberian) and
  *O tragedie cerească* (Central European).

## 4.6 Reliability

The report is in `docs/reliability.md`. It covers the 85 phase 4 pairs coded with codebook 2.0:
28 relevant works (blocks 2 and 3) and 57 context works (blocks 4 to 6). The 8 pairs from the
trial and the core used codebook 1.0 and have their own report. The pilot report moved to
`docs/reliability-pilot.md`, and `docs/pilot.md` points to it.

| Measure | Result | Verdict |
|---|---|---|
| Gate 1 | 100% agreement (kappa 1.00) | keep |
| Mean kappa of the testable codes | 0.84 (50 of 82 codes) | keep |
| Codes keep / revise / redefine | 48 / 2 / 0 | |
| Novum modes | 89% agreement (kappa 0.79) | |
| Stance: society, novum, horizon | alpha 0.95, 0.96 and 0.97 | reliable |
| Stance: ambivalent | kappa 1.00 | keep |

The two codes in the "revise" band (kappa 0.4 to 0.6) are `organized-science` (0.55) and
`alienation` (0.58). Since the codebook is frozen until the end of the phase, their revision is
left for the next version.

## 4.7 Closing

**Validation:** 935 records (361 full and 574 light), 746 control sample entries and 853
covers, with no errors. Typecheck ok and 82 tests passing. 16 warnings remain:

- 7 low-confidence records (below);
- 9 covers whose date does not match that of the first edition. 8 come from earlier blocks;
  *Peter Wilkins* is from this block, with the title page dated 1751 for a book from December
  1750.

**Targeted check of the 23 low-confidence records:** three agents searched national library
catalogs, publisher records and dated reviews for the source that would settle each conflict.
Result: 12 moved to high confidence, 4 to medium, and 7 remain low.

Corrections applied by the protocol's rules (section 5):

| Work | Field | Before | After | Deciding source |
|---|---|---|---|---|
| *Beyond the Planet Earth* | year | 1916 | 1918 | Zhelnina (Russian Academy of Sciences commission) |
| *The Space Traders* | year / book | 1992 | 1989 / 1992 | Wing (2009) and Lee-Price (2023) |
| *The Twenty-Second Century* | year / writing | 1924 | 1931 / 1924 | the author's preface to the 2nd edition (1935) |
| *Iron Council* | country | GB | US | Kirkus (Del Rey, July 2004) |
| *The Steam Man of the Prairies* | first title | *The Huge Hunter; or, ...* | none | LeBlanc Dime Novel Bibliography |
| Javier Redal (author of *Hijos de la eternidad*) | death | 2006 | 2016 | Wikipedia (es) and Wikidata |

The first editions in the research were also corrected:

- *Darwin's Radio*: HarperCollins, London, May 1999, before Del Rey;
- *Z for Zachariah*: Atheneum, New York, February 1975;
- *The Road to Ein Harod*: Am Oved, Tel Aviv.

The agent proposed putting *Darwin's Radio* in the Darwin series. It was left without a series,
because *Darwin's Children* is not in the corpus, the same rule applied to *She* in 4.1.

**Still low confidence (7):**

- *Metropolis*: the serial is from 1925 for Minden and Bachmann and from 1926 for Elsaesser;
- *The Invincible*: the 1963 serial appears only in the English Wikipedia;
- *Los altísimos*: the year is 1951 in the Memoria Chilena record and 1959 in the other sources;
  the title page of the PDF still has to be checked;
- *Fiasko*: the Deutsche Nationalbibliothek record blocked access;
- *Perfect Society*: it is not known whether the text awarded in 1965 was printed;
- *The Lord from the Spinach Field*: the 1981 serial has only one source;
- *Patalghar*: the year is 2000 or 1996, with no catalog to settle it.

**Review-by-exception spreadsheet:** `review/records-review.xlsx`, with the tabs Review,
Records, Control and Read me. The Review tab holds 281 records, the most decisive first:

| Reason | Records |
|---|---|
| Low confidence | 7 |
| Gate 1 in the coding differs from the corpus | 6 |
| Writer's objection | 27 |
| Gate 1 doubt recorded by the coder | 58 |
| Unknown ending, with horizon 0 | 40 |
| Boundary work | 179 |

A record can have more than one reason. The Control tab holds the 400 light codings of the
control sample.

## Block 8 in numbers

| Measure | Value |
|---|---|
| Agents | 19: 16 for the cover search and 3 for the low-confidence check |
| Cost | ~20 agent hours and ~2.5 million tokens |
| Duration | 2026-10-25, with agents from 7:03 to 12:58 and the closing until about 13:15 |

## For review

- **Low confidence:** the 7 records above. Each one needs a look at a catalog that blocked
  automated access, or at a document that only a person can open.
- **Covers a person can find:** leads that the agents left and could not open:
  - *Sultana's Dream*: image in the MOWCAP archive;
  - *Journey to the Land of Israel*: Potsdam digital library;
  - *Beyond the Planet Earth*: copy of the 1920 edition on tsiolkovsky.org;
  - *The Land Ironclads*: the DjVu of the *Strand Magazine* on Wikisource;
  - *La ciudad muerta de Korad*: the cover reproduced in Acosta's article;
  - *Bokko-chan*: gallery on Hoshi Shin'ichi's official site.
- **Codebook:** `organized-science` and `alienation` were left in the "revise" band. They should
  be revisited in the next version, together with the code proposals kept during the phase.
