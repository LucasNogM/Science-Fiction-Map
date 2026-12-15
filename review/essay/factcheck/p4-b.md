# Fact check, part 4 (checker b)

**Parts checked:** The global turn; The long view; Who answered whom; The canon and the shortlists; What this map cannot see; Conclusion. **Claims checked:** about 190. **Problems:** 16 (no spoilers found).

## Problems

| # | Part | Quote (short) | Problem | Kind | Source (file and field, or table) | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | The global turn | "the darkest societies of any era, the alternative society darkest of all" | Right only if it means the alternative society is at its darkest of any era (−1.32, Table 17). Read as "darkest of all the societies of 2010–2025", it is wrong: in that era state power (−1.77), social engineering (−1.75), resistance (−1.63), war (−1.40) and freedom and control (−1.40) are darker than the alternative society (−1.32). | imprecise | Table 17; Table 16, column 2010–2025* | "...the darkest societies of any era, the alternative society at its darkest of all..." |
| 2 | The global turn | "its record names the power of the state and of the media as its questions" | The record names six questions at weight 2 or more: state power (3), media and consumerism (3), inequality and class (2), childhood and youth (2), survival (2), resistance and revolution (2). State and media are its first two, not its only ones. | imprecise | data/works/the-hunger-games.json, questions | "its record names the power of the state and of the media as its first questions" |
| 3 | The global turn | "race and family are its questions" | Same: race and racism (3) and family and reproduction (3) are the first two of six questions (also survival, freedom and control, identity, childhood and youth, at 2). | imprecise | data/works/the-fifth-season.json, questions | "race and family are its first questions" |
| 4 | The global turn | "Perdido Street Station (2000), the touchstone of the New Weird" | The movement record names two touchstones: Perdido Street Station and Jeff VanderMeer's Ambergris stories. | overstated | data/eras.json, new-weird, description | "a touchstone of the New Weird" |
| 5 | The global turn | "Children of Time (2015) and ... Binti (2015) make the meeting with the other a matter of patience" | Neither record speaks of patience. Children of Time: an uplifted spider civilization and otherness and empathy as its questions. Binti: she speaks with the Meduse through her edan, heals them and negotiates a truce (otherness, language and communication). | unsupported | data/works/children-of-time.json and binti.json, novum descriptions and questions | "make the meeting with the other a matter of understanding" (a wording that does not hint at how either story resolves) |
| 6 | The global turn | "In these years the gap between the traditions is at its widest ... the anglophone works, which judge theirs near neutral" | The figures hold only for 2010–2025 (novum −1.13 against −0.21; horizon −0.14 against +0.54). In 1990–2009, the era that holds 2000–2009, the anglophone novum is −0.35, not near neutral, and the gaps are 0.42 on the novum and 0.57 on the horizon, no wider than in 1970–1989 (0.43, 0.51) or 1930–1949 (horizon 0.57). Over 2000–2025 as a whole the anglophone novum is −0.39 (evidence, plain means). Also, the widest gap on the novum is 1890–1909 (−0.36 against +0.74, 1.10, with the other traditions the kinder), not 2010–2025 (0.92). So "at its widest" holds only for the gap in which the other traditions are the darker. | imprecise | Table 38; review/essay/evidence/7-global-turn.md, plain means | "Since 2010 the other traditions' lead in darkness is at its widest: ..." |
| 7 | The global turn | "Metro 2033 (2002) carries the Strugatskys' Zone into the tunnels of Moscow" | The relation is an influence of strength 1: Glukhovsky "drew partly on" Roadside Picnic, "one of several joint influences alongside Mad Max and Fallout", and what it names is the stalkers who go up to the irradiated surface, not the tunnels. The record does mention "deadly tunnel anomalies", so the image is only half-supported. | overstated | data/relations.json, roadside-picnic → metro-2033 (influence, documented, strength 1, description); data/works/metro-2033.json, question survival | "...draws in part on the Strugatskys' Zone for its stalkers, who go up from the Moscow metro to the irradiated surface" |
| 8 | The global turn | "Zoo City (2010), ... Rosewater (2016) and ... Lagos_2060 (2013) set the future in African cities" | Rosewater (2066) and Lagos_2060 are set in the future, but no field of the Zoo City record gives it a future setting: it is a "Johannesburg noir" in which the guilty are bound to animals (external: an alternate present-day Johannesburg). | imprecise | data/works/zoo-city.json, premise, relevance justification, novum | "Zoo City sets a noir in Johannesburg, and Rosewater and Lagos_2060 set the future in Nigeria" |
| 9 | The global turn | Rosewater, Zoo City and Lagos_2060 in the paragraph that opens "Outside English the darkness is deeper" | Rosewater's primary tradition is anglophone (traditions [anglophone, african]; language en; country US), so it counts among the anglophone works in Table 38, not among the "other traditions". Zoo City and Lagos_2060 are of the African tradition but written in English, so they are not "outside English". | wrong (Rosewater); imprecise (the other two) | data/works/rosewater.json, traditions, language, country; zoo-city.json and lagos-2060.json, language; Table 38 | Drop Rosewater from the list, or name it apart ("and, from the anglophone side, Tade Thompson's Rosewater"); call the other two "African works in English" |
| 10 | The global turn | "sends five hundred young Chinese back to the Ming dynasty" | The record says "More than five hundred". | imprecise | data/works/morning-star-of-lingao.json, novum time-travel, description | "sends more than five hundred young Chinese back..." |
| 11 | The long view | "Resistance and revolution stretches it furthest" | True among themes in 30 works or more. Climate change (5 works) stretches it further: society −1.40, horizon +0.40 (a spread of 1.80, against 1.47 for resistance), and it too is more than twice as harsh and more than twice as hopeful as the map. findings.md says "stretches it most" without the qualifier either. | imprecise | Table 14 | "Among the larger themes, resistance and revolution stretches it furthest" |
| 12 | Who answered whom | "Swift was answered by Holberg's Niels Klim's Underground Travels (1741) and Voltaire's Micromegas (1752)" | Both relations are of type influence, not response. Holberg "follows the model" of Swift. Voltaire's tale was called "an imitation of a Gulliver voyage" that inverts its device. The other verbs of the sentence match their types: continued = continuation, taken up = influence, saluted = homage. | imprecise | data/relations.json, gullivers-travels → niels-klim and → micromegas (type influence, descriptions) | "Swift was followed by Holberg's ... and imitated, inverted, by Voltaire's ..." |
| 13 | Who answered whom | "Some of the works that departed furthest were never followed at all: Kurd Lasswitz's The Universal Library (1904)" | The map's own relations contradict this: The Universal Library has a documented influence of strength 3 on Borges's "The Library of Babel" (1941), with Borges stating the debt. Its low resonance (0.018) means only that the 20 works after it did not move toward its mix of themes. (When Worlds Collide and Darkness have no later relations.) | wrong | data/relations.json, the-universal-library → the-library-of-babel (influence, documented, strength 3); Table 19 | "Some of the works that departed furthest were not followed by the works just after them: ..." (drop "never ... at all"), or replace Lasswitz with another of the most novel works |
| 14 | The canon and the shortlists | "Most of the gap comes from inside the canon: its own finalists end between the two" | Table 32's figures do not support "most". The gap is +0.54 − +0.37 = 0.17. The canon's books never shortlisted pull its mean down from +0.43 (its finalists) to +0.37, that is 0.06, about a third. The other 0.11, about two thirds, lies between the canon's finalists and the finalists it left out (about 1.4 standard errors). The essay repeats findings.md (§7, "Endings", and Summary 6), so the slip is upstream. | wrong | Table 32; docs/findings.md §7 and Summary item 6 | "Part of the gap comes from inside the canon: its own finalists end between the two, nearer the canon, and its books that were never shortlisted end least hopefully of all." |
| 15 | The canon and the shortlists | "more of the nova of space: alien contact, interstellar civilizations, psychic powers, the colonization of space and long life" | Psychic powers (group "other speculative elements") and longevity and immortality (group "life and the body") are not nova of space. Only alien contact, interstellar civilization and space colonization belong to the "space and contact" group. | imprecise | Table 35; Table 4, column Group; data/codebook.json | "more of the nova of space (alien contact, interstellar civilizations, the colonization of space), and of psychic powers and long life" |
| 16 | Conclusion | "first contact from Cyrano to Liu Cixin" | The first-contact lineage runs from Cyrano (1657) to Andy Weir's Project Hail Mary (2021). Liu's The Dark Forest is step 11 of 12, so "from ... to" misstates where the lineage ends. The figure caption in "Who answered whom" gets this right (to 2021). | imprecise | data/lineages.json, first-contact, steps; Table 24 | "first contact from Cyrano through Liu Cixin to Andy Weir" |

