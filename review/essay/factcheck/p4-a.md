# Fact check, part 4 (checker A)

**Parts checked:** The global turn; The long view; Who answered whom; The canon and the shortlists; What this map cannot see; Conclusion. **Claims checked:** 222. **Problems:** 14.

## Problems

| # | Part | Quote (short) | Problem | Kind | Source (file and field, or table) | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | The global turn | "Perdido Street Station (2000), the touchstone of the New Weird" | The source names two touchstones, not one: Perdido Street Station and VanderMeer's Ambergris stories. | overstated | data/eras.json, new-weird, description ("Perdido Street Station (2000) and Jeff VanderMeer's Ambergris stories were its touchstones") | "a touchstone of the New Weird" |
| 2 | The global turn | "imagine the darkest societies of any era, the alternative society darkest of all" | True only if it means the alternative society is at its darkest of any era (−1.32, Table 17). Read as "the darkest of all the era's themes", it is wrong: in 2010–2025 state power (−1.77), social engineering (−1.75), resistance (−1.63), war and freedom and control (−1.40) judge their societies more harshly than the alternative society (−1.32). | imprecise | Table 17; Table 16, column 2010–2025* | "…the darkest societies of any era, and the invented societies at their darkest of all" |
| 3 | The global turn | "its record names the power of the state and of the media as its questions" (*The Hunger Games*) | The record has six questions at weight 2 or more, the weight at which the project counts a question: state power 3, media and consumerism 3, inequality and class 2, childhood and youth 2, survival 2, resistance and revolution 2. State and media are only the first two. | imprecise | data/works/the-hunger-games.json, questions | "as its first questions" |
| 4 | The global turn | "race and family are its questions" (*The Fifth Season*) | Same issue: race 3 and family 3, but also survival 2, freedom and control 2, identity 2, childhood and youth 2. | imprecise | data/works/the-fifth-season.json, questions | "race and family are its first questions" |
| 5 | The global turn | "In these years the gap between the traditions is at its widest: … the anglophone works, which judge theirs near neutral" | The claim holds for the era 2010–2025 (Table 38: novum −0.21 against −1.13, horizon +0.54 against −0.14, both the widest gaps of any era). It does not hold for "these years" as the part defines them (2000–2025): over 2000–2025 the anglophone works judge their nova at −0.39, which is not near neutral. | imprecise | Table 38, 2010–2025*; review/essay/evidence/7-global-turn.md, plain means (anglophone −0.76 / −0.39 / +0.34) | "Since 2010 the gap between the traditions is at its widest…" |
| 6 | The global turn | "Metro 2033 (2002) carries the Strugatskys' Zone into the tunnels of Moscow" | The relation is a partial influence of strength 1: Glukhovsky's metro "drew partly on Roadside Picnic", one of several joint influences with Mad Max and Fallout, and the Zone-like debt is the stalkers who go up to the irradiated surface, not the tunnels. Listed among works that "answer the genre's classics", it is an influence, not a response. | overstated | data/relations.json, roadside-picnic → metro-2033 (influence, documented, strength 1, description) | "Dmitry Glukhovsky's Metro 2033 (2002) draws in part on the Strugatskys' Roadside Picnic for the stalkers who climb to Moscow's poisoned surface" |
| 7 | The global turn | "Zoo City (2010), … Rosewater (2016) and … Lagos_2060 (2013) set the future in African cities" | *Zoo City* is not set in the future: its record describes a Johannesburg noir in Hillbrow and never gives a future date (external: it is an alternate present-day Johannesburg). *Rosewater* (near-future Nigeria) and *Lagos_2060* (Lagos in 2060) fit. | imprecise | data/works/zoo-city.json, relevance.justification, novum, texts.significance; data/works/rosewater.json, relevance.justification; data/works/lagos-2060.json, novum | "…set their stories in African cities, the last two in the future" |
| 8 | The global turn | Same sentence, in the paragraph that opens "Outside English the darkness is deeper" | The paragraph presents works "of the other traditions", but all three are written in English (language en), and *Rosewater*'s primary tradition is anglophone (traditions: anglophone, african). They illustrate the African tradition or setting, not work outside English. | imprecise | data/works/rosewater.json, language and traditions; data/works/zoo-city.json and lagos-2060.json, language | Introduce them as written in English: "In English, Lauren Beukes's Zoo City, Tade Thompson's Rosewater and the anthology Lagos_2060 set…" |
| 9 | The global turn | "half the francophone works came out before 1889, half the Chinese ones after 1995" | 1889 and 1995 are the median years, so half came out in or before 1889 and half in or after 1995. "Before" and "after" leave out the median year itself. | imprecise | Table 2, Median year | "half the francophone works came out by 1889, half the Chinese ones from 1995 on" |
| 10 | The long view | "Resistance and revolution stretches it furthest" | This is true among themes in 30 works or more. Climate change, in 5 works, stretches it further: its society is judged at −1.40 (2.9 times the corpus mean) and it ends at +0.40 (2.4 times). Findings §2 also leaves out the threshold. | imprecise | Table 14, rows "Resistance and revolution" and "Climate change" | "Of the larger themes, resistance and revolution stretches it furthest" |
| 11 | Who answered whom | "Swift was answered by Holberg's Niels Klim's Underground Travels (1741) and Voltaire's Micromegas (1752)" | Both relations are of type influence (documented), not response: Niels Klim "follows the model of Gulliver's Travels", and Micromegas "reuses Gulliver's play of giants", called "an imitation of a Gulliver voyage". The verbs of the sentence otherwise follow the relation types (continued = continuation, taken up = influence, saluted = homage; "answered" for Andromeda = response), so "answered" misstates the type here. | imprecise | data/relations.json, gullivers-travels → niels-klim and → micromegas (type influence) | "Swift was imitated by Holberg's … and Voltaire's …" |
| 12 | Who answered whom | "Some of the works that departed furthest were never followed at all: Kurd Lasswitz's The Universal Library (1904), …" | Wrong for The Universal Library: the map records that Borges's *The Library of Babel* drew on it (influence, documented, strength 3; Borges calls Lasswitz "its first exponent"), and *The Library of Babel* is in turn a documented influence on *There Is No Antimemetics Division*. The source supports only a weaker claim: the three works were not followed in the mix of themes by the works just after them (resonance 0.018, 0.018, −0.002). No relation leaves *When Worlds Collide* or *Darkness*. | wrong | data/relations.json, the-universal-library → the-library-of-babel; findings.md §3, "Departures nobody followed"; Table 19 | "Some of the works that departed furthest were not followed by the works just after them: …" (and, if The Universal Library stays, "though Borges took up Lasswitz's library") |
| 13 | The canon and the shortlists | "Most of the gap comes from inside the canon" | Table 32 does not bear out "most". The gap is +0.54 (finalists left out) against +0.37 (anglophone canon), 0.17. The canon's own finalists end at +0.43, so its never-shortlisted books pull the canon down by only 0.06, about a third of the gap. The other 0.11 lies between the two sets of finalists, though it is only about 1.4 standard errors. findings.md (Summary item 6 and §7, "Endings") makes the same claim and needs the same correction. | overstated | Table 32 (+0.54, +0.37, +0.43, +0.31); findings.md §7 | "Part of the gap comes from inside the canon: its own finalists end between the two, and its books that were never shortlisted end least hopefully of all" |
| 14 | The canon and the shortlists | "more of the nova of space: alien contact, interstellar civilizations, psychic powers, the colonization of space and long life" | Psychic powers and longevity are not nova of space. In the codebook, psychic powers is in "other speculative elements" (group other-novum) and longevity in "life and the body". | imprecise | data/codebook.json, psi-powers.group; Table 4, column Group | "more of the nova of space, and of psychic powers and long life: …" |

