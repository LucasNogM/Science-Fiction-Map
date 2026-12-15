# Fact check, part 1 (checker a)

**Parts checked:** Introduction; Before the name; Foundations. **Claims checked:** about 250 (atomic statements: numbers, rankings, stances, dates, authors, languages, premises, relations, lineage steps, quotations). **Problems:** 15.

## Problems

| # | Part | Quote (short) | Problem | Kind | Source (file and field, or table) | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | Introduction | "280 documented relations between works" | The map has 280 relations, but only 249 are documented; 17 are contested and 14 inferred. | wrong | Table 21; findings §4 ("249 documented, 17 contested and 14 inferred") | "280 relations between works, 249 of them documented, which say who answered whom" |
| 2 | Introduction | "close to neutral and leaning, if anywhere, toward hope, however the works are counted" | Under both variants the 1930–1949 horizon falls below zero (−0.08 weighted by level, −0.04 with each series counted once). In those counts it leans slightly toward fatalism, as the essay itself says at line 389 ("the only period since 1910 in which the mean horizon dips below zero"). | imprecise | Table 12; findings §2 "Steady endings" | "close to neutral, between −0.08 and +0.34 however the works are counted, and in most eras leaning toward hope" |
| 3 | Before the name | "Thirteen centuries later Thomas More" | 1516 − 160 = 1,356 years, nearer fourteen centuries than thirteen. Lucian's own dating (160s–170s) does not change this. | imprecise | a-true-story.json year 160 and confidence.note; utopia.json year 1516 | "More than thirteen centuries later" |
| 4 | Before the name | "The answers began at once" | The first works on the map that answer *Utopia* are *The City of the Sun* (1623) and *New Atlantis* (1626), 107 and 110 years later. | overstated | relations.json, every relation with source `utopia` (targets: the-city-of-the-sun 1623, new-atlantis 1626, gullivers-travels, niels-klim, a-modern-utopia) | "The answers began within a century" |
| 5 | Before the name | "takes hints from Godwin" | The source hedges: Swift "may have drawn hints for the voyage to Laputa ... Proposed by H. Neville Davies (1967) and the 1911 Britannica". The essay states it as fact. | overstated | relations.json, the-man-in-the-moone → gullivers-travels (influence), description | "and may have taken hints from Godwin" |
| 6 | Before the name | "Godwin, Swift's great-uncle" | The source supports this ("Swift, Godwin's great-nephew"), but I doubt the degree of kinship. Godwin was born in 1562 and Swift in 1667, 105 years apart, which makes Godwin more likely a more distant kinsman (a great-great-uncle or by marriage). From memory only, not checked. | external-doubt | relations.json, the-man-in-the-moone → gullivers-travels, description | Check the Davies or Lee source, or soften to "Swift's kinsman" |
| 7 | Before the name | "it is the work that later writers answered most on the map" | Table 22 and the findings give a tie: *Gulliver's Travels* and *The Time Machine* each have 10 later works related to them. The essay's own "Who answered whom" (lines 959–960) also says "ten later works related to each". Gulliver leads alone only if contested relations are left out (10 documented against 8) or inferred ones are counted (11 against 10). | overstated | Table 22; findings §4 "A few classics"; relations.json (Time Machine: 2 of its 10 are contested) | "it is, with *The Time Machine*, the work later writers answered most on the map: ten later works are documented as taking something from it" |
| 8 | Before the name | "Read together, the works before 1817 are the kindest on the map." | This holds only for the society axis. On the novum (+0.86 against +0.71) and the horizon (+0.64 against +0.55) the works of 1850–1869 are kinder. The Foundations part says so itself ("judge their inventions more favourably than those of any other period"). | overstated | Table 11 (before 1810 and 1850–1869) | "Read together, the works before 1817 are the kindest to their societies on the map." |
| 9 | Before the name | "the precursors stand outside the windows the metrics compare" | This is true of the 21 works before 1810, not of all 22 precursors of the part's span (160–1817). Bilderdijk's *A Short Account of a Remarkable Aerial Voyage* (1813) falls in the 1810–1829 era and inside the windows. | imprecise | findings-tables.md Introduction ("The 21 works before 1810 fall outside the windows"); Table 1; evidence/1-precursors.md (22 works) | "With so few works, all but one of the precursors stand outside the windows" |
| 10 | Foundations | "it holds the most confident works on the map" | 16 works sit at +2 on all three axes. 8 of them are of 1818–1925 (*What Is to Be Done?*, *Looking Backward*, *News from Nowhere*, *Old-New Land*, *The Future of New China*, *Sultana's Dream*, *Lisboa no Ano 2000*, *Ralph 124C 41+*). Four are precursors (*The City of the Sun*, *New Atlantis*, *The Year 2440*, Restif's *Discovery of the Austral Continent*) and four are later (*Andromeda*, *Noon: 22nd Century*, *Little Know-It-All Roams the Future*, *Ecotopia*). | overstated | data/works/*.json stance (society 2, novum 2, horizon 2) | "it holds half of the most confident works on the map" |
| 11 | Foundations | "Jules Verne made the form of the extraordinary voyage" | The map tags four precursors as extraordinary voyages (*A True Story*, *The Dream*, *The Man in the Moone*, *The Other World*). The subgenre is defined as written "in the manner of Verne's voyages extraordinaires": Verne gave the form its name and model, he did not create it. | imprecise | subgenres.json, extraordinary-voyage, definition; the four precursor records, subgenres field | "Jules Verne gave the extraordinary voyage its name and its model" |
| 12 | Foundations | "In Verne the machine is a means of knowledge, and the records judge it kindly" | True of the three novels named (novum +2, +1, +1) and of most Verne records, but not all. *The Purchase of the North Pole* (1889, a giant cannon) is −1, *Paris in the Twentieth Century* is −1, *The Eternal Adam* (1910, with Michel Verne) is −2, and *The Begum's Fortune* is 0. | overstated | the-purchase-of-the-north-pole.json, paris-in-the-twentieth-century.json, the-eternal-adam.json, the-begums-fortune.json, stance.novum | "and the records judge these machines kindly" |
| 13 | Foundations | map caption: "technology and progress ... narrows decade by decade" | The share does not fall era by era: 50.0% (1830–1849) → 57.1% (1850–1869), and 23.7% (1910–1929) → 25.8% (1930–1949). The tables give no per-decade series. | overstated | Table 5, Technology and progress | "wide in the nineteenth century, narrows over two centuries" |
| 14 | Foundations | "with clubs founded to put its programme into practice" | The record says the clubs formed "to spread its ideas under the name of Nationalism", which is weaker than putting the programme into practice. | imprecise | looking-backward.json texts.significance; eras.json utopian-boom description | "with clubs founded to spread its ideas" |
| 15 | Foundations | Jekyll and Hyde: "had given a respectable doctor's hidden desires a body of their own" | This reveals the identity of Hyde. The record's own boundary note calls it "its secret kept until the closing statements", which makes it a late twist. Borderline: the record's public texts (discussion, significance, significanceSpoiler false) say the same, and the twist is common knowledge. | spoiler | dr-jekyll-and-mr-hyde.json boundary.note; texts.discussion | If the project treats the double as a twist: "had turned a respectable doctor's chemistry on himself". Otherwise keep, consistent with the record texts. |

## Checked and supported

The claims below rest on the most delicate sources: rankings, "only", "first", counts and quotations.

### Introduction

- 935 works, chosen from 1,667 candidates: docs/methodology.md ("1,667: 935 included"), docs/coverage.md.
- "Some twenty traditions", "two works in three are anglophone": Table 1 (20 traditions, 65.3%).
- "a shared list of 82 codes": Table 4 (38 novum codes, 44 question codes).
- The three poles (dystopia–utopia, alarm–enthusiasm, fatalism–hope): docs/methodology.md, stance table.
- Novels published in 2025 are on the map: death-of-the-author.json, sunrise-on-the-reaping.json (year 2025).
- Society judged neutrally or kindly before 1910 (from −0.10 to +0.71): Table 11.
- From the 1910s each era is harsher than the one before (−0.24, −0.33, −0.51, −0.60, −0.75, −0.86): Table 11. The fall is also monotonic under both variants (Table 12).
- "the works of the last fifteen years most harshly of all" (2010–2025, −0.86): Table 11.
- The most recent works end more hopefully than any era since 1910: +0.34 against at most +0.26 (Table 11). Under the variants, +0.34 and +0.32 against at most +0.21 and +0.20 (Table 12).
- The alternative society is the most common novum (267 works): Table 4. Judged kindly in the late nineteenth century (+0.44 in 1870–1889, +0.41 in 1890–1909), −1.32 in 2010–2025: Table 17.
- Technology and progress "more than half" in mid-century (57.1%, 53.6%), "one in twenty" now (5.3%): Table 5.
- The good society and discovery fell; identity, memory, personhood, state power, corporate power, and freedom and control rose: Table 4 trends.
- Twelve lineages: Table 24.
- Seven eras; the global turn starts in 2000: eras.json.

### Before the name

- Lucian is the first work with space travel and More the first with an alternative society: Table 4, "First work".
- 88 events with an earlier work, median lead 195 years: Table 25, note.
- Six of the 25 most-answered works are precursors (*A True Story* 6, *Utopia* 5, *The Man in the Moone* 5, *New Atlantis* 3, *The Other World* 3, *Gulliver's Travels* 10): Table 22.
- Eight core works: Table 1 (before 1810: 8 core); evidence/1-precursors.md.
- Society +0.71 before 1810, higher than any later period (next best +0.29); no precursor society at −2: Table 11; evidence/1-precursors.md ("Societies judged at −2: 0").
- "the least anglophone", "nearly three works in four" from other traditions: 6 of 22 anglophone (27.3%) over 160–1817, evidence/1-precursors.md. At table level the 21 works before 1810 (28.6%) tie with 1850–1869 (28.6%, Table 1). The claim holds for the part's own span.
- *Gulliver's Travels* is the only core work of the era negative on both society and novum (−1/−1). The other seven core works are 0 or positive on both axes: core stances in evidence/1-precursors.md.
- Ten later works documented as taking something from Gulliver, all of documented evidence (Holberg, Voltaire, Wells's *Moreau*, Karinthy, Atwood among them): relations.json; Table 22.
- *Voyage to Faremido* is in Hungarian: voyage-to-faremido.json, language hu.
- *New Atlantis* is "among the kindest works on the map" (+2/+2/+2, one of 16 such works): new-atlantis.json.
- *The Dream*, *The Man in the Moone* and *The Other World* judge their nova kindly (+1 each): records.
- Cyrano (step 1) and *Micromegas* (step 2) head the first-contact lineage, which ends with *Project Hail Mary* (2021): lineages.json, first-contact.
- Journeys into space has 13 steps and ends in 2019: Table 24.
- More "had translated Lucian with Erasmus"; the traveller's name means "nonsense-peddler"; the land is "No-place": relations.json, a-true-story → utopia.
- *New Atlantis* "rejecting one of his customs" (Joabin and the "Feigned Commonwealth"): relations.json, utopia → new-atlantis.
- "the genre's first mad scientists": gullivers-travels.json novum description (the SFE: "first characteristic appearance of the mad scientist").
- *Utopia*'s record calls the book ambivalent: utopia.json, stance.ambivalent true.
- *The Year 2440* has burned most of the books of the past: the-year-2440.json extrapolation. Bradbury came 182 years later (fahrenheit-451.json, 1953).
- Polish, Danish and Russian voyages of the 1770s and 1780s: Krasicki 1776 (pl), Wessel's *Anno 7603* 1781 (da; its record calls the journey "the voyage"), Lyovshin 1784 (ru).
- Grainville's *The Last Man* is the first deep-time work; Shelley "may have taken" the title from it (contested): Table 4; relations.json.

### Foundations

- *Frankenstein*'s novum is −2; seven later works answer it (*Moreau*, *R.U.R.*, *I, Robot*, *Frankenstein in Baghdad* among them): frankenstein.json; Table 22.
- Asimov's Three Laws were written against the Frankenstein complex and against R.U.R.'s revolt: relations.json, frankenstein → i-robot and rur → i-robot.
- Technology and progress at 50% or more in every era of 1830–1889 (50.0, 57.1, 53.6), never again above 33.3%: Table 5.
- The works of 1850–1869 judge their nova most favourably of any period (+0.86): Table 11.
- *Looking Backward* is "as kind as the scale allows" (+2/+2/+2). *News from Nowhere*, *Caesar's Column* and *When the Sleeper Wakes* are documented responses to it: looking-backward.json; relations.json.
- Alternative society in 1890–1909: 48.9% of the works, judged at +0.41, and negative in every later era: Tables 5 and 17.
- Nation and nationalism is in one work in five of 1890–1909 (20.0%); future war in about one in six (15.6%): Table 5.
- In 1890–1909 the other traditions judge society and novum at +0.57 and +0.74, the anglophone works at −0.45 and −0.36. In 1910–1929 the other traditions are harsher on society (−0.37 against −0.04): Table 38.
- *The Time Machine* (society −2), *Moreau* (novum −2) and *The War of the Worlds* (novum −2) each sit at the bottom of the scale on one axis. Six of the 25 most-answered works are by Wells: records; Table 22.
- *Jekyll and Hyde* (−2), *Moreau* (−2) and *She* (−1) judge their nova harshly: records.
- "whose destruction, Wells said, prompted the story": the-war-of-the-worlds.json tension.
- Future war was imagined in Britain, France, Germany, the United States, Hungary and Japan until 1914: eras.json, future-war-fiction description.
- *A Connecticut Yankee* and *Flatland* judge their societies at −2, the only two of the 28 works of 1870–1889 to do so: evidence/2-foundations.md; records.
- Anticipation leads of 74, 87, 32 and 92 years: Table 25.
- *R.U.R.* (−1/−2) and *We* (−2/−2) are "at or near the bottom of the scale": records.
- *We* was "first published in English in New York in 1924": we.json, relevance justification.
- Orwell "took much from it": relations.json, we → nineteen-eighty-four.
- Vonnegut's "cheerfully ripped off" remark (at one remove, through Huxley): relations.json, we → player-piano.
- Bradbury as a boy whispered "Take me home" to Mars: relations.json, a-princess-of-mars → the-martian-chronicles.
- Liang Qichao's novel is "modelled on Looking Backward and Japanese political fiction": the-future-of-new-china.json.
- *Ideal Village* is "partly inspired by Bellamy": ideal-village.json novum description (the relation itself is inferred). "Written under Japanese rule" is external; I believe it (1921, colonial Korea; the record mentions the colonial ban).
- Seventeen core works in 1818–1925: evidence/2-foundations.md (143 works, 17 core).
- Spoilers checked and judged clear: Nemo's private war (record extrapolation; shown from the novel's opening), the Eloi and Morlocks (mid-book), "carries its traveller farther still" (does not say what he finds), "dinosaurs survive to prove a professor right" (follows from the premise), Grainville's "end of the human race" (the premise).