## Checked and supported

The claims below rest on the most delicate sources (rankings, "only", "first", counts, quotations) and were verified as right.

- "Of the five core works of these years it is the only one first written in a language other than English": the core works are Perdido (en), The Road (en), The Three-Body Problem (zh), The Hunger Games (en) and The Fifth Season (en). Sources: evidence 7-global-turn.md; the records' language fields; Table 1 (6 core in 1990–2009, 1 in 2010–2025).
- "all five judge their societies harshly, three of them as harshly as the scale allows": society values −1, −2, −1, −2 and −2 in the five records' stance.society.
- "Only four of the 158 works of these years judge their society kindly": 158 records have a year from 2000 to 2025. Exactly four of them have society ≥ +1: Hominids, Morning Star of Lingao, A Psalm for the Wild-Built and A Prayer for the Crown-Shy. Found by grep of stance.society across data/works.
- "many more judge their novum favourably": 27 works have novum ≥ +1 (evidence 7-global-turn.md, exceptions list).
- "the darkest societies of any era ... end more hopefully than any era since 1910": society −0.86 is the lowest era mean. Horizon +0.34 is the highest since 1910 (+0.44 in 1890–1909 is earlier). Table 11.
- "The two halves ... stand furthest apart here": the society–horizon spread is 1.20 in 2010–2025, the widest of any era. Table 11.
- The 2010–2025 shares were checked against Table 5:
  - AI, robots, memory and corporate power 17.1% ("one in six");
  - identity and personhood 19.7% ("one in five");
  - after the collapse 14.5% ("one in seven");
  - technology and progress 5.3% ("one in twenty");
  - good society 6.6% ("one in fifteen");
  - discovery and wonder 3.9% ("one in twenty-five").
  Each is its era maximum or minimum ("as far as they go").