No spoilers were found in these parts. The endings that the records' notes tell (*Harmony*, *Metro 2033*, *Waste Tide*, *Death's End*, *The Fifth Season*, *Project Hail Mary*, *Binti*, *Children of Time*, *All Systems Red*) are not repeated.

## Checked and supported

- 158 works in 2000–2025, 5 of them core: review/essay/evidence/7-global-turn.md, 153 other works plus 5 core. Matches Table 1 (2010–2025 has 76, of them 1 core).
- "Only four of the 158 … judge their society kindly": records with society +1 or +2 and year ≥ 2000 are *Hominids* 2002, *Morning Star of Lingao* 2009, *A Psalm for the Wild-Built* 2021 and *A Prayer for the Crown-Shy* 2022 (grep of stance.society over data/works).
- "many more judge their novum favourably": 27 works (evidence file, from the records).
- *The Three-Body Problem* is the only one of the five core works not first written in English: language zh; *Perdido Street Station*, *The Road*, *The Hunger Games* and *The Fifth Season* are all en (data/works, field language).
- *The Three-Body Problem*: serialized 2006, Hugo for Best Novel 2015 in Ken Liu's translation (record confidence.note and awards). History and civilization is its first question (weight 3). "Contact divides humanity itself" (tension). It drew on *Japan Sinks* (relations.json, influence, documented).
- "all five judge their societies harshly, three of them as harshly as the scale allows": *The Road*, *The Hunger Games* and *The Fifth Season* at −2; *Perdido Street Station* and *The Three-Body Problem* at −1 (stance.society).
- Darkest societies of any era since 2010: Table 11, −0.86, the lowest of every era; it also holds under both variants (Table 12).
- "end more hopefully than any era since 1910": Table 11, +0.34 against +0.04 to +0.26 for 1910–2009. It also holds under the variants (Table 12).
- Shares since 2010, Table 5, 2010–2025*:
  - artificial intelligence 17.1%, robots 17.1%, memory 17.1%, corporate power 17.1% (one in six);
  - identity 19.7% and personhood 19.7% (one in five);
  - after the collapse 14.5% (one in seven);
  - technology and progress 5.3% (one in twenty);
  - the good society 6.6% (one in fifteen);
  - discovery and wonder 3.9% (one in twenty-five).
  - Each is the highest or lowest value of its row, which supports "as far as they go".
