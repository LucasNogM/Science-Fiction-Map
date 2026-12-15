# Methodology

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Corpus](#corpus)
- [The record](#the-record)
- [The codebook](#the-codebook)
- [Reliability](#reliability)
- [Relations and lineages](#relations-and-lineages)
- [Context](#context)
- [Metrics](#metrics)
- [The control sample](#the-control-sample)
- [Covers and images](#covers-and-images)
- [Limitations](#limitations)
- [Sources](#sources)
- [How to cite](#how-to-cite)
<!-- /toc -->

## Introduction

> **Before you read.** This map was made with the help of generative artificial intelligence and
> may contain errors. It means no disrespect to any person, work or right. The research is purely
> academic, with no commercial purpose.

The Science Fiction Map traces how the concerns of literary science fiction emerged, spread,
changed and answered one another, from the precursors to the present, through 935 works, each
described by a structured record. It asks seven questions:

1. **Themes.** When does each speculative idea and each question appear, how widespread does it
   become, and when does it fade?
2. **Stance.** Where did science fiction express fear and where hope, by theme and by period?
3. **Turning points.** Which works changed what came after them?
4. **Descent.** Which works demonstrably shaped, answered or rewrote which others?
5. **Anticipation and reaction.** What did the genre imagine before it happened, and what did it
   take up only afterwards?
6. **Traditions.** How did different literary traditions treat the same ideas?
7. **Canon and acclaim.** How does the canon as seen today differ from what was celebrated at the
   time?

They are answered in two ways, which check each other, since every pattern leads back to the works
behind it:

- questions 1, 2, 3, 5, 6 and 7 with measurements over coded records;
- question 4 with documented relations between works and curated lineages.

The parts of the method fit together in order:

- **Corpus:** selected by two criteria:
  - belonging to the field;
  - relevance.
- **Record:** each work gets one, with
  - its identity;
  - its relevance scores;
  - a coding with a shared codebook:
    - what it speculates about;
    - what it discusses;
    - its stance on three axes;
  - short texts;
  - a first-edition cover.
- **Relations and context:**
  - documented links between works;
  - lineages;
  - the context the works are read against:
    - eras;
    - movements;
    - traditions;
    - events.
- **Metrics:**
  - computed from the records;
  - compared with a control sample of award finalists;
  - every headline finding recomputed under variants.

The results are shown on the page's screens:

- the timeline;
- the work panel;
- the catalog;
- the theme river;
- the stance;
- the lineages;
- anticipation × reaction;
- the gaps;
- the tropes;
- the traditions;
- this methodology.

The data are the source of truth: the page only reads them.

- Every fact has a source.
- Every relation declares its evidence.
- Every record states its confidence.
- The method was tried on a pilot of 30 works before it was applied to the corpus.
- Every rule a program can check is enforced by a validator.

The metrics are descriptive: they show patterns in this corpus, a canon built by the criteria
below, and test no hypotheses.

## Corpus

### The field

#### In scope

Literary science fiction in any language, from the precursors to 2026, in these forms:

- novels;
- novellas;
- short stories;
- collections;
- anthologies;
- fix-ups;
- plays;
- poems.

Out of scope, and counted only as evidence of reach when a work is adapted into them:

- film;
- television;
- comics;
- games.

#### Belonging to the field

A work belongs to the field when its premise rests on at least one **novum**, Darko Suvin's term
for an element that departs from the reader's empirical reality and that the work presents as
possible through science, technology or reasoned extrapolation, not through magic or the
supernatural. The novum need not be original: a space opera that uses faster-than-light travel like
a hundred others still has one.

Excluded:

- works with a magical or supernatural premise;
- works whose speculative element is ornamental.

None of these makes a work a boundary case by itself:

- an unexplained novum not presented as magic (*Kindred*);
- a dream frame (*Sultana's Dream*);
- satire carried by a coherent science-fictional frame (*Planet of the Apes*).

#### Boundary works

Boundary works are included and marked when science fiction is one of several frames the work
uses, each with one of these kinds and a note:

| Kind | Use when | Example |
|---|---|---|
| Science fantasy | Science-fictional frame with elements that read as magic | *The Dying Earth* |
| Weird | Cosmic or weird fiction with a rational, non-supernatural frame | *At the Mountains of Madness* |
| Horror | Horror whose threat has a science-fictional basis | *Who Goes There?* |
| Fabulation | Literary fable that borrows science-fictional devices | *Cosmicomics* |
| Satire | The speculative element serves the satire and nothing more | *Gulliver's Travels* |
| Magic realism | Magic realism with a science-fictional element | |
| Mystery | A detective story in a science-fictional setting, the mystery dominant | |
| Supernatural frame | A supernatural device frames otherwise scientific speculation | *Somnium* |
| Frame narrative | The science fiction is mostly a story told inside a non-science-fictional one | *Death of the Author* |
| Other | None of the above; the note explains | |

### Relevance

Each work is scored from 0 to 3 on six dimensions of **global** relevance and on its standing in
its **own tradition**. A 0 means no evidence; every other score needs a justification and at least
one source.

| Dimension | 1 | 2 | 3 |
|---|---|---|---|
| Influence | Echoed by a few later works | Documented influence on several later works or authors | Founded a trope, a subgenre or a lasting term (*Neuromancer*) |
| Acclaim | One shortlist or one reference list | A major award, or several reference lists | Major awards and constant presence in lists and scholarship, or that presence alone for works before or beyond the awards (*We*) |
| Reach | Notable in its own market | Widely translated, reprinted or adapted | A global cultural presence (*Nineteen Eighty-Four*) |
| Historical role | A notable episode in the genre's history | First or defining work of a tradition, movement or market | A turning point cited in histories (*Ralph 124C 41+*) |
| Representativeness | A typical instance of a movement, subgenre or tradition | A standard example | The canonical exemplar (*Neuromancer*, for cyberpunk) |
| Innovation | A fresh variation | Substantially renewed an idea or form | Introduced something new to the genre (*Last and First Men*) |
| Tradition standing | Known within its tradition | An important work of its tradition | A founding or central work (*The Three-Body Problem*) |

#### Fixed tables

Four dimensions follow fixed tables, so that the same evidence gets the same score whatever the
tradition:

- **Acclaim,** from the work's own record:
  - a 2 for one win of a major award (below), or for two or more canonical reference lists;
  - a 1 for any of these:
    - finalist places without a win;
    - minor or regional awards;
    - career prizes;
    - manuscript contests;
    - a single list.
- **Reach:**
  - a 2 for any of these:
    - five or more translations;
    - continuous reprinting for decades;
    - a widely released adaptation;
  - a 1 for fewer translations or minor adaptations.
- **Historical role:**
  - a 2 when a named history or encyclopedia calls the work first or defining without dispute;
  - a 1 for a contested or unsourced "first".
- **Tradition standing:**
  - a 3 when a named history of the tradition's science fiction calls the work founding, a classic
    or a landmark;
  - a 2 when it discusses the work as important or representative;
  - a 1 without such a source.

#### Major awards

| Field | Awards |
|---|---|
| The genre | Hugo, Nebula, Locus, Retro Hugo, Clarke, Campbell Memorial, Philip K. Dick, BSFA, Tiptree (Otherwise), Sturgeon |
| Boundary works | World Fantasy Award |
| National and regional fields | The main award of each: Seiun, Galaxy, Grand Prix de l'Imaginaire and their peers |
| Science fiction published outside the genre | The principal prizes of a national literature: Booker, Goncourt, Jabuti and their peers |

#### Inclusion

A work enters when either holds:

- two or more dimensions, the tradition standing among them, score 2 or more;
- any dimension scores 3.

One piece of strong evidence is common; two independent ones set a relevant work apart. Three
further rules:

- Outside the anglophone tradition a tradition standing of 2 is enough by itself: the global
  dimensions are measured mostly with anglophone awards, lists and translation counts, and a
  standing of 2 already requires a named source.
- The later volumes of a series whose first volume is core enter with a reach of 2.
- Winning or not winning an award neither admits nor excludes a work.

### Levels and flags

| Level | Rule (the tradition standing is left out of the sums) |
|---|---|
| Core | Two or more global dimensions score 3, or the six global scores add up to 13 or more |
| Relevant | One global dimension scores 3, or the global scores add up to 10 or more, or the tradition standing is 3 |
| Context | Any other work that passes inclusion |

Levels are computed from the scores; an override needs a written reason, and the validator lists
every one. The levels were checked against the curator's judgement in the pilot, and the relevant
threshold was set at 10 on the screened corpus: at 8, most works were relevant and the levels no
longer told them apart.

Two flags follow from the year:

- a **precursor** was published before 1810; precursors have a band of their own and stay out of
  the time windows, which start in 1810;
- a work of the five most recent years, 2022 to 2026, has **provisional** relevance, since awards
  and lists take years to settle.

### Units, dates and titles

#### One record per work

Each record is a single published text. Lengths follow the SFWA thresholds:

- a short story is under 17,500 words;
- a novella, 17,500 to 40,000;
- a novel, longer.

#### Series

A series is a narrative sequence: volumes that continue one story or follow the same characters, in
the order the author intended. A shared setting or a publisher's label is not enough: the Hainish
cycle and the *Voyages extraordinaires* are not series. Each volume is scored on its own record;
volumes that do not enter are listed in the series record.

#### The series rule

When the first volume of a series to pass on its own is core, every later volume enters with a
reach of 2: a core series is read and translated as a whole, while prizes and lists go to its first
volume. The rule does not reach series led by a relevant or context work.

#### Stories and collections

- A landmark story is its own work ("Nightfall").
- A collection or anthology is a work only when lists, awards or criticism name the book itself
  (*I, Robot*).
- A landmark story keeps its record when a collection that contains it is in the corpus too; the
  metrics then count each text once.
- A novel expanded from a story is a separate work.

#### Dates

The year is the first publication in any form, a serial counting from its first installment. The
record adds:

- the first book edition, when later;
- the earliest part of a fix-up;
- the year of writing, when much earlier;
- *circa*, for approximate dates.

Plays take the year of publication or premiere, whichever came first; awards, the year they were
presented.

#### Places

- The original language.
- The country of first publication.
- A **primary tradition**, one of 20, set by the language, with two exceptions:
  - works first published in South Asia, Africa or Southeast Asia belong to those regional
    traditions;
  - Arabic-language works belong to the Arabic one.
- A secondary tradition, which records, for instance, an author's diaspora.

#### Titles

- The usual title in its original script, with a transliteration where needed.
- The title of first publication, when it differs.
- The usual English title.
- The title of the Brazilian edition.

### Building the corpus

The size of the corpus follows from the criterion: no period or tradition has a fixed number of
places, and every tradition is swept, not only the anglophone one. Candidates came from:

- a seed list;
- the pilot;
- sweeps by tradition and period;
- the later volumes of every series;
- a completeness check against the canonical lists and the winners of the major awards.

The check's candidates were screened in two ways:

- those with two or more pieces of evidence, one by one;
- those with a single piece, mostly award-winning short fiction and far more numerous, through a
  random sample of 100, of which 8 passed.

Every work considered is kept with its scores and the reason for any exclusion, and the curator
reviews flagged cases by exception, the most decisive first.

| Measure | Value |
|---|---|
| Works considered | 1,667: 935 included, 37 excluded as not science fiction, 695 as not relevant enough |
| Levels | 72 core, 285 relevant, 578 context |
| Flags | 21 precursors, 9 provisional, 180 boundary works |
| Language and tradition | 66% written in English; 611 works (65%) anglophone; 20 traditions, each with at least one work |
| Authors | 545 distinct; a woman among the authors of 160 works (17%) |
| Formats | 654 novels, 108 short stories, 70 novellas, 41 collections, 37 fix-ups, 14 anthologies, 8 plays, 3 poems |

The coverage report gives the full distribution by period, tradition, language, format and
authorship, to make the inherited biases visible.

## The record

Besides identity and relevance, each record holds the codebook version it was coded with and the
following.

### Novum

One to three novum codes, the main one first, each with a one-sentence description and a
**mode**: what the work does with the idea, not whether it explains it. Followed over time, the
modes of one novum give its life cycle.

| Mode | Meaning | Example |
|---|---|---|
| Originates | Introduces the idea, or gives it the form the genre took up | *Frankenstein*, artificial life |
| Develops | Substantially extends or rethinks an existing idea | *I, Robot*, robots bound by laws |
| Conventional | Uses the idea as an established convention | Faster-than-light travel in most space opera |
| Subverts | Turns the idea's conventions or assumptions against themselves | *Do Androids Dream of Electric Sheep?* |
| Satirizes | Treats the idea ironically or comically | *The Hitchhiker's Guide to the Galaxy* |

### Extrapolation and central tension

- **Extrapolation:** what the novum changes in the world of the work.
- **Central tension:** the two poles the work sets against each other (creator versus creature,
  individual versus state).

### Questions

One to six question codes, each with a note on where the question shows and a weight:

- **3, central**, one or two per work;
- **2, developed**;
- **1, present**.

### Stance

Three axes from −2 to +2. One utopian or dystopian label cannot tell an ambiguous utopia from a
collapse that ends in hope; three axes can.

| Value | Society depicted | Attitude to the novum | Horizon |
|---|---|---|---|
| −2 | Dystopia: systematically oppressive or broken, and that is central (*Nineteen Eighty-Four*) | Alarm: above all a threat (*R.U.R.*) | Fatalism: the outcome forecloses hope (*On the Beach*) |
| −1 | Serious injustice or decay, not totalizing | Wariness | Bleak, with a faint possibility |
| 0 | Ordinary, or not examined (*Solaris*) | Neutral: a tool or a setting (*Kindred*) | Open or undecided (*Roadside Picnic*) |
| +1 | Better than the reader's, with visible costs (*The Dispossessed*) | Favourable | Hopeful, at a cost (*Station Eleven*) |
| +2 | Utopia: offered as a model (*Herland*) | Enthusiasm: a promise (*The Martian*) | Hope: things can be made better (*The Ministry for the Future*) |

- The axes record the work's own attitude, not the coder's; where critics disagree, the note
  records both readings.
- For a catastrophe novum, the attitude axis judges the catastrophe as the work presents it, and
  the responses show in the horizon.
- **Ambivalent** marks a work that deliberately sustains opposing readings; it is not a way to
  record uncertainty.
- A horizon of 0 set because no accessible source tells the ending is flagged as an **unknown
  ending**.

### Texts

Three texts of up to 60 words in plain English:

- the **premise**, without spoilers;
- the **discussion**, what the work explores;
- the **significance**, why it matters to the genre, marked as a spoiler when it gives away the
  ending.

Evaluative words such as "masterpiece" are not used.

### Awards

Each award the work itself won or was a finalist for, with category and year.

### Subgenres

None to three from a closed list:

- space opera;
- planetary romance, with sword and planet;
- hard SF;
- military SF;
- cyberpunk;
- steampunk;
- dystopia;
- utopia;
- apocalyptic and post-apocalyptic;
- lost world;
- extraordinary voyage;
- Dying Earth;
- alternate history, which comes from the novum code of that name.

Each is defined from its entry in The Encyclopedia of Science Fiction. Left out of the list:

- what the codebook records as a novum;
- modes, such as satire;
- near-empty categories.

A subgenre is either:

- **named**, with the source that calls the work so;
- or **inferred**, with the reason the definition applies.

It is not a movement: a cyberpunk novel of 2010 is not part of the cyberpunk movement of the 1980s.

### How a record is made

- **Research** comes first and gathers, with sources, the facts the record needs:
  - first appearance and edition;
  - authors;
  - awards;
  - a cover candidate;
  - for the coding, a synopsis that includes the ending, and an account of what criticism says
    the work is about and what attitude it takes.
- **Coding** follows, from that research and the sources it cites.
- **Texts** come last, from the finished coding; they cannot change a code, and a disagreement is
  recorded as an objection for the curator.

Relevance comes from the screening and is not scored again.

#### Light records

Core and relevant works get a full record; context works get a light one.

- Left out of a light record:
  - the extrapolation;
  - the tension;
  - the notes on the questions;
  - the texts.
- Kept, so that the codes can still be checked:
  - the modes;
  - the descriptions;
  - the weights;
  - the stance note.
- Its research is shorter:
  - The Encyclopedia of Science Fiction;
  - the Science Fiction Awards Database;
  - the work's Wikipedia article;
  - a shorter synopsis, ending included;
  - one critical reading.

The corpus holds 361 full records, four of them for context works, and 574 light ones.

#### Confidence

These fields are checked against at least one external source, and each record lists the fields
checked:

- the year;
- the authors;
- the main, English and Brazilian titles;
- the format;
- the awards;
- the cover's edition.

| Level | Meaning |
|---|---|
| High | Every verifiable field has been checked |
| Medium | Some fields remain unchecked, but nothing is in doubt |
| Low | Something conflicts or could not be confirmed; the validator flags it |

Low-confidence records get a targeted check of the conflict; seven remain low, where only an
unreachable catalogue or a physical copy would settle it. The screening of the corpus keeps a
confidence of its own, on the evidence for inclusion; the coverage report counts the works it left
at low confidence.

#### Languages

Every text is written in English and translated into Brazilian Portuguese and into a neutral
Spanish; each translation keeps a fingerprint of its English, so that a later change flags it as
out of date.

## The codebook

Works are coded with two families, 82 codes in all.

- **Novum codes (38):** what the work speculates about, in seven groups:
  - minds and machines;
  - life and the body;
  - space and contact;
  - time, reality and physics;
  - social orders and conflict;
  - catastrophe and collapse;
  - other speculative elements.
- **Question codes (44):** what the work discusses through that speculation, in six groups:
  - self and mind;
  - encounter and otherness;
  - power and society;
  - identity and belonging;
  - knowledge, culture and progress;
  - world, survival and the long view.

Each code has:

- a definition;
- notes on what it includes and excludes, which tell neighbouring codes apart;
- two example works.

Works are coded with codes, never with groups; the groups organize the screens.

### Coding rules

1. **Code the work, not a summary**: the whole work, ending included, as its sources describe it,
   and its critical reception; the published texts are written afterwards.
2. **Never infer a code from a word**: "network" in a summary does not make a work about computing.
3. **Prefer the most specific code**: *extraordinary invention* is a last resort, never a second
   code for the same element.
4. **The code records the question, not the answer**: a work that endorses racial hierarchy is
   coded *race and racism*, like one that attacks it; the stance carries the attitude.
5. **Between two adjacent values, choose the more conservative one**: closer to 0 on the stance,
   lower on the scores and weights.
6. **Code an anthology or a collection by what recurs** across its stories, or by the stories
   criticism singles out.

### How it was built and frozen

- A seed version, 0.1, with 33 novum and 32 question codes, was applied freely to the 30 pilot
  works (open coding), giving 0.2 with seven new codes.
- Two independent codings of the 30 works with 0.2 measured agreement and collected the codebook's
  failures.
- In consolidation, codes were added, renamed, widened, redefined or clarified, and the only code
  below the kappa threshold, *scientific responsibility* (0.27), was redefined.
- The pilot was recoded and the codebook frozen as 1.0, with 35 novum and 40 question codes.
- While the records were made, the codebook changed once: proposals were collected, not applied,
  and settled in one review after the core works were recorded. That review produced 2.0:
  - seven codes added;
  - sixteen widened or clarified;
  - the rule for anthologies added;
  - every earlier record rechecked against the changes.
- The codebook is then frozen until every record is done.

Versions are MAJOR.MINOR:

- a minor version only clarifies wording;
- a major one changes what codes cover, and flags every record coded with an earlier major version
  until it is recoded.

## Reliability

Agreement is measured by **double coding**: a work is coded twice, independently, following the
same procedure, from the same research file, and neither coding sees the other. The comparison
covers:

- the field decision (in, boundary, out);
- the presence of each novum code;
- the presence of each question at weight 2 or more;
- the modes, where both codings chose the code;
- the three stance axes and ambivalence;
- in the pilot, the seven relevance scores.

The statistics:

- Cohen's kappa for each code that either coding applied to at least five works of the sample;
- raw agreement for rarer codes;
- Krippendorff's ordinal alpha for the stance and the scores.

| Measure | Keep | Revise the definition | Redefine, merge or drop |
|---|---|---|---|
| Kappa | 0.6 or more | 0.4 to 0.6 | Below 0.4 |
| Alpha | 0.8 or more (reliable) | 0.667 to 0.8 (tentative: the minimum to proceed) | Below 0.667 |

### The pilot

The 30 works, from 13 traditions, were chosen to cover the eras, formats and hard cases the corpus
would meet, and all 30 were coded twice. The hard cases:

- a precursor;
- a play and a poem;
- series;
- boundary works;
- a recent work;
- stories;
- magazine serials.

The pilot also ran every metric to see that it gave a sensible signal.

### The corpus sample

The records were made in batches of about ten works by period and tradition, and one work of every
batch was coded a second time: 85 works, 28 relevant and 57 context, with codebook 2.0. Six core
works were also coded twice, with 1.0, and agreed on every field decision, mode and stance value,
but six are too few to test a code and are not counted below.

### Results

| Measure | Pilot: 30 works, codebook 0.2 | Corpus: 85 works, codebook 2.0 |
|---|---|---|
| Field decision | 97% agreement, kappa 0.89 | 100% agreement, kappa 1.00 |
| Codes frequent enough for kappa | 13 of 71 | 50 of 82 |
| Mean kappa of those codes | 0.83 | 0.84 |
| Keep / revise / redefine | 12 / 0 / 1 | 48 / 2 / 0 |
| Modes, where both chose the code | 86%, kappa 0.73 | 89%, kappa 0.79 |
| Stance: society, novum, horizon | alpha 0.95, 0.93, 0.98 | alpha 0.95, 0.96, 0.97 |
| Ambivalent | kappa 0.62 | kappa 1.00 |

- In the pilot, the relevance scores reached alpha 0.82 to 0.94, all reliable except
  representativeness, tentative at 0.76. Relevance was not scored twice in the corpus.
- In the corpus sample:
  - the 32 codes too rare to test agreed on 98% or more of the works each;
  - *simulated reality* and *collective response* were used by neither coding;
  - *organized science* (kappa 0.55) and *alienation* (0.58) fall in the band for revision, which
    waits for the next major version;
  - most disagreements on modes lie between *develops* and *conventional*.
- Every disagreement is logged by work in the reliability report.

### Adjudication

A third coding of each double-coded work adjudicates, and the three are merged by fixed rules:

- a code stays when two of the three codings have it, or only the third when the code was new or
  newly widened in its version;
- modes and the field decision go by majority, the third breaking ties;
- a weight is the median of three, or the lower of two;
- each stance value is the median, and ambivalence goes by majority;
- relevance scores take the lower value when they differ.

The curator's decisions on flagged cases are applied last.

### What agreement means

Because both codings follow the same procedure from the same research, their agreement measures how
stable the procedure is, not how independent judges would agree, and it does not test the research
itself. The external check is the curator's review of samples drawn by period and tradition, and of
every flagged case.

## Relations and lineages

### Relations

A **relation** links an earlier work to a later one, both in the corpus, always forward in time.

| Type | Meaning | Example |
|---|---|---|
| Influence | The later work demonstrably drew on the earlier | *We* → *Nineteen Eighty-Four* |
| Response | It answers the earlier one's argument or vision | *Brave New World* → *Island* |
| Subversion | It deliberately inverts the earlier one's conventions or values | |
| Rewriting | It retells or reimagines the earlier one | *The Island of Doctor Moreau* → *The Daughter of Doctor Moreau* |
| Homage | It openly pays tribute without retelling | |
| Continuation | A sequel outside a series, usually by another author | *The Time Machine* → *The Time Ships* |

| Evidence | Meaning | Requirement |
|---|---|---|
| Documented | The author said so, or scholarship agrees | At least one source |
| Contested | Sources disagree | Sources on both sides (*We* → *Brave New World*: Orwell argued the debt; Huxley denied reading *We*) |
| Inferred | A reading of the texts | The description argues the case |

The strength of a relation:

- 1 for a minor link;
- 2 for a significant one;
- 3 for a decisive one, where the later work is hard to imagine without the earlier.

Order within a series belongs to the series record, not to relations, and thematic similarity is
never stored as a relation.

#### How relations were found

The research for each full record notes every relation a source states, and each pair is checked,
typed and described with its sources. The 72 core works were searched in both directions; the
context works had a shorter search of their own, keeping at most four relations each, so that
descent would not gather only in fully researched works.

Curation drops links resting on:

- similarity;
- a blog or cover copy;
- credits to a genre or an author rather than a work;
- unsourced claims.

It also moves a debt to the first volume of a series, and marks as inferred a link whose source
names the author but not the work.

#### What the corpus holds

280 relations, joining 288 works.

- By evidence:
  - 249 documented;
  - 17 contested;
  - 14 inferred.
- By type:
  - 174 influence;
  - 50 response;
  - 29 homage;
  - 16 continuation;
  - 6 subversion;
  - 5 rewriting.

### Lineages

Lineages are curated chains that tell how one idea travelled. There are twelve:

- the creature and its creator;
- the total state;
- utopias and their shadows;
- first contact;
- machines that think;
- the end of the world and after;
- journeys into space;
- the altered body;
- gender and society;
- empire and colonization;
- networks and simulations;
- deep time.

How they are made:

- Steps are chosen among the works that carry the theme's codes, in chronological order.
- The texts are written from the records, without new research.
- The lineages were read together, so that they do not repeat steps.
- A step may join on thematic grounds alone; where consecutive steps have a relation, the page shows
  its evidence (13 of 134 links).
- A text that tells how a work ends is marked as a spoiler.

There are 146 steps, 11 to 13 per lineage, from Lucian (160) to 2025, across 3 to 7 traditions
each.

## Context

### Eras

Eras are bands for reading literary history; the precursor flag and the time windows follow the
1810 line instead.

| Era | Years |
|---|---|
| Precursors | 160 to 1817 |
| Foundations: from Frankenstein to Verne and Wells | 1818 to 1925 |
| Genre formation: the pulps and the Golden Age | 1926 to 1945 |
| Postwar expansion | 1946 to 1963 |
| New waves | 1964 to 1979 |
| Cyberpunk and after | 1980 to 1999 |
| The global turn | from 2000 |

### Movements

There are 20 movements, each with:

- dates;
- a description;
- sources;
- where they apply, traditions.

Some are international:

- the scientific romance;
- the Golden Age;
- the New Wave;
- feminist science fiction;
- cyberpunk.

Some belong to one tradition:

- *le merveilleux scientifique*;
- the Soviet Thaw;
- the first generation of Japanese SF;
- the first wave of Brazilian SF;
- the Chinese new wave.

A work joins a movement when a source places it there, not by its date; 155 works belong to at
least one. A label is a movement only when the sources treat it as one.

### Traditions

Traditions are the 20 literary fields the works were written for, primary and secondary.

### Historical events

There are 92 events, from 1815 to 2022, in seven categories:

- science;
- technology;
- politics;
- war;
- society;
- environment;
- culture.

Each has:

- a year;
- the novum codes it relates to;
- its sources.

An event may name the works that imagined it, only earlier ones, and only when a source says so.

## Metrics

All metrics are computed from the frozen records when the page is built.

### Defaults

- **Works:** each counts once; a variant weights them by level:
  - core 3;
  - relevant 2;
  - context 1.
- **Texts:** each counts once. A collection, anthology or fix-up that reprints corpus works counts
  for the share of its pieces not in the corpus, or for half when its pieces were not counted;
  fifteen books are weighted this way.
- **Codes:** a question counts at weight 2 or more; a novum code whenever it is listed.
- **Unknown endings:** missing data, left out of every measure of the horizon, in the corpus and the
  control sample. Such works first get a targeted search, and an ending counts only when a source
  says what happens at the end, or the closing pages are read, not when a source only judges its
  tone. After it, 34 corpus works and 31 finalists remain unknown.
- **Windows:** from 1810, 20 years wide, in steps of 5 years. The last windows stop at the last year
  with data and are marked as cut at the present.
- **Uncertainty:** so that weights do not overstate precision,
  - shares carry a 95% Wilson interval over the effective number of works (Kish's formula);
  - stance means carry a standard error over the same number.

### The metrics

| Metric | Definition | Answers |
|---|---|---|
| Prevalence | Share of the works in a window that have a code | 1 |
| Trend and peak | Least-squares slope of a share over the windows, in points a decade; the window of 20 works or more where it is highest | 1 |
| Stance by theme | Mean of each axis over the works with a code, by window or overall | 2 |
| Association | Lift (works with both codes over what chance would give) and PMI, its base-2 logarithm | 1 |
| Gaps | Pairs that chance would put in many works and that rarely meet | 1 |
| Stance gaps | A stance sign (negative, zero, positive) a theme rarely takes, against that sign's share in the corpus | 1 |
| Life cycle of a novum | Its first work, and the mix of its modes over the windows | 1 |
| Novelty, transience, resonance | Departure from the works just before, and how far those after followed | 3 |
| Descent | Related works per work, documented and contested together, inferred apart | 4 |
| Anticipation and reaction | Per event: the earliest work with a related novum, the lead time, and the share with a related code in the 20 years before and the 20 from it | 5 |
| Traditions and groups | Prevalence and stance by primary tradition, by a woman among the authors or editors, and by movement | 6 |
| Canon and acclaim | Code shares in the corpus and the control sample over the same windows, the Jensen–Shannon divergence of their mean profiles, and the works in one set only | 7 |

The **theme river** shows, for each window, the share of works with a code of each novum group,
with its interval, and the mix scaled to 100%. In the comparison of groups, a theme is called more
frequent in a group when it is at least half as frequent again there as across the corpus.

### Resonance

Resonance follows Barron, Huang, Spang and DeDeo (PNAS, 2018).

- **Profile:** each work becomes a profile over the codes, normalized to 1:
  - the main novum weighs 3;
  - the other novum codes, 2;
  - the questions, their weight.
- **Novelty:** the mean Jensen–Shannon divergence, base 2, from the K works published just before.
- **Transience:** the same, against the K works just after.
- **Resonance:** novelty minus transience; a high value marks a departure that successors followed.
- **K** is 20.
- **Exclusions:**
  - works of the same series stay out of each other's windows;
  - precursors count as predecessors;
  - the control sample is left out.
- **Coverage:** the first K works have no novelty and the last K no transience ("too recent to
  measure"); 894 of the 935 works are measured.

The measure describes thematic departure as coded, not literary quality.

### Minimum numbers of works

In the findings, computed when the page is built:

| Measure | Minimum |
|---|---|
| A window read as data | 10 works |
| A stance mean | 5 works |
| An association | The pair in 3 works or more |
| A gap | Expected in 3 works or more, found in a third of that or fewer |
| A stance gap | Expected in 3 works or more, found in 1 or none |
| A group, or a theme frequent in it | 10 works in the group; the theme in 3 of them |
| A divergence between corpus and control sample | 10 works in each set |

On the screens, which compute their numbers over the works that pass the filters:

| Measure | Minimum |
|---|---|
| A window, a share or a count drawn | 3 works; fewer is hatched |
| A stance mean drawn | 3 works; fewer is hidden until the reader asks, then hatched |
| A group compared | 10 works |

### Robustness

Every headline finding is recomputed under these variants:

- 10- and 30-year windows;
- K of 10 and 40;
- works weighted by level;
- each series counted as a single work, its first volume standing for it.

A finding is **robust** only if its direction holds in every variant that bears on it: a window
width does not bear on a stance mean, and K bears only on resonance.

The candidates are the codes in 30 works or more and the strongest results:

- trends of at least half a percentage point a decade, whose sign must hold;
- peaks, whose window must move no more than 15 years;
- stance signs on the society and horizon axes, taken where the mean is two standard errors from 0
  in 10 works or more;
- the 20 most resonant works, which must stay among the first 50;
- the 15 strongest associations, whose lift must stay at 1.5 or more.

Of 217 candidates, 158 hold:

- 28 of 29 trends;
- 15 of 15 associations;
- 76 of 87 stance signs;
- 33 of 66 peaks;
- 6 of 20 resonant works.

The stance by era was checked separately, under the weighting and the series variant. Not tested:

- the shares by era;
- the life cycles;
- the novum axis;
- the ranking of themes.

Because the most resonant works shift with K, resonance is shown only as an exploratory measure,
and turning points are told through the relations and the lineages.

### How uncertainty is shown

Each kind has one mark, the same on every screen:

- too few works;
- cut at the present;
- provisional relevance;
- unknown ending;
- not robust.

Spoilers are hidden by default:

- a significance that reveals the ending;
- the horizon and the stance note;
- lineage texts that tell an ending;
- the horizon axis of the stance charts, since under a filter a mean of a few works can give their
  endings away.

Under a filter the robustness marks drop, because the check was made over the whole corpus.

## The control sample

To compare today's canon with what was acclaimed at the time, a **control sample** collects every
best-novel finalist of these awards, from the Science Fiction Awards Database: 746 finalist places,
593 distinct works.

- the Hugo Awards, from 1953;
- the Nebula Awards, from 1966, for works of 1965.

Each finalist is treated in one of three ways:

- a finalist in the corpus uses its full record: 185 works;
- a finalist that fails the field criterion is listed with the reason, nearly always fantasy: 128;
- every other finalist gets a **light coding**, 280 finalists, 44 of them boundary works:
  - novum codes;
  - question codes with weights;
  - the three stance values;
  - no texts, scores or relations.

The comparison sets the corpus novels and fix-ups from 1953 on, and their anglophone part, against
the 280 coded finalists.

- The light coding rests on fewer sources and carries about a fifth fewer questions per work (3.31
  against 4.02) but as many novum codes (2.38 against 2.40), so part of any gap in questions is
  coding.
- 31 of the finalists (11%) have an unknown ending.
- The sample is anglophone and starts in the 1950s, so it checks only that part of the canon.
- Since the corpus is built by this method's criteria, the comparison describes them as much as
  later reception.

## Covers and images

Each work is shown with an image of its **first edition**:

- the cover of the first book edition in the original language, including for works first
  serialized;
- the title page or frontispiece, for books from before illustrated covers;
- for a short story, the magazine issue or book where it first appeared.

When the first edition cannot be found, the earliest available edition is used, marked, with a note
saying why.

Each image records:

- its kind;
- its edition: publisher, place, year;
- its source;
- its credit, when known;
- its licence:
  - public domain;
  - CC0;
  - CC BY or CC BY-SA, both with credit;
  - **quotation**, for covers under copyright.

Wikimedia Commons is searched first, because it records every file's licence; then other open
libraries, archives and catalogues. A cover is checked against the edition it claims. A quotation
cover is a low-resolution thumbnail, used only to identify the work in a critical study, with its
source and credit on the image credits page, and it is removed if the rights holder asks.

Of the 935 works, 853 have a cover:

- 643 as quotation;
- 196 in the public domain;
- 14 under a free licence.

The 82 without one, mostly Japanese and South Asian, show a typographic placeholder, never a stock
image.

## Limitations

### A constructed canon

Findings describe this corpus, not everything published.

### Anglophone weight

- 65% of the works are anglophone and 66% written in English.
- The critical sources are mostly English, and the global dimensions of relevance lean on
  anglophone awards and lists.
- Works of less-studied traditions are known mostly through translation and criticism.

### Missing works

- Single-evidence candidates were screened only by sample, so relevant works may be missing.
- The sources name 407 works outside the corpus as ancestors or answers; these weigh most on
  descent. Among them:
  - Cherryh's *Foreigner*;
  - Conrad's *Heart of Darkness*;
  - Calvino's *Invisible Cities*.

### Research

- Records rest on published accounts of the works, and coding on a research file, not on a new
  reading of every text.
- Light records rest on fewer sources, among them a Wikipedia article.
- The ISFDB, the first bibliographic source the method names, could not be consulted.

### Agreement

It measures the stability of one procedure from shared research, not the agreement of independent
judges. Besides:

- the corpus sample has no core work;
- 32 codes were too rare to test;
- *organized science* and *alienation* reach only kappa 0.55 and 0.58;
- relevance was scored twice only in the pilot.

### A frozen codebook

Gaps found later were coded with the nearest code and wait for a later version. Among them:

- nanotechnology;
- new power sources;
- mental illness;
- drugs;
- paranoia;
- slavery;
- cultural imperialism.

### Coding reduces

A work becomes a few codes, about 2.3 novum codes and 4 questions for the novels since 1953, which
narrows resonance and makes pairs of novum codes rare by construction.

### Thin early data

- The 21 precursors stay outside the windows.
- Each 20-year era before 1890 has 28 works or fewer.
- The 1810s, 1820s, 1840s and 1850s have fewer than five works each.

### The present

- Nine works have provisional relevance.
- The windows cut at the present hold 21 and 50 works.
- The last K works have no resonance.

### Unknown endings

34 corpus works and 31 finalists, unevenly:

- 11% of the finalists and of the non-anglophone novels since 1953;
- under 2% of the anglophone ones.

### Spoilers

The switch hides what tells an ending:

- the horizon;
- the stance note;
- a significance marked as one;
- the marked steps and summaries of the lineages.

The novum and the texts that describe it stay in view, so a work whose idea is its revelation, such
as *The Invention of Morel*, shows it in its own panel; the lineages, where it is met inside other
works' stories, hide it.

### The control sample

It is anglophone, starts in 1953 and is coded lightly.

### Groups

- Groups mix period with place.
- Groups under 40 works have wide margins.
- Seven traditions with fewer than 10 works are left out of the comparisons by tradition.
- A woman is among the authors of 17% of the works, and of half of the works since 2010.

### Descent

It gathers in older classics: they have had longer to be answered, and histories centre them.

### Cause

Anticipation and reaction set different works side by side, include the long trends, and cannot
show cause.

### Robustness

It was tested only for frequent codes and the strongest results.

### Partial records and weights

- Seven records remain at low confidence.
- Fifteen books that reprint corpus works count only in part.

## Sources

- **The field**
  - Darko Suvin, for the novum.
- **Reference works**
  - The Encyclopedia of Science Fiction, for criticism, history and the subgenres.
  - The ISFDB, named for bibliography.
  - The Locus Science Fiction Awards Database, for awards.
  - The Science Fiction Awards Database, for awards.
  - The awards' own sites.
  - National library catalogues and publishers, for the Brazilian editions.
  - Wikipedia, as a pointer to the sources above.
  - Aldiss's *Billion Year Spree*, a history of the genre.
  - The history of the genre by Roberts.
  - The history of the genre by Luckhurst.
  - Named histories of each tradition.
- **Canonical reference lists**
  - Pringle's *Science Fiction: The 100 Best Novels*.
  - Its sequel by Broderick and Di Filippo.
  - The SF Masterworks.
  - The Locus all-time polls.
  - The Astounding/Analog all-time polls.
  - The Library of America sets.
  - *Anatomy of Wonder*.
  - Andrews and Rennison's *100 Must-Read Science Fiction Novels*.
  - Cowie and Chester's *Essential SF*.
  - Gunn's basic library.
  - Del Rey's basic library.
  - The SFWA *Science Fiction Hall of Fame*.
  - National polls, such as the S-F Magazine all-time polls.
- **Images**
  - Wikimedia Commons.
  - The Open Library.
  - The Internet Archive.
  - Wikipedia in the original language.
  - Library and publisher catalogues.
  - Natural Earth, for the world map.
- **Method**
  - The SFWA length thresholds.
  - ISO 639 for languages and ISO 3166 for countries.
  - Cohen's kappa.
  - Krippendorff's alpha.
  - The Wilson interval.
  - Kish's effective sample size.
  - Lift and pointwise mutual information.
  - The Jensen–Shannon divergence.
  - Barron, Huang, Spang and DeDeo (PNAS, 2018), for resonance.

## How to cite

Cite the map by its author, its title and its year. Where it was consulted online, add its address
and the day it was consulted, since its records may be revised. APA gives the author's first names
as initials; ABNT and BibTeX give them in full.

- **APA:** Morais, L. N. (2026). *Science Fiction Map* [Interactive map].
- **ABNT:** MORAIS, Lucas Nogueira. **Science Fiction Map**. 2026.
- **A record:** the title of its work, as a part of the map, with the address of the record, the
  map's address followed by `#/en/work/` and the work's id:
  - MORAIS, Lucas Nogueira. Frankenstein; or, The Modern Prometheus. In: MORAIS, Lucas Nogueira.
    **Science Fiction Map**. 2026. `#/en/work/frankenstein`.

In BibTeX:

```
@misc{morais2026sfmap,
  author = {Morais, Lucas Nogueira},
  title = {Science Fiction Map},
  year = {2026}
}
```