- "half the works since 2010 have a woman among their authors": 50.0%. Table 1.
- The Three-Body Problem: serialized 2006, Hugo best novel 2015 in translation, history and civilization its weight-3 first question, influence from Japan Sinks documented. Sources: record year, awards, questions; relations.json. The contact premise comes from the record's novum and tension, not from stance.note or significance, so it is not flagged as a spoiler.
- "a step of the total-state lineage after Atwood's": The Handmaid's Tale is step 9 and The Hunger Games step 10 of 11. lineages.json.
- "the latest step of the lineage of the end of the world": The Fifth Season is step 12 of 12. lineages.json.
- "Every lineage reaches this era, and every one ends in it": all twelve end between 2010 (Death's End) and 2025 (Death of the Author). Table 24.
- Lineage memberships, checked in lineages.json steps:
  - the creature: Frankenstein in Baghdad, All Systems Red and A Psalm for the Wild-Built;
  - the altered body: Never Let Me Go and Annihilation;
  - deep time: Spin;
  - journeys into space: The Martian;
  - first contact: Project Hail Mary.
- Ancillary Justice "stands in two lineages": it is the last step of gender and society and step 11 of machines that think, which Death of the Author (2025) closes. lineages.json.
- "one of the six works whose resonance holds" (Towfik's Utopia): robust. Table 18.
- Tradition themes match Table 27:
  - Russian and Soviet: state power and good society 35.3%, religion 0 of 34;
  - Chinese: nation and history;
  - Japanese: consciousness and AI;
  - Central and Eastern European: simulated reality and human nature;
  - Latin American: reality and illusion, and art and culture.
- "half the francophone works came out before 1889, half the Chinese ones after 1995": the median years are 1889 and 1995 (Table 2). Strictly "by 1889".
- "Since 1953, the novels from traditions other than the anglophone end ... on the dark side": −0.19 against +0.37. Table 32.
- "climate change is still a theme of only five works": Table 4. "Ministry for the Future ... helped to fix it": eras.json climate-fiction ("helped cement it").
- AlphaGo: +8.9 points, after window 8 of 43 works (Table 25). Calling Lee Sedol "a world champion" is external: events.json says "South Korean champion" and "Go master". It is believed acceptable, since he held many international titles.
- "twenty fall in windows cut short by the present": 13 + 7 peaks. Findings §1; Table 37.
- "Technology and progress ... the steepest fall of any theme": −2.9 pp a decade, the steepest trend. Table 4.
- "society ... more harshly in every era since [1910]": a monotone fall from −0.24 to −0.86. Table 11.
- "The novum ... most harshly since 1990": −0.49 in both eras since 1990, the lowest. Table 11.
- "its endings have stayed in the same narrow band since 1930": −0.36 to +0.35. Table 15; findings §2.
- "societies judged most harshly come with ...": state −1.30, freedom −1.19, social engineering −1.19, media −1.18, corporate −1.11, resistance −1.08, class −1.01. Ecological crisis −1.46 and climate change −1.40 are "harsher still". Table 14.
- "The novum is judged most harshly in the catastrophes": ecological crisis −1.35, after the collapse −1.29, invasion −1.26, nuclear −1.23, pandemic −1.16 (themes in 20 works or more). Table 14.
- "The deliberate reshaping of environments and weather ends highest of all": environmental engineering +0.95. Table 14; codebook definition "reshape the environment and weather on purpose".
- "alienation is the only theme whose stories reliably end dark": the only robustly negative horizon. Table 14.
- "more than twice as harshly ... more than twice as hopefully": −1.08 against −0.48, and +0.39 against +0.17. Table 14.
- "The 72 core works ... end darker than the rest, near neutral": −0.07 against +0.19 and +0.19. Table 13.
- Gaps: alien contact with inequality, 1 against 10.1; with corporate power, 0 against 10.0; discovery and wonder with state power, 1 against 14.6. Table 9.
- Stance gaps: ecological crisis society neutral, 1 against 10.7; survival society positive, 0 against 9.8; longevity horizon negative, 1 against 6.1. Table 10.
- "280 relations ... most of them influence, then ...": 174 influence, 50 response, 29 homage, 16 continuation, 6 subversion, 5 rewriting. 249 documented, 17 contested, 14 inferred. Table 21.
- Out-relation counts: Gulliver and The Time Machine 10; Brave New World 8; Frankenstein 7; four works at 6. All 25 are before 1975, 6 of them by Wells (Time Machine, War of the Worlds, When the Sleeper Wakes, Moreau, First Men in the Moon, A Modern Utopia). Table 22.
- Relation types:
  - Gulliver → Faremido: continuation;
  - Gulliver → Kazohinia: influence;
  - Gulliver → Oryx and Crake: homage;
  - Time Machine → Andromeda: response, Yefremov arguing against Wells;
  - Time Machine → The Time Ships: continuation;
  - Frankenstein → Frankenstein in Baghdad: rewriting.
  All in relations.json.
- "ten of fifteen are from after 1950": the ten are Syzygies, Neuromancer, The Time Ships, Central Station, Antimemetics, Solar Lottery, Ender's Game, A Door into Ocean, Red Mars and Perdido. Table 23.
- "only six hold": the six robust works, with years and authors. Table 18. "82 themes": 38 nova + 44 questions, Table 4. "None of the six is among the works with the most answers": Table 22.
- "First contact crosses six": 6 traditions, from 1657 to 2021. Steps: Cyrano, Micromegas, Two Planets, Solaris (1961), Roadside Picnic (1972), The Dark Forest. Sources: Table 24; lineages.json.
- Canon:
  - 181 of 370 anglophone canon novels are finalists ("about half");
  - 280 finalists were left out;
  - horizons: +0.54 (left-out finalists), +0.43 (canon finalists), +0.31 (never shortlisted, "least hopefully of all");
  - society −0.56 against −0.67;
  - novum −0.23 against −0.29;
  - nova per work 2.38 against 2.40.
  Table 32.
- Canon themes, Tables 34 and 35:
  - social engineering 12.7% against 6.8%;
  - religion, history and the good society higher in the canon;
  - discovery and wonder 11.8% against 8.6%.
- "407 works outside the map" and the five named works: findings, Limitations; methodology.md, Missing works.
- "about one in nine ... fewer than one in fifty": 15 of 140 and 6 of 370. Table 32.
- "from published accounts of the works and a file of research": methodology.md, Research.
- "Two independent codings of 85 works ... no core work was among them": findings, Limitations; methodology.md, Agreement.
- "Before 1810 ... eight traditions; in each era from 1950 to 2009, from sixteen to eighteen": 8; 16, 18, 18. Table 1.
- Spoiler scan: none found in the six parts. Several records tell how their works end and the essay repeats none of it:
  - The Road, The Hunger Games, The Fifth Season and Perdido (stance notes);
  - All Systems Red (Murderbot slips away);
  - A Psalm for the Wild-Built;
  - Harmony (consciousness erased);
  - Metro 2033 (the Dark Ones);
  - Death's End;
  - Children of Time (the second virus);
  - Binti (the peace at the university);
  - Project Hail Mary (Grace's choice).
