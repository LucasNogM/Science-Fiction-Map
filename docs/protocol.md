# Research protocol

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [1. Purpose and research questions](#1-purpose-and-research-questions)
- [2. Scope and sources of bias](#2-scope-and-sources-of-bias)
- [3. Gate 1: what counts as science fiction](#3-gate-1-what-counts-as-science-fiction)
- [4. Gate 2: relevance](#4-gate-2-relevance)
- [5. Units, dates and places](#5-units-dates-and-places)
- [6. The codebook](#6-the-codebook)
- [7. The analytical record](#7-the-analytical-record)
- [8. Relations between works](#8-relations-between-works)
- [9. Lineages and context](#9-lineages-and-context)
- [10. The control sample](#10-the-control-sample)
- [11. Verification and confidence](#11-verification-and-confidence)
- [12. Reliability](#12-reliability)
- [13. Metrics](#13-metrics)
- [14. Limitations](#14-limitations)
- [15. Data files and validation](#15-data-files-and-validation)
- [Appendix A: worked example](#appendix-a-worked-example)
<!-- /toc -->

## Introduction

> Version 1.0, calibrated in the pilot (phase 2). Every later change will be recorded here.

This protocol defines how works are selected, recorded, related and measured. Every rule that a
program can check is enforced by `pnpm validate`, using the schemas in `web/src/data/schema.ts`
and the rules in `web/src/data/rules.ts`. The codebook is in [codebook.md](codebook.md).

## 1. Purpose and research questions

The project maps how the concerns of literary science fiction emerged, spread, changed and
answered one another, from the precursors to the present. It asks:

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

Questions 1, 2, 3, 5, 6 and 7 are answered with measurements over coded records (section 13).
Question 4 is answered with documented relations and curated lineages (sections 8 and 9). The two
kinds of answer check each other.

## 2. Scope and sources of bias

**In scope:** literary science fiction in any language, from the precursors (before 1810) to 2026:
novels, novellas, short stories, collections, anthologies, fix-ups, plays and poems.

**Out of scope:** film, television, comics and games. Adaptations into those media count only as
evidence of a work's reach.

**What the findings describe.** The corpus is a canon built by the criteria below, not a sample
of everything published. Findings describe this canon. Three things limit the bias this
introduces:

- inclusion rests on six kinds of relevance, not only on acclaim (section 4);
- relevance within a work's own tradition is scored separately, so that non-Anglophone works are
  not judged only by their fame in English;
- the control sample (section 10) compares the canon with what was acclaimed at the time.

## 3. Gate 1: what counts as science fiction

A work belongs to the field when its premise rests on at least one **novum**: an element that
departs from the reader's empirical reality and that the work presents as possible through
science, technology or reasoned extrapolation, not through magic or the supernatural. The term
is Darko Suvin's.

The novum does not have to be original. A space opera that uses faster-than-light travel the way
a hundred others did still has a novum. Originality is scored separately (section 4), and is
never required.

**Boundary works** are included and marked when science fiction is one of several frames the
work uses. Each is recorded with one of these kinds and a short note:

| Kind | Use when | Examples |
|---|---|---|
| `science-fantasy` | Science-fictional frame with elements that read as magic | *The Dying Earth*, *Gideon the Ninth* |
| `weird` | Cosmic or weird fiction with a rational, non-supernatural frame | *At the Mountains of Madness* |
| `horror` | Horror whose threat has a science-fictional basis | *Who Goes There?* |
| `fabulation` | Literary fable that borrows science-fictional devices | *Cosmicomics* |
| `satire` | Satire in which the speculative element serves the satire | *Gulliver's Travels* |
| `magic-realism` | Magic realism with a science-fictional element | |
| `mystery` | Detective story in a science-fictional setting, where the mystery dominates | |
| `supernatural-frame` | A supernatural device frames otherwise scientific speculation | *Somnium*, where a daemon carries the traveller to the Moon |
| `frame-narrative` | The science fiction is mostly a story told inside a non-science-fictional narrative | *Death of the Author* |
| `other` | None of the above; the note explains | |

**Excluded:** works whose premise is magical or supernatural (fantasy, ghost stories), and works
where the speculative element is ornamental. Kafka's *The Metamorphosis* and Clarke's
*Piranesi* are excluded: neither frames its premise as scientifically possible.

**Not boundary cases by themselves:**

- An **unexplained** novum, as long as it is not presented as magic: *Kindred* never explains its
  time travel, and stays in.
- A **dream frame** around a speculative world: *Sultana's Dream* stays in.
- **Satire** carried by a coherent science-fictional frame: *Planet of the Apes* stays in. A work
  is a `satire` boundary case only when the speculation serves the satire and nothing more.

## 4. Gate 2: relevance

Each work is scored from 0 to 3 on six dimensions of **global** relevance, plus its standing
within its **own tradition**. Each score needs evidence, summarized in a justification and backed
by at least one source.

| Dimension | 1 | 2 | 3 | Example of a 3 |
|---|---|---|---|---|
| Influence | Echoed by a few later works | Documented influence on several later works or authors | Founded a trope, a subgenre or a lasting term, or shaped much of what followed | *Neuromancer* |
| Acclaim | One shortlist or one reference list | A major award, or several reference lists | Major awards and a constant presence in reference lists and scholarship; for works before the awards or outside their reach, that constant presence alone | *The Left Hand of Darkness*, *We* |
| Reach | Notable in its own market | Widely translated, reprinted or adapted | A global cultural presence | *Nineteen Eighty-Four* |
| Historical role | A notable episode in the genre's history | First or defining work of a tradition, movement or market | A turning point cited in histories of the genre | *Ralph 124C 41+* |
| Representativeness | A typical instance of a movement, subgenre or tradition | A standard example | The canonical exemplar | *Neuromancer*, for cyberpunk |
| Innovation | A fresh variation | Substantially renewed an existing idea or form | Introduced something new to the genre | *Last and First Men* |
| Tradition standing | Known within its tradition | An important work of its tradition | A founding or central work of its tradition | *The Three-Body Problem*, Chinese |

A 0 means there is no evidence for that dimension.

**Scoring tables.** Four dimensions follow fixed tables, so that the same evidence gets the same
score whatever the tradition:

- **Acclaim** counts the work's own record, not its author's. One win of a major award, or
  presence in two or more canonical reference lists, is a 2. Finalist places, however many, are a
  1 without a win, and so are wins of minor, regional, fan or manuscript-contest awards and a
  single canonical list. A win in any category of a major award counts, the categories for
  translated works included. A 3 needs both the awards and the constant presence in lists and
  scholarship: several wins for one work in the same season count as one piece of evidence.
  - *Major awards:* the Hugo, Nebula, Locus, Retro Hugo, Arthur C. Clarke, John W. Campbell
    Memorial, Philip K. Dick, BSFA, Tiptree (Otherwise) and Sturgeon awards, and the World Fantasy
    Award for boundary works; the main award of each national or regional science-fiction field
    (Seiun, Nihon SF Taisho, Galaxy, Chinese Nebula, Korean SF Award, Grand Prix de l'Imaginaire,
    Rosny aîné, Kurd-Laßwitz-Preis, Deutscher Science-Fiction-Preis, Premio Italia, Ignotus,
    Zajdel, Aelita, Nommo, Aurealis, Ditmar, Aurora, Sunburst, Argos); and, for science fiction
    published outside the genre, the principal literary prizes of a national literature (Booker,
    Pulitzer, National Book Award, Goncourt, Deutscher Buchpreis, Strega, Jabuti, Akutagawa, Naoki,
    Mao Dun, International Prize for Arabic Fiction, Miles Franklin, Giller, Rómulo Gallegos and
    their peers).
  - *Counted as 1:* prizes judged on unpublished manuscripts (Planeta, Nadal, Minotauro, Urania),
    regional prizes, prizes for a whole career, and specialist awards such as the Prometheus and
    the Sidewise.
  - *Canonical reference lists:* all-time lists that select the best works of the genre or of a
    national tradition: Pringle's *Science Fiction: The 100 Best Novels* and its sequel by Broderick
    and Di Filippo, the SF Masterworks, the
    Locus and Astounding/Analog all-time polls, the Library of America sets, the best-book
    designations of *Anatomy of Wonder*, Andrews and Rennison's *100 Must-Read Science Fiction
    Novels*, Cowie and Chester's *Essential SF*, Gunn's and del Rey's basic libraries, the SFWA
    *Science Fiction Hall of Fame* anthologies, and national polls such as the S-F Magazine
    all-time polls. Encyclopedias and guides that cover everything are not lists, and a list that
    names a collection or series counts for that book only. Year's-best and reprint anthologies
    count for reach instead.
- **Reach** is a 2 for a work translated into five or more languages, reprinted continuously for
  decades, or adapted into a widely released film, series or game; one to four translations or
  minor adaptations make a 1.
- **Historical role** is a 2 for the first or defining work of a tradition, movement or market
  when a named history or encyclopedia says so without dispute. A contested, qualified or unsourced
  "first" is a 1.
- **Tradition standing** is a 3 when a named history of the tradition's science fiction calls the
  work founding, a classic or a landmark, and a 2 when such a source discusses it as an important
  or representative work. Known within the tradition without such a source is a 1. An
  encyclopedia entry on the author or a scholarly study also counts when it states the work's
  standing (a classic, one of the best-known works, frequently reprinted); a judgement of quality
  alone does not.

**Inclusion.** A work enters the corpus when two or more dimensions, the tradition standing
counted as one of them, score 2 or more, or when any dimension scores 3. A single 2 is not enough:
one piece of strong evidence is common, and two independent ones are what set a relevant work
apart. The exception is the tradition standing outside the anglophone tradition: there a 2 is
enough by itself. The global dimensions are measured mostly with anglophone awards, reference
lists and translation counts, so a work that matters within another tradition rarely shows it on
them, and the standing of 2 already requires a named source. A second exception covers the later
volumes of a series whose first volume is core: a reach of 2 is enough (section 5). Winning, or
not winning, an award neither admits nor excludes a work by itself.

**Levels.** These are computed from the scores, never chosen by hand:

| Level | Rule |
|---|---|
| Core | Two or more global dimensions score 3, or the six global scores add up to 13 or more |
| Relevant | One global dimension scores 3, or the global scores add up to 10 or more, or the tradition standing is 3 |
| Context | Any other work that passes inclusion |

A reviewer may override the computed level, but only with a written reason; the validator lists
every override. The pilot checked the levels against the reviewer's judgement; the corpus screening
then raised the relevant threshold from 8 to 10, because at 8 most of the corpus was relevant and
the levels no longer told the works apart.

**Derived flags:**

- **Precursor:** published before 1810. Precursors appear in their own band, and they are left
  out of the time windows of section 13, which start in 1810.
- **Provisional:** published in the five most recent years (2022 to 2026). The relevance of these
  works has not had time to settle, and the interface says so.

## 5. Units, dates and places

**One record per work.** A work is a single published text: a novel, novella, short story,
collection, anthology, fix-up, play or poem. Lengths follow the usual SFWA thresholds:

- short story: under 17,500 words (novelettes included);
- novella: 17,500 to 40,000 words;
- novel: over 40,000 words.

**Series.** A series is a narrative sequence: volumes that continue one story or follow the same
characters, in an order the author intended (*Foundation*, the Broken Earth trilogy). A shared
setting is not enough, and neither is a publisher's label: Le Guin's Hainish cycle, Yefremov's Great
Ring and Verne's *Voyages extraordinaires* are not series. Each volume is a work of its own and
is scored on its own record: a prize or a list given to the series or to its first volume does
not count for a later one. A volume enters when it passes Gate 2 on those scores, as *Speaker for
the Dead* does, or under the series rule below. Volumes that do not enter are listed in the series
record, without a record of their own, so that the interface can show the whole series.

**The series rule.** When the first volume of a series to pass Gate 2 on its own is at the core
level, every later volume (sequels and prequels alike, by their place in the series) enters with a
reach of 2. A core series is read and translated as a whole, and its continuations carry much of
its weight: the readers of *Dune* go on to *Children of Dune*, and the series' influence rests on
all of it. Scored alone, those volumes show that weight only in their reach, since prizes and lists
go to the first volume, so without the rule the corpus could not show the series at all. The rule
does not reach the volumes of series led by a relevant or context work, and a later volume without
a reach of 2 stays out.

**Stories and collections.** A landmark story is its own work ("Nightfall", "Story of Your
Life"). A collection or anthology is a work only when the book itself matters (*I, Robot*, *The
Martian Chronicles*): when the lists, awards or criticism name the book, not only its stories. A
story that is not a landmark has no record apart from its collection; it is merged into it. A
landmark story keeps its record when a collection that contains it is in the corpus too, because
the evidence for each names a different unit: the story's record stands for the story, and the
book's record for the book as it was assembled and read.

**Expansions.** A novel expanded from a story is a separate work. Both get records only if both
pass Gate 2 on their own. *Flowers for Algernon* is a story from 1959 and a novel from 1966;
normally only one of them qualifies.

**Dates.**

| Field | Rule | Example |
|---|---|---|
| `year` | First publication in any form. A serial counts from its first installment | *The War of the Worlds*: serialized 1897, so `year` 1897 |
| `bookYear` | First book edition, when later than `year` | *The War of the Worlds*: 1898 |
| `firstPartYear` | For fix-ups and works assembled from separately published parts: the earliest part. `year` is then the year of the assembled whole | *Foundation*: `year` 1951, `firstPartYear` 1942 |
| `writtenYear` | When written long before publication | *Paris in the Twentieth Century*: written 1863, published 1994 |
| `circa` | The date is approximate (ancient precursors) | Lucian's *A True Story* |

Plays take the year of publication or of the premiere, whichever came first.

Awards are dated by the year they were presented, whatever year the award itself is named after:
the Nebula for novels of 2025, presented in 2026, is recorded as 2026.

**Places and languages.**

- `language`: the original language, as an ISO 639 code.
- `country`: where the work was first published, as the current ISO 3166 code of that place
  (*R.U.R.*, Prague 1920: `CZ`).
- **Primary tradition:** the literary field the work was written for, from the list in
  `data/traditions.json`. It is decided by the original language, except that
  works first published in South Asia, Africa or Southeast Asia belong to those regional
  traditions whatever their language, and Arabic-language works belong to the Arabic tradition.
  - *We* was written in Russian but first published in English, in New York, in 1924: language
    `ru`, country `US`, primary tradition `russian-soviet`.
- **Secondary traditions:** a second field the work belongs to, typically through its author's
  diaspora. Nnedi Okorafor's novels are primarily `anglophone`, with `african` as a secondary
  tradition.

**Titles.**

- `main`: the title the work is usually known by, in its original language and script.
- `first`: the title the work first appeared under, when it is now known by another. *O Presidente
  Negro* first appeared as *O Choque das Raças*. A later title that only drops a subtitle does
  not count.
- `mainLatin`: a transliteration of `main`, when its script is not Latin.
- `en`: the usual English title, omitted when it is the same as `main`.
- `pt`: the title of the **Brazilian** edition, omitted when there is none. Editions from
  Portugal do not count.

**Identifiers.** Kebab-case ASCII, taken from the shortest unambiguous form of the usual English
title (`the-time-machine`, `rur`), or of the main title when there is no English one. A year
or surname is added only to tell two works apart. Authors use their usual name (`h-g-wells`).

## 6. The codebook

Works are coded with two families of codes from `data/codebook.json`:

- **Novum codes:** what the work speculates about (artificial intelligence, time travel, a
  pandemic…).
- **Question codes:** what the work discusses through that speculation (identity, state power,
  the limits of knowledge…).

Each code has a definition, notes on what it includes and excludes, and two example works. The
codes are arranged in groups for reading. The full list is in [codebook.md](codebook.md).

**How the codebook is built.** Version 0.1 is a seed. In the pilot it goes through three steps:

1. **Open coding.** The pilot works are coded freely, and new codes are proposed wherever 0.1
   does not fit.
2. **Consolidation.** Codes are merged, split or redefined, and each gets a definition, inclusion
   and exclusion notes, and examples. The result is tested for reliability (section 12) and
   adjusted.
3. **Recoding.** All pilot works are recoded with the adjusted codebook, which is then frozen as
   version 1.0.

**Versions.** Codebook versions are MAJOR.MINOR, and every record stores the version it was coded
with (`codebookVersion`):

- A **minor** version (1.0 → 1.1) only clarifies wording or examples, without changing what any
  code covers. Records coded with an earlier minor version stay valid.
- A **major** version (1.x → 2.0) adds, removes, merges or splits codes, or changes what a code
  covers. Every record coded with an earlier major version is flagged by the validator until it is
  reviewed and recoded.
- Versions 0.x are the drafts before the freeze; each draft change counts as major.

**One change while the records are made.** The coders propose codes wherever the codebook does
not fit, but proposals are collected, not applied. They are decided once, after the core works
are recorded: that review produced version 2.0, which added seven codes and widened or clarified
sixteen, and every record made before it was rechecked against those changes. The codebook is
then frozen until every record is done. Proposals made after that never reopen a record: they
are listed among the limitations (section 14) and wait for a version after the records.

**Coding rules.** These guard against the ways coding most often goes wrong, starting with codes
matched to words instead of to what a work does:

1. **Code the work, not a summary.** Coding draws on the whole work and its critical reception.
   Summaries are written afterwards, from the record.
2. **Never infer a code from a word.** A code applies only when the work engages with it as
   defined. "Network" in a summary does not make a work about computing.
3. **Prefer the most specific code.** `extraordinary-invention` is a last resort for an invention
   no specific code covers. It may sit next to codes for other speculative elements of the work,
   never as a second code for the same element.
4. **The code records the question, not the work's answer.** A work that endorses racial
   hierarchy is coded `race-racism`, like one that attacks it. The stance axes (section 7) carry
   the attitude.
5. **When two adjacent values both seem right, choose the more conservative one** and explain in
   the note: the one closer to 0 on the stance axes, the lower one on the 0–3 relevance scales and
   question weights. This keeps the coding reproducible.
6. **Code an anthology or a collection by what recurs.** When its stories share no speculative
   element, code the elements that recur across most of them, or those of the stories criticism
   singles out, and say which in the novum description.

## 7. The analytical record

Each work has one record in `data/works/<id>.json`. Beyond identification (titles, authors,
dates, places, format, series, boundary kind) and relevance (section 4), a record holds the
following.

**Codebook version.** The version of the codebook the codes below were assigned with
(section 6).

**Novum.** One to three novum codes, the main one first. Each has a one-sentence description and
a **mode**, which records how the work relates to that idea:

| Mode | Meaning | Example |
|---|---|---|
| `originates` | Introduces the idea, or gives it the form the genre took up | *Frankenstein*, artificial life |
| `develops` | Substantially extends or rethinks an existing idea | *I, Robot*, robots bound by laws |
| `conventional` | Uses the idea as an established convention | Faster-than-light travel in most space opera |
| `subverts` | Turns the idea's conventions or assumptions against themselves | *Do Androids Dream of Electric Sheep?* |
| `satirizes` | Treats the idea ironically or comically | *The Hitchhiker's Guide to the Galaxy* |

The mode judges what the work does with the idea, not whether it explains it: *Kindred* never
explains its time travel, yet it develops the idea into a confrontation with history.

Following the modes of one novum over time shows its life cycle (section 13).

**Extrapolation.** What the novum changes in the world of the work, in one or two sentences. This
is the causal core of the work: the novum, and what follows from it.

**Central tension.** The two poles the work sets against each other, plus a sentence: creator
versus creature, individual versus state, humanity versus its successors.

**Questions.** One to six question codes, each with a weight and a one-sentence note saying where
in the work the question shows:

- **3, central:** what the work is fundamentally about. At least one question and at most two
  carry this weight.
- **2, developed:** treated substantially.
- **1, present:** visible but secondary.

**Stance.** Three axes, each from −2 to +2, describe the work's attitude. A single utopian,
dystopian or neutral label cannot tell an ambiguous utopia from a collapse that ends in hope;
three axes can.

*Society depicted:*

| Value | Meaning | Examples |
|---|---|---|
| −2 | A dystopia: the society shown is systematically oppressive or broken, and that is central | *Nineteen Eighty-Four*, *The Handmaid's Tale* |
| −1 | A society marked by serious injustice or decay, without being totalizing | |
| 0 | An ordinary society, or one the work does not examine | *Rendezvous with Rama*, *Solaris* |
| +1 | Better than the reader's in important ways, with visible costs | *The Dispossessed* |
| +2 | A utopia: the society is offered as a model | *Looking Backward*, *Herland* |

*Attitude to the novum:*

| Value | Meaning | Examples |
|---|---|---|
| −2 | Alarm: the novum is above all a threat | *R.U.R.*, *The Machine Stops* |
| −1 | Wariness | |
| 0 | Neutral: the novum is a tool or a setting | *The Left Hand of Darkness*, *Kindred* |
| +1 | Favourable | |
| +2 | Enthusiasm: the novum is a promise | *Ralph 124C 41+*, *The Martian* |

*Horizon:*

| Value | Meaning | Examples |
|---|---|---|
| −2 | Fatalism: the outcome forecloses hope | *On the Beach*, *Nineteen Eighty-Four* |
| −1 | Bleak, with a faint possibility | |
| 0 | Open or undecided | *Roadside Picnic*, *Solaris* |
| +1 | Hopeful, at a cost | *Station Eleven* |
| +2 | Hope: things can be made better | *The Ministry for the Future*, *A Psalm for the Wild-Built* |

- **The work's own attitude**, not the coder's: a work that presents a eugenic future as a
  solution is coded as presenting it favourably. Where critics disagree about the work's attitude
  (endorsement or satire, for instance), the note records both readings.
- **For a catastrophe novum** (a pandemic, climate change), the attitude axis judges the
  catastrophe as the work presents it, which is nearly always alarm. Remedies and responses show
  in the horizon.
- **Ambivalent** marks a work that deliberately sustains opposing readings. It is not a way to
  record uncertainty: *The Dispossessed* is subtitled *An Ambiguous Utopia*.
- **Note:** one or two sentences justify the three values.

**Texts.** Three short texts of up to 60 words each, written in plain English from the finished
record:

- **premise:** the starting situation, without spoilers;
- **discussion:** what the work explores;
- **significance:** why it matters to the genre; marked as a spoiler if it gives away the ending.

Evaluative words such as "masterpiece" are not used; the significance has to say what the work
did.

**Awards.** Each award with its category, year, and whether the work won or was a finalist.

**Cover.** Each work is shown with a small image of its **first edition**, stored as
`data/covers/<id>.webp`. The image is chosen as follows:

- **Books:** the cover of the first book edition, in the original language. This also applies to
  works first serialized in magazines, because an issue's cover does not always illustrate the
  serial.
- **Books from before illustrated covers** (roughly before 1900): the title page or the
  frontispiece of the first edition.
- **Short stories:** the cover of the magazine issue or book in which the story first appeared.
- **When the first edition cannot be found:** the earliest edition available, marked as not the
  first edition, with a note saying why.

The record stores:

- the kind of image (`cover`, `title-page`, `frontispiece`, `magazine-cover`);
- the edition: publisher, place and year;
- the source, and the credit (artist or designer), when known;
- the license: `public-domain`, `cc0`, `cc-by` and `cc-by-sa` for free images, with a credit
  required by the last two; or `citation` for covers still under copyright.

Wikimedia Commons is searched first, because it records the license of every file. A
`citation` cover is a low-resolution thumbnail, used only to identify the work in a critical
study, with its source and credit shown on the image credits page. It is removed if the rights
holder asks.

**Confidence.** One of three levels, plus the list of fields checked against a source (section
11).

**Light records.** Works at the context level get a light record: everything above except the
extrapolation, the central tension, the notes on the questions and the three texts. The novum
codes keep their modes and descriptions, the questions their weights, and the stance its note, so
the codes can still be checked against the work. Core and relevant works always get a full
record.

## 8. Relations between works

A relation links an earlier work (`source`) to a later one (`target`) and always points forward
in time.

| Type | Meaning | Example |
|---|---|---|
| `influence` | The later work demonstrably drew on the earlier one | *We* → *Nineteen Eighty-Four* |
| `response` | The later work answers the earlier one's argument or vision | *Brave New World* → *Island* |
| `subversion` | The later work deliberately inverts the earlier one's conventions or values | |
| `rewriting` | The later work retells or reimagines the earlier one | *The Island of Doctor Moreau* → *The Daughter of Doctor Moreau* |
| `homage` | The later work openly pays tribute without retelling | |
| `continuation` | A sequel outside a series, usually by another author | *The Time Machine* → *The Time Ships* |

Order within a series comes from the series record and is not repeated as relations.

**Evidence:**

| Level | Meaning | Requirement |
|---|---|---|
| `documented` | The author said so, or scholarship agrees | At least one source |
| `contested` | Sources disagree | Sources on both sides. *We* → *Brave New World*: Orwell argued that Huxley drew on *We*; Huxley said he had not read it |
| `inferred` | Our own reading of the texts | The description must argue the case |

**Strength:** 1 for a minor or partial link, 2 for a significant one, 3 for a decisive one,
where the later work is hard to imagine without the earlier.

**Similarity is not influence.** Thematic similarity is computed from the codes and shown
separately. It is never stored as a relation.

## 9. Lineages and context

**Lineages** are curated chains of works that tell how one idea travelled: "the creature and its
creator", "the total state". There are 8 to 12 of them. Each has a summary and a short text for
every step, and the steps run in chronological order. A step may join the chain on thematic
grounds alone; where a relation exists between consecutive steps, the interface shows its
evidence. A step's text, or the summary, that tells how a work ends (its own or one it names) is
marked `spoiler` (`summarySpoiler` for the summary), and the interface hides it while the spoilers
are hidden.

**Eras and movements** (`data/eras.json`) place works in literary history: the scientific
romance, the Golden Age, the New Wave, cyberpunk. Each has dates and, optionally, the traditions
it belongs to. A work lists its movements in `movements`.

**Subgenres** (`data/subgenres.json`) are recognised sets of conventions of setting, tone and plot:
space opera, planetary romance, hard SF, military SF, cyberpunk, steampunk, dystopia, utopia,
apocalyptic and post-apocalyptic, lost world, extraordinary voyage, Dying Earth and alternate
history. Each has a definition that says what it includes
and where it ends against its neighbours, with the entries of The Encyclopedia of Science Fiction
it rests on. The list leaves out what the codebook already records as a novum (time travel, alien
contact, future war, climate change), what is a mode rather than a set of conventions (satire,
science fantasy, slipstream), and categories with almost no work in the corpus (prehistoric
fiction, the technothriller). A work has none to three subgenres, in `subgenres`, each `named`,
with the source that calls the work so, or `inferred`, with the reason the definition applies.
Alternate history is not assigned: it is the novum code of the same name, and every work that
carries it has the subgenre. A subgenre is not a movement: *Neuromancer* belongs to the cyberpunk
movement of the 1980s and is a cyberpunk novel; a cyberpunk novel of 2010 is only the second.

**Historical events** (`data/events.json`) are the context against which anticipation and
reaction are measured. Each event has a year, a category, the novum codes it relates to, and
optionally the works that imagined it beforehand (`anticipatedBy`, curated, each earlier than the
event).

## 10. The control sample

To compare today's canon with what was acclaimed at the time, a control sample collects the
best-novel finalists of the Hugo Awards (from 1953) and the Nebula Awards (from 1966, for works
of 1965).

- A finalist that is also in the corpus uses its full record.
- A finalist that fails Gate 1 is listed with the reason for its exclusion: many are fantasy.
- Any other finalist gets a **light coding**: novum codes, question codes with weights, and the
  three stance values. It has no texts, no relevance scores and no relations.

The sample is anglophone and starts in the 1950s, so it checks only that part of the canon. It
includes every finalist, as decided at the end of the pilot. In October 2026 there were 592
distinct finalists; about 280 to 330 of them would be science fiction outside the corpus.

## 11. Verification and confidence

These fields must be checked against at least one external source before the corpus is frozen:
year, authors, main title, format, English title, Brazilian title, awards, and that the cover
comes from the edition it claims. Each record lists the fields that were checked in
`confidence.verified`.

**Preferred sources:**

- ISFDB, for bibliographic data;
- The Encyclopedia of Science Fiction (SFE), for criticism and history;
- award records, such as the Locus Science Fiction Awards Database and the awards' own sites;
- national library catalogues and publishers, for Brazilian editions;
- Wikipedia only as a pointer to those sources.

**Confidence levels:**

| Level | Meaning |
|---|---|
| High | Every verifiable field has been checked |
| Medium | Some fields remain unchecked, but nothing is in doubt |
| Low | Something conflicts or could not be confirmed. It must be resolved before the corpus is frozen, and the validator flags it |

## 12. Reliability

A coding scheme is only useful if applying it twice gives the same result. Agreement is measured
as follows.

- **Double coding.** All 30 pilot works, and then a 10% sample of the corpus stratified by era,
  are coded twice by independent passes. Neither pass sees the other's output.
- **What is compared:**
  - presence of each novum code;
  - presence of each question code at weight 2 or more;
  - the novum modes;
  - the three stance axes;
  - the seven relevance scores.
- **Statistics:**
  - Cohen's kappa for each code that appears in at least five works of the sample, with raw
    agreement reported for rarer codes;
  - Krippendorff's alpha, ordinal, for the stance axes and the relevance scores.
- **Thresholds:**

  | Measure | Keep | Revise the definition | Redefine, merge or drop |
  |---|---|---|---|
  | Kappa | 0.6 or more | 0.4 to 0.6 | Below 0.4 |
  | Alpha | 0.8 or more (reliable) | 0.667 to 0.8 (tentative: the minimum to proceed) | Below 0.667 |

- **Disagreements** are adjudicated by a third coding of the work, and the three codings are
  merged by fixed rules: a code stays when two of the three have it (or only the third, when the
  code was new or newly widened in its version); modes and the field decision go by majority, the
  third breaking ties; a weight is the median of three, or the lower of two; each stance value is
  the median, and ambivalence goes by majority; relevance scores take the lower value. The result
  goes into the final record, and the disagreements are logged in `docs/reliability.md`.

**Caveat.** Two passes by the same kind of coder measure how stable the procedure is, not the
agreement of independent human judges. The reviewer's sample checks at each gate are the human
check.

## 13. Metrics

All metrics are computed at build time from the frozen records. They are descriptive: they show
patterns in this corpus and do not test hypotheses.

**Defaults that apply to every metric:**

- Each work counts once. A variant weights works by level (core 3, relevant 2, context 1).
- Each text counts once: a collection, anthology or fix-up that reprints works of the corpus
  (`reprints` in its record) counts for the share of its pieces that are not in the corpus, or for
  half when its pieces were not counted.
- A horizon of 0 that the coders set because no accessible source tells the ending is missing
  data: it is left out of the measures of the horizon, in the corpus and in the control sample.
  Such works get a targeted search of their ending first. The ending counts only when a source
  says what happens at the end, or the closing pages are read; a source that only judges the
  ending's tone does not count.
- Time windows run from 1810, are 20 years wide, and advance in steps of 5 years. A window with
  fewer than 10 works is shown as having too little data. The last windows stop at the last year
  with data and are marked as cut at the present.
- A question counts as present at weight 2 or more; a novum code counts whenever it is listed.

| Metric | Definition | Answers |
|---|---|---|
| Prevalence | Share of the works in a window that have a code, with a 95% Wilson interval | Question 1 |
| Stance by theme | Mean of each stance axis over the works with a code in a window, with its standard error; at least 5 works | Question 2 |
| Association | Lift and PMI for each pair of codes across the corpus, reported when the pair occurs in 3 works or more | Question 1 |
| Gaps | Pairs expected in 3 works or more that occur in no more than a third of the expected number. Also combinations of code and stance sign (negative, zero, positive) expected in 3 works or more that occur in 1 or none | Question 1 |
| Novelty, transience, resonance | See below | Question 3 |
| Life cycle of a novum | First appearance, and the distribution of modes (originates, develops, conventional, subverts, satirizes) over the windows | Question 1 |
| Anticipation and reaction | For each event: the earliest work with a related novum, the lead time, and the novum's prevalence in the 20 years before and after | Question 5 |
| Traditions | Prevalence and stance by primary tradition, by whether a woman is among the authors, and by movement; groups of at least 10 works | Question 6 |
| Canon and acclaim | Distribution of codes in the corpus and in the control sample over the same windows, with their divergence; finalists missing from the corpus, and corpus works that were never finalists | Question 7 |
| Descent | Incoming and outgoing documented and contested relations per work; inferred relations counted separately | Question 4 |

**Novelty, transience and resonance.** This method comes from Barron, Huang, Spang and DeDeo
(PNAS, 2018).

- **Profile:** each work becomes a profile over all codes. The main novum counts 3, other novum
  codes count 2, and questions count their weight. The profile is normalized to sum to 1.
- **Novelty:** the mean Jensen–Shannon divergence (base 2) between the work and the K works
  published just before it.
- **Transience:** the same, against the K works published just after it.
- **Resonance:** novelty minus transience. A work with high resonance departed from its
  predecessors in a direction its successors followed.
- **Parameters:**
  - K = 20, with 10 and 40 tested as variants;
  - works of the same series are left out of each other's windows, and the window extends to
    keep K works;
  - precursors count as predecessors;
  - the control sample is left out.
- **Too early, too recent:** the first K works have no novelty, and the last K have no
  transience. For the most recent works this shows as "too recent to measure".

The measure describes thematic departure as coded. It does not measure literary quality.

**Robustness.** Every headline finding is recomputed with:

- 10- and 30-year windows;
- K of 10 and 40;
- works weighted by level;
- each series counted as a single work, its first volume in the corpus standing for it.

A finding is called robust only if its direction holds in every variant that bears on it (a
window width, for one, does not change a stance mean).

## 14. Limitations

- The corpus is a constructed canon (section 2). Findings describe it, not everything that was
  published.
- Records are written by a language model, under this protocol and with external checks. Works in
  less-studied traditions are known mostly through translation and criticism, and get lower
  confidence where that shows.
- The critical sources are mostly in English.
- The corpus was gathered from histories, encyclopedias and reference lists, and then checked
  against the canonical lists and the winners of the major awards. The works that check found
  with a single piece of evidence, mostly award-winning short fiction, were screened in a random
  sample of 100, of which 8 passed, and not one by one; a few works that would pass Gate 2 may be
  missing.
- Coding reduces rich works to a few codes and numbers. The texts, the lineages and the essay
  restore some of what this loses.
- The codebook is frozen while the records are made (section 6). Gaps the coders find after the
  freeze are coded with the nearest code and listed as proposals for the next version.
- The early periods have few works. The windows mark where the data is too thin.

## 15. Data files and validation

| File | Contents |
|---|---|
| `data/codebook.json` | Code groups and codes |
| `data/corpus.json` | Every work considered for the corpus, included or excluded, with its relevance scores and the reason for any exclusion |
| `data/traditions.json` | Literary traditions |
| `data/works/<id>.json` | One record per work |
| `data/authors.json` | Authors: name, original-script name, dates, country, publicly stated gender (used only in aggregate) |
| `data/series.json` | Series and their volumes |
| `data/relations.json` | Relations between works |
| `data/lineages.json` | Curated lineages |
| `data/eras.json` | Eras and movements |
| `data/events.json` | Historical events |
| `data/control-sample.json` | The control sample |
| `data/covers/<id>.webp` | First-edition cover thumbnails, one per work |

**Every text field holds the page's languages:**
`{ "en": "…", "es": "…", "esFrom": "…", "pt": "…", "ptFrom": "…" }`. English is the source. The
Spanish and the Portuguese are added in phase 9, and `esFrom` and `ptFrom` record the hash of the
English each was translated from, so that later edits to the English flag the translation as
stale.

**The validator** (`pnpm validate`) checks:

- **Shape:** every file against its schema; unknown fields are errors.
- **Identity:** ids are unique, and work file names match their ids.
- **References:** authors, traditions, movements, series, codes and works all exist, and each
  code belongs to the right family.
- **Gates and levels:** Gate 2, and every level override.
- **Corpus:** included works pass Gate 2 and works excluded on it fail it; every record is an
  included work of the corpus, with the same scores.
- **Coding:** one or two central questions per work, no repeated codes, and codes assigned with
  a codebook version that is still valid (section 6).
- **Dates:** book year not before first publication; written year and first part not after it.
- **Series:** series and volumes point at each other.
- **Relations:** forward in time, and with the sources their evidence level requires.
- **Order:** lineages are chronological, and events come after the works that anticipated them.
- **Covers:** every declared cover has its image file, and every image belongs to a work; the
  credit is present where the license requires it; a first-edition cover carries the year of the
  first edition; a cover from a later edition says why.
- **Translations:** no stale translation. With `--strict-translations` (phase 9 onward), no
  missing translation either.

**Commands**, run from `web/`:

| Command | What it does |
|---|---|
| `pnpm validate` | Validate `data/` |
| `pnpm check` | Typecheck, unit tests, and validation |
| `pnpm docs:codebook` | Regenerate `docs/codebook.md` |
| `pnpm docs:toc` | Regenerate the tables of contents of the Markdown files |
| `pnpm docs:coverage` | Regenerate `docs/coverage.md` from the corpus |
| `pnpm i18n:stamp` | Record `ptFrom` for new translations |

## Appendix A: worked example

The record below is *Frankenstein* as approved at the end of the pilot and rechecked for codebook
2.0, the same file as `data/works/frankenstein.json`. A copy in
`web/tests/fixtures/work-example.json` is validated by the test suite. Every field that could be
checked was, so confidence is high.

```json
{
  "id": "frankenstein",
  "titles": {
    "main": "Frankenstein; or, The Modern Prometheus",
    "pt": "Frankenstein, ou o Prometeu moderno"
  },
  "authors": [
    "mary-shelley"
  ],
  "year": 1818,
  "writtenYear": 1817,
  "format": "novel",
  "language": "en",
  "country": "GB",
  "traditions": [
    "anglophone"
  ],
  "venue": "book",
  "relevance": {
    "influence": 3,
    "acclaim": 3,
    "reach": 3,
    "historicalRole": 3,
    "representativeness": 2,
    "innovation": 3,
    "traditionStanding": 3,
    "justification": {
      "en": "Widely treated as the first modern science fiction novel, the claim Brian Aldiss made for it in Billion Year Spree. It set the pattern of the scientist whose creation escapes his control, and its creature has been retold ever since: on stage from 1823, on film from 1910, and in novels such as Poor Things and Frankenstein in Baghdad."
    },
    "sources": [
      {
        "label": "The Encyclopedia of Science Fiction, entry \"Shelley, Mary Wollstonecraft\"",
        "url": "https://sf-encyclopedia.com/entry/shelley_mary_wollstonecraft",
        "note": "Aldiss's first-SF-novel claim, the 1823 stage adaptation, later reworkings."
      },
      {
        "label": "Brian W. Aldiss, Billion Year Spree (1973)",
        "note": "Argues that Frankenstein is the first science fiction novel."
      },
      {
        "label": "Robert McCrum, The 100 greatest novels of all time (The Observer, 2003), reproduced",
        "url": "https://nicholaswhyte.info/100books/mccrum.htm",
        "note": "Listed at No. 10."
      }
    ]
  },
  "codebookVersion": "2.0",
  "novum": [
    {
      "code": "artificial-life",
      "mode": "originates",
      "description": {
        "en": "Victor Frankenstein, a student of natural philosophy, assembles a body from materials taken from charnel houses and dissecting rooms and brings it to life by a method he keeps secret."
      }
    }
  ],
  "extrapolation": {
    "en": "A new being enters the world with no place in it. Abandoned by its maker and rejected by everyone it meets, it turns to revenge, and creator and creature destroy each other."
  },
  "tension": {
    "poles": [
      {
        "en": "Creator"
      },
      {
        "en": "Creature"
      }
    ],
    "description": {
      "en": "Victor Frankenstein refuses all responsibility for the being he made; the creature demands the care and companionship owed to it."
    }
  },
  "questions": [
    {
      "code": "scientific-responsibility",
      "weight": 3,
      "note": {
        "en": "The novel turns on what a maker owes to what he makes, and on Victor's flight from that debt."
      }
    },
    {
      "code": "personhood",
      "weight": 3,
      "note": {
        "en": "The creature reasons, learns to read from Paradise Lost and Plutarch, and suffers, yet no one will treat it as a person."
      }
    },
    {
      "code": "otherness",
      "weight": 2,
      "note": {
        "en": "Everyone the creature meets, from the cottagers it secretly helps to the villagers who stone it, reacts to its appearance with horror."
      }
    },
    {
      "code": "family-reproduction",
      "weight": 2,
      "note": {
        "en": "Creation is told as a birth followed by abandonment, and the creature's demand for a female companion raises the fear of a new race."
      }
    },
    {
      "code": "human-nature",
      "weight": 2,
      "note": {
        "en": "The creature tells Victor it was benevolent until misery made it a fiend, and on hearing Volney's history of empires it wonders how humankind can be at once so virtuous and so base."
      }
    }
  ],
  "stance": {
    "society": 0,
    "novum": -2,
    "horizon": -1,
    "ambivalent": true,
    "note": {
      "en": "The society shown is ordinary European society of the time, not the subject. The creation brings only ruin and the ending is bleak, with a faint possibility in Walton, who has heard the warning and turns back from his own perilous voyage; sympathy is deliberately split, since the creature is both victim and murderer."
    }
  },
  "texts": {
    "premise": {
      "en": "On an Arctic expedition, Robert Walton takes aboard an exhausted stranger, Victor Frankenstein, who tells his story: as a student of natural philosophy he discovered how to give life to dead matter, built a living being, and fled in horror from what he had made."
    },
    "discussion": {
      "en": "Through the creature's own account of how it learned to speak and read and was rejected by everyone it met, the novel asks what a maker owes to what it makes, and whether monstrosity is born or produced by cruelty."
    },
    "significance": {
      "en": "It replaced magic with the laboratory and founded the story of the created being that turns on its creator, one of the most retold plots in science fiction. Brian Aldiss called it the first science fiction novel."
    },
    "significanceSpoiler": false
  },
  "cover": {
    "kind": "title-page",
    "edition": {
      "publisher": "Lackington, Hughes, Harding, Mavor & Jones",
      "place": "London",
      "year": 1818
    },
    "firstEdition": true,
    "license": "public-domain",
    "source": {
      "label": "commons.wikimedia.org, \"Christie's auction scan of Frankenstein 1818.jpg\"",
      "url": "https://commons.wikimedia.org/wiki/File:Christie%27s_auction_scan_of_Frankenstein_1818.jpg"
    }
  },
  "confidence": {
    "level": "high",
    "verified": [
      "year",
      "authors",
      "titles.main",
      "format",
      "titles.pt",
      "cover"
    ],
    "note": "Written June 1816 to April/May 1817 (writtenYear 1817 marks completion; composition began 1816). Publication date is usually given as 1 January 1818; some accounts give 11 March 1818 as the actual release. The 1818 text was revised for the 1823 two-volume edition (G. and W. B. Whittaker, first English edition to credit Shelley) and more heavily for the 1831 Colburn and Bentley Standard Novels edition, which most popular editions follow. Brazilian editions: 'Frankenstein, ou o Prometeu moderno' (Penguin-Companhia, tr. Christian Schwartz, 2015; DarkSide 'Medo Classico', tr. Marcia Xavier de Brito, 2017 as 'Frankenstein - Ou o Prometeu Moderno'); Zahar publishes it simply as 'Frankenstein' (tr. Santiago Nazarian, 2017 annotated edition and 2020 pocket edition), and many other editions also use the short title 'Frankenstein'. ISFDB could not be consulted (HTTP 403). Relation to R.U.R. rests on critics' readings, not on a located statement by Capek."
  }
}
```

The relevance scores add up to 17, with five dimensions at 3, so the computed level is core.