- Half the works since 2010 have a woman among their authors: Table 1, 50.0%.
- Total-state lineage: step 9 is *The Handmaid's Tale* and step 10 *The Hunger Games* (lineages.json, total-state). *The Fifth Season* is the last step of end-of-the-world (12 of 12).
- *Utopia* (Towfik) is one of the six robust resonant works: Table 18, rank 7, robust.
- *Morning Star of Lingao*: web novel (venue web), "more than five hundred disillusioned young Chinese" sent to 1628 Ming Hainan, society +1 (record novum and stance).
- *The Wandering Earth* judges its novum favourably: stance.novum +1.
- Tradition themes: Table 27 and findings §6. Russian and Soviet works: state power and the good society, no religion in any of 34 works. Chinese: nation, history. Japanese: consciousness, artificial intelligence. Central and Eastern European: simulated reality, human nature. Latin American: reality and illusion, art and culture.
- Since 1953, other traditions end at −0.19 and anglophone works at +0.37: Table 32.
- Climate change in only five works: Table 4. *The Ministry for the Future* "helped cement" the cli-fi label: eras.json, climate-fiction.
- "Every lineage reaches this era, and every one ends in it": Table 24, all twelve end between 2010 and 2025.
- Lineage steps in lineages.json:
  - creature-and-creator holds *Frankenstein in Baghdad*, *All Systems Red* and *A Psalm for the Wild-Built*;
  - altered-body holds *Never Let Me Go* and *Annihilation*;
  - deep-time holds *Spin*;
  - voyages-out holds *The Martian*, and first-contact *Project Hail Mary*;
  - *Ancillary Justice* is the last step of gender-and-society and step 11 of thinking-machines, which *Death of the Author* (2025) closes;
  - 2025 is the latest year of any lineage step.
