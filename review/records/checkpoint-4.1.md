# Stage 4.1 check (core)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Sample for review](#sample-for-review)
- [Exceptions](#exceptions)
- [Code proposals](#code-proposals)
- [Codebook 2.0 applied](#codebook-20-applied)
- [Agreement](#agreement)
<!-- /toc -->

## Introduction

Block 1 built the 52 full records for the core works that did not have a record yet (the other 4
core works came from the 4.0 trial). The 4.1 check asks for three things:

1. review a sample of the records;
2. look at the exceptions that the research, the coding and the texts flagged;
3. decide the code proposals in a single codebook revision (done: codebook 2.0).

The records are in `data/works/`. The reading sheet for the 52 is
[core-records.md](core-records.md), in chronological order.

## Sample for review

Ten works drawn across five strata of period and tradition, two per stratum (seed
20261016). The exceptions in the next section are left out of the draw; review them separately.

| Stratum | Works |
|---|---|
| Outside the anglophone tradition (6) | *L'An 2440* (1771); *Válka s Mloky* (1935) |
| Anglophone, before 1900 (11) | *Gulliver's Travels* (1726); *The Man in the Moone* (1638) |
| Anglophone, 1900–1959 (15) | *I, Robot* (1950); *Starship Troopers* (1959) |
| Anglophone, 1960–1979 (13) | *A Wrinkle in Time* (1962); *The Man in the High Castle* (1962) |
| Anglophone, 1980 onward (7) | *The Shadow of the Torturer* (1980); *Ender's Game* (1985) |

For each one, the usual: the level, whether the novum and the questions describe the work, whether
the stance is the work's and not the characters', and whether the texts are correct and free of
undue spoilers.

## Exceptions

**Identity corrections** (the research found them and the assembly did not apply them; decide each
one):

- *A True Story*: format short story → novella (Wikipedia). The date, c. 160, is also approximate.
- *A Connecticut Yankee in King Arthur's Court*: first published as *A Yankee at the Court
  of King Arthur*, in London, four days before the American edition (SFE). If this holds, the
  country changes from US to GB.
- *Válka s Mloky*: capitalization of the title, with "Mloky" capitalized (Czech Wikipedia and the
  1936 cover).
- *She*: the research places it as volume 1 of the Ayesha series; the corpus does not have the
  series.
- *Star Maker*: the research links it to the *Last and First Men* series; the corpus does not.
- *The Man in the Moone*: on the line between short story and novella.
- *Ender's Game*: the novel may have come out online in 1984 (Delphi, according to the 1986
  *Compute!*); the corpus has 1985.

**Coding and texts:**

- *Stranger in a Strange Land*: the coder doubted Gate 1 (SF or science fantasy); kept it
  "in".
- *Starship Troopers*: the writer thinks the society stance is +2, not +1 (the society is offered
  as a model).
- *New Atlantis*: the writer thinks `extraordinary-invention` does not fit (it is a catalog of
  inventions, not one invention); it depends on the code proposal for organized science.
- *Strange Case of Dr Jekyll and Mr Hyde*: the significance text reveals that Jekyll is Hyde, and
  the spoiler flag is set to false.
- *Star Maker* and *A Martian Odyssey*: the significance texts quote praise (Clarke, Webster).

**Covers:** 51 of 52 have a cover; *Red Mars* has none on Wikimedia. Seven are from a later
edition. The covers of *Who Goes There?* and *Nightfall* are from the anthology *Adventures in
Time and Space* (1946), because the original magazines are not on Commons.

## Code proposals

The coders proposed 45 changes (with repeats) in the trial and in block 1. Grouped, they come to
26. I count as independent the coders who did not see each other's work.

### New codes

| Proposal | Type | Requested by | I recommend |
|---|---|---|---|
| `human-nature`: human nature, moral evil, humanity as corrupt or perfectible (*Gulliver*, *Jekyll*, *Moreau*) | question | 4 coders, 2 works | adopt |
| `heroism-leadership`: charismatic leaders, messiahs, the cult of the hero (*Dune Messiah*, *Dune*, *Lord of Light*) | question | 3 coders, 1 work | adopt |
| `terrestrial-intelligence`: non-human intelligences from Earth, neither alien nor altered (Čapek's salamanders, the Houyhnhnms) | novum | 3 coders, 1 work | adopt |
| `organized-science`: science as institution and project, the academies and the scientist-projector (*New Atlantis*, the Lagado of *Gulliver*) | novum | 3 coders and 1 writer, 2 works | adopt |
| `childhood-youth`: childhood, youth, education and coming of age (*Ender's Game*, *The Hunger Games*, *Starship Troopers*) | question | 2 coders, 3 works | adopt |
| `nation-nationalism`: nation, patriotism, national rivalry and decline (*Cat Country*, *The Battle of Dorking*) | question | 2 coders, 2 works | adopt |
| `collective-minds`: collective and hive minds (*Star Maker*, *Last and First Men*, *Childhood's End*) | novum | 1 coder, 3 core works | adopt |
| `future-language`: invented or future language as speculation (*A Clockwork Orange*) | novum | 1 coder | no; `language-communication` already covers the work that discusses language |
| `medicine-neuroscience`: speculative medicine and brain science (*Passage*) | novum | 1 coder | no; one work, and `extraordinary-invention` covers the technique |

### Expansions of existing codes

| Code | Expansion | Requested by | I recommend |
|---|---|---|---|
| `evolution-transcendence` | the evolutionary past too: origins, survivals, degeneration (*Moreau*, *The Lost World*, *Journey*) | 2 coders, 3 works | adopt |
| `biological-alteration` | transplants (*Orlac*) and mass sterility (*The Handmaid's Tale*, *Children of Men*) | 2 coders | adopt |
| `technology-progress` | progress in general, technical, moral or social (*L'An 2440*) | 1 coder | adopt; the definition already starts with "faith in progress" |
| `scientific-responsibility` | the rules built into created beings, machine ethics (*I, Robot*) | 1 coder | adopt |
| `reality-illusion` | lies, hoaxes and unreliable testimony (*A True Story*) | 1 coder | adopt |
| `embodiment` | cognitive disability, made explicit (*Flowers for Algernon*) | 1 coder | adopt |
| `alien-worlds` | invented secondary worlds, explored as speculation (*Perdido Street Station*) | 1 coder | adopt |
| `art-culture` | myth, legend and their retelling (*Nova*) | 1 coder | adopt |
| `state-power` | bureaucracy and administrative indifference (*Hitchhiker's Guide*) | 1 coder | adopt as an inclusion note |
| `freedom-control` | totalizing ideologies (*Tlön*) | 1 coder | adopt as an inclusion note |
| `media-consumerism` | philistinism and petty-bourgeois manners (*The Bedbug*) | 1 coder | adopt as an inclusion note |
| `good-society` | the city and architecture as the form of a social order (*Squaring the Circle*) | 1 coder | adopt as an inclusion note |
| `collective-response` | public trust in science and in experts (*The Wandering Earth*) | 1 coder | adopt as an inclusion note |

### Clarifications and a rule

- `time-travel`: say that the long sleep that leads to the future counts (*Looking Backward*, *When
  the Sleeper Wakes*). Two coders. Adopt.
- `alternate-history` × `parallel-worlds`: an alternate world with no point of divergence
  (*Gloriana*) goes in `alternate-history`. Adopt.
- `social-engineering`: emotion devices, imposed or chosen (the mood organ in *Do Androids
  Dream*), go here, not in `biological-alteration`. Adopt.
- **Rule for heterogeneous anthologies** (protocol, not codebook): code the elements that recur in
  most of the stories, or those of the stories the critics single out, and say which in the note
  (*Dangerous Visions*). Adopt.

## Codebook 2.0 applied

The recommendations above were applied on 2026-10-16 as **codebook 2.0** (82 codes). The
protocol calls every change that adds codes a major change (section 6), and it now also says that
the codebook changes only once while the records are being made: later proposals do not reopen
records; they remain as a limitation.

The 102 records (30 from the pilot, 20 from the trial and 52 from the core) were checked again only
against the changes, by 10 agents, from the records and research already saved. Fifty-three
changed; the files, with the reason for each change, are in `review/records/recheck/`. Use of the
new codes:

| Code | Records |
|---|---|
| `childhood-youth` | 11 |
| `human-nature` | 8 |
| `nation-nationalism` | 8 |
| `organized-science` | 5 |
| `heroism-leadership` | 5 |
| `collective-minds` | 2 |
| `terrestrial-intelligence` | 2 |

**Review decisions to check:**

- *Gulliver's Travels*: the novum became `terrestrial-intelligence` and `organized-science` (both
  satirized); `longevity-immortality` and `unexplored-earth` were removed. In the questions,
  `human-nature` 3 replaced `personhood`.
- *Válka s Mloky*: `alien-contact` and `alien-invasion` became a single `terrestrial-intelligence`.
- *New Atlantis* and *Star Maker*: the new code (`organized-science`, `collective-minds`) became
  the main novum.
- *L'An 2440*: gained `time-travel` for the long sleep, although the work presents it as a dream;
  the original coder had left it out for that reason.
- *The Bedbug*: `time-travel` (the 50-year freezing) replaced `artificial-life`.
- *Strange Case of Dr Jekyll and Mr Hyde*: `human-nature` with weight 3, alongside `identity` 3.
- In records that already had six questions, the new code removed the weakest one: `love-desire`
  from *Nineteen Eighty-Four*, `war-violence` from *The Hunger Games*, `mortality` from *Stranger
  in a Strange Land*, among others.
- *Last and First Men* was left without `collective-minds`, which applies, because it already had
  three novum codes.

## Agreement

Six core works were double coded: *Gulliver's Travels*, *Looking Backward*, *Válka
s Mloky*, *A Canticle for Leibowitz*, *The Dispossessed* and *The Handmaid's Tale*. There was 100%
agreement on Gate 1, on the novum modes, on the three stance axes and on ambivalence (alpha 1.00).
With six works, no code appears in five, the minimum for per-code kappa; the per-code test is left
for 4.6, with the ~90 pairs of the phase. Report:
[reliability-core.md](reliability-core.md).