- AlphaGo: +8.9 points over 43 works. ChatGPT: 3 of 9 works. Falls after the Moon landing (−4.1), Chernobyl (−4.2) and COVID-19 (−4.4): Table 25. "World champion" is external: events.json says "Go master" and "the South Korean champion". I believe it, since Lee Sedol held many international titles, but matching events.json would be safer.
- Twenty peaks in the cut windows (13 + 7) and 9 works since 2022 with provisional relevance: findings §1, Table 37.
- Technology and progress, more than half of the works in mid-century (57.1% in 1850–1869, 53.6% in 1870–1889); the steepest trend, −2.9: Tables 4 and 5.
- The alternative society is still the most common novum (267 works; 28.9% in 2010–2025, the highest novum of the era): Tables 4 and 5.
- Alien contact peaked in 1955–1974: Table 4.
- Society near neutral or kindly before 1910 (−0.10 to +0.29; +0.71 before 1810), then darker in each era: Table 11.
- Novum near neutral in 1910–1929 (−0.12), about −0.35 from 1930, −0.49 since 1990: Table 11.
- Alternative-society horizon between −0.36 and +0.35 since 1930: Table 15.
- Harshest societies come with power: state power −1.30, freedom and control −1.19, social engineering −1.19, media −1.18, corporate −1.11, resistance −1.08, class −1.01. Ecological crisis (−1.46) and climate change (−1.40) are harsher: Table 14.
- Harshest nova come with the catastrophes: ecological crisis −1.35, after the collapse −1.29, alien invasion −1.26, nuclear −1.23, pandemic −1.16. No other code in Table 14 is harsher, apart from climate change (−1.20), itself a catastrophe.
- Environmental engineering ends highest of all (+0.95); alienation is the only robustly negative horizon (−0.34): Table 14.
- Resistance and revolution judges its society "more than twice as harshly" (−1.08 against −0.48) and ends "more than twice as hopefully" (+0.39 against +0.17): Table 14.
- The 72 core works end at −0.07, against +0.19 for the rest; their societies are judged about as harshly (−0.57 against −0.41 and −0.51): Table 13.
- Gaps between themes: alien contact meets inequality 1 time where 10.1 are expected, corporate power 0 where 10.0 are; discovery meets state power 1 time where 14.6 are expected (Table 9). Ecological crisis is neutral about its society in 1 work where 10.7 are expected; survival never judges its society favourably (0 where 9.8 are expected); longevity ends darkly in 1 work where 6.1 are expected (Table 10).
- 280 relations: 249 documented, 17 contested and 14 inferred. By type: influence 174, response 50, homage 29, continuation 16, subversion 6, rewriting 5 (Table 21). "Nearly all documented": 89%, or 95% with the contested ones, which also rest on sources.
- Later works related: *Gulliver's Travels* 10 (counted relation by relation in relations.json) and *The Time Machine* 10; *Brave New World* 8; *Frankenstein* 7; four works at 6 each. All 25 were published before 1975, the latest *The Dispossessed* (1974), and 6 are by Wells (Table 22).
- Relation types:
  - Gulliver → *Voyage to Faremido*: continuation (Hungarian, 1916);
  - Gulliver → *Voyage to Kazohinia*: influence (1941);
  - Gulliver → *Oryx and Crake*: homage;
  - *The Time Machine* → *Andromeda*: response (1957);
  - *The Time Machine* → *The Time Ships*: continuation (1995);
  - *Frankenstein* → *Frankenstein in Baghdad*: rewriting. The relation notes that Saadawi says he drew on the idea of Frankenstein, films included, more than on Shelley's text, but "rewrites Shelley" still follows the documented type.
- Ten of the fifteen works with the most earlier relations were published after 1950: Table 23.
- Six of 20 resonant works are robust, all named correctly with author and year; none is among the 25 with the most later works: Table 18; findings §4.
- 82 codes: 38 novum and 44 question codes in Table 4.
- Twelve lineages of 11 to 13 steps, across 3 to 7 traditions, from 160 to 2025: Table 24.
- First contact crosses six traditions: francophone (Cyrano, Voltaire), German-language (*Two Planets*), anglophone, Central and Eastern European (*Solaris*, 1961), Russian and Soviet (*Roadside Picnic*, 1972), Chinese (*The Dark Forest*). It runs from 1657 to *Project Hail Mary* (2021): lineages.json and Table 24.
- Canon and finalists, Table 32:
  - 181 of 370 anglophone corpus novels were finalists ("about half"); 280 coded finalists;
  - horizon: finalists left out +0.54, anglophone canon +0.37, canon finalists +0.43, never shortlisted +0.31;
  - society −0.56 against −0.67, novum −0.23 against −0.29;
  - nova per work 2.38 against 2.40; questions per work 3.31 against 4.02.
- Code differences, Tables 34 and 35:
  - the finalists carry more alien contact, interstellar civilization, psychic powers, space colonization and longevity;
  - the canon carries more social engineering, religion, history and the good society;
  - discovery and wonder is at 11.8% among the finalists against 8.6% in the canon.
- 935 works, 65.3% anglophone (Table 1). 407 works outside the corpus are named, the five examples included (findings, Limitations; methodology, Missing works).
- Thin early data: before 1810 there are 21 works, outside the windows, and every era before 1890 has 28 works or fewer (Table 1).
- Unknown endings: 34 corpus works. Since 1953 that is 15 of 140 novels from other traditions (one in 9.3) against 6 of 370 anglophone ones (one in 62): Tables 32 and 37.
- Records were written by a language model from published accounts and a research file (findings, Limitations; methodology, Research). The 85 double-coded works give kappa 0.84 and alpha 0.95 to 0.97; the check measures the stability of the procedure, and no core work was in the sample (findings, Limitations; methodology, Agreement).
- Traditions: 8 before 1810; 16, 18 and 18 in 1950–1969, 1970–1989 and 1990–2009 (Table 1).
