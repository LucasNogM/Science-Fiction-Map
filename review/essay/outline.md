# The essay: outline

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Decisions](#decisions)
- [Shape](#shape)
- [Coverage](#coverage)
- [Sections](#sections)
- [New figures](#new-figures)
- [Sources and checks](#sources-and-checks)
<!-- /toc -->

## Introduction

Stage 10.1 of the roadmap: the outline of the essay page, for your approval before the writing
(Block 24). With it goes a sample of the writing, the introduction
([introduction-sample.md](introduction-sample.md)), so that the voice is judged with the plan.

Second version, after your review of 2026-11-07:

- the decisions taken, the title among them;
- every era part now holds:
  - all its core works;
  - the other traditions of its time;
  - the steps of each lineage that fall in it;
- the two movements that were missing are placed:
  - close-aim Soviet sf;
  - steampunk;
- the axis of the novum has its own thread;
- a conclusion closes the essay, as part 12;
- a coverage table shows where each kind of thing the map holds is told;
- the introduction tells the stance in words, with no means.

Its ground:

- **Basis:**
  - `docs/findings.md`, whose numbers come from `review/metrics/findings-tables.md` ("Table N"
    below);
  - from `data/`:
    - the eras and the movements;
    - the lineages;
    - the relations;
    - the events.
- **Target:** about 12,000 words in thirteen parts, the top of the roadmap's 8 to 12 thousand:
  some 50 minutes of reading.
- **Language:** written in English; translated into Portuguese and Spanish in stage 10.5.
- **Every claim** names its table or its record, so that the fact check of stage 10.4 can follow it.

## Decisions

Taken on 2026-11-07:

1. **The spine:** the seven eras, in order, with the lineages as threads that cross them.
2. **The title:** *Centuries of Tomorrow* (below).
3. **The charts:** small live charts in the text, each opening its screen of the map in the state
   the text describes; the two charts the page lacked are now views of its screens (below).
4. **The voice:**
   - plain and exact;
   - in the third person: "the corpus", "the map", "these works";
   - the past tense for history, the present for what the data show;
   - few numbers in the prose, the charts carrying the rest;
   - in the introduction, no mean stances at all: the turn is told in words, and the figure beside
     the text shows the values.
5. **Where it sits:**
   - **the menu:** "Essay", the first item of the top bar;
   - **the home page:** a thin, wide box just under the subtitle, one line high: an icon, then
     "Essay:" and the title;
   - **room for it:** the logo, the title and the subtitle move up a little.

**The title,** chosen on 2026-11-07: *Centuries of Tomorrow*.

- **Spanish:** *Siglos imaginando el mañana*.
- **Portuguese:** *Séculos imaginando o amanhã*.
- **Why:** it names the span without a count; *Eighteen Centuries of Tomorrow*, liked first,
  implied a continuity the corpus lacks, since between Lucian (160) and More (1516) there is no
  other work.
- **Not literal in Spanish and Portuguese:** "Séculos de amanhã" reads as the day after today, and
  "de mañana" is "in the morning".
- **Set aside:** titles of corpus works (*The Long Tomorrow*, *The Past Through Tomorrow*) and of a
  known book on past visions of the future (*Yesterday's Tomorrows*).

## Shape

| Part | Title (working) | Period | Core works | Words |
|---|---|---|---|---|
| 0 | Introduction | — | — | 800 |
| 1 | Before the name | 160–1817 | 8 | 900 |
| 2 | Foundations | 1818–1925 | 17 | 1,500 |
| 3 | Pulps and total states | 1926–1945 | 8 | 1,000 |
| 4 | The bomb and the saucers | 1946–1963 | 16 | 1,400 |
| 5 | Inner space | 1964–1979 | 12 | 1,200 |
| 6 | Networks and bodies | 1980–1999 | 6 | 1,000 |
| 7 | The global turn | 2000–2025 | 5 | 1,100 |
| 8 | The long view | all | — | 900 |
| 9 | Who answered whom | all | — | 500 |
| 10 | The canon and the shortlists | 1953–2025 | — | 500 |
| 11 | What this map cannot see | — | — | 500 |
| 12 | Conclusion | — | — | 700 |
| | | | **72** | **12,000** |

- **Parts 1 to 7** follow the eras of `data/eras.json`. Each has the same parts:
  - its argument, in one sentence;
  - its core works;
  - its other traditions;
  - its movements;
  - the steps of the lineages that fall in it;
  - its findings;
  - its charts.
- **Parts 8 to 10** draw the findings that span the whole corpus.
- **Part 11** is the limitations, **part 12** the conclusion.

**The eras in numbers.** Works, core works and traditions are counted in the essay's eras; the
stance comes from the tables' 20-year eras, which do not match them, so the years are given
(Tables 11 and 17).

| Part | Works | Core | Traditions | Years of the stance | Society | Novum | Horizon | Alternative society |
|---|---|---|---|---|---|---|---|---|
| 1 | 22 | 8 | 8 | before 1810 | +0.71 | +0.71 | +0.55 | — |
| 2 | 143 | 17 | 15 | 1830–1909 | −0.10 to +0.29 | −0.20 to +0.86 | 0.00 to +0.64 | +0.41 in 1890–1909 |
| 2 | | | | 1910–1929 | −0.24 | −0.12 | +0.26 | −0.12 |
| 3 | 89 | 8 | 15 | 1930–1949 | −0.33 | −0.37 | +0.04 | −0.50 |
| 4 | 124 | 16 | 15 | 1950–1969 | −0.51 | −0.35 | +0.15 | −0.75 |
| 5 | 192 | 12 | 16 | 1970–1989 | −0.60 | −0.33 | +0.10 | −0.54 |
| 6 | 207 | 6 | 17 | 1990–2009 | −0.75 | −0.49 | +0.14 | −1.20 |
| 7 | 158 | 5 | 16 | 2010–2025 | −0.86 | −0.49 | +0.34 | −1.32 |

## Coverage

Where each kind of thing the map holds is told. "1–7" means in every era part.

| Thing | How much | Where |
|---|---|---|
| Eras | 7 of 7 | parts 1 to 7 |
| Core works | 72 of 72, each named, most with a sentence | parts 1 to 7 |
| Lineages | 12 of 12, each in every era where it has a step | the next table |
| Movements | 20 of 20 | parts 2 to 7, in their era |
| Traditions | 20 of 20, each with works named in the eras where it has them | 1–7; part 7 compares them |
| Stance: society | its path, era by era | 1–7; part 8 |
| Stance: novum | its own thread, from its most favourable in 1850–1869 to its harshest since 1990 | 2, 3, 6; part 8 |
| Stance: horizon | its steadiness | 1–7; parts 8 and 10 |
| Nova | the 7 groups; some 25 of the 44 codes by name; the rest in the tropes screen | 1–8 |
| Questions | the 6 groups; some 25 of the 38 codes by name | 1–8 |
| Events | the anticipations and the reactions the findings name, some 15 of the 92 | 2, 4, 6, 7 |
| Gaps | the pairs that seldom meet, and the stances a theme seldom takes | part 8 |
| Relations | the most answered works and the answering ones | part 9 |
| Canon against acclaim | the finalists outside the corpus | part 10 |

**The lineages by era:** the number of steps of each in each era part.

| Lineage | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Journeys into space | 4 | 2 | 2 | 1 | 2 | – | 2 |
| Utopias and their shadows | 3 | 3 | 1 | 1 | 2 | 1 | 2 |
| First contact | 2 | 1 | 2 | 2 | 1 | 2 | 2 |
| Empire and colonization | 1 | 3 | 1 | 1 | 2 | 3 | 1 |
| The creature and its creator | – | 4 | – | 1 | 2 | 2 | 3 |
| The altered body | – | 3 | 2 | 1 | 2 | 1 | 3 |
| Deep time | 1 | 3 | 2 | 2 | 3 | – | 2 |
| The end of the world and after | – | 3 | 1 | 3 | 1 | 2 | 2 |
| Gender and society | 1 | 3 | 1 | – | 3 | 2 | 2 |
| Networks and simulations | – | 1 | 1 | 1 | 2 | 4 | 3 |
| Machines that think | – | 1 | 1 | 2 | 3 | 3 | 2 |
| The total state | – | 2 | 2 | 2 | 1 | 2 | 2 |

**Told only in passing:**

- the nova and questions in few works, the 19 codes under 15 works;
- most of the 92 events;
- the traditions with fewer than five works in an era, named with one work each.

## Sections

### 0. Introduction

The sample: [introduction-sample.md](introduction-sample.md).

- **What the map is:** 935 works from 160 to 2025, chosen from 1,667, each read the same way.
- **The main finding,** in words: the societies grew darker, the endings did not follow (Tables 11
  and 12).
- **How to read the essay:** by eras, with the lineages as threads; the charts open the map.
- **What the numbers can do:** patterns in a constructed canon, not causes.
- **Figure:** the three stance axes by era, the Stance screen's "All works" (`#/en/stance`).

### 1. Before the name (160–1817)

- **Argument:** before the genre had a name, its forms were satire and the ideal commonwealth,
  the voyage that mocks and the island that instructs, and they judged their societies more
  kindly than any later era.
- **Core works:**
  - Lucian, *A True Story* (160);
  - More, *Utopia* (1516);
  - Bacon, *New Atlantis* (1626);
  - Kepler, *The Dream* (1634);
  - Godwin, *The Man in the Moone* (1638);
  - Cyrano de Bergerac, *The Other World* (1657);
  - Swift, *Gulliver's Travels* (1726);
  - Mercier, *The Year 2440* (1771).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | francophone | 6 | Voltaire's *Micromegas* (1752), beside Cyrano and Mercier |
  | Italian | 1 | Campanella's *The City of the Sun* (1623) |
  | German | 1 | *The Speedy Journey* (1744) |
  | Polish | 1 | Krasicki's *The Adventures of Mr. Nicholas Wisdom* (1776) |
  | Nordic | 1 | *Anno 7603* (1781) |
  | Russian | 1 | Levshin's *The Newest Voyage* (1784) |

- **Lineages:**
  - journeys into space:
    - Lucian;
    - Kepler;
    - Godwin;
    - Cyrano;
  - utopias and their shadows:
    - More;
    - Swift;
    - Mercier;
  - first contact:
    - Cyrano;
    - Voltaire;
  - empire and colonization: Holberg's *Niels Klim* (1741);
  - deep time: Grainville's *The Last Man* (1805);
  - gender and society: Cavendish's *The Blazing World* (1666).
- **Findings:**
  - every axis favourable before 1810, and the society judged more kindly than in any later era
    (Table 11);
  - why a broad idea seems to anticipate everything, so that the median lead of 195 years says
    little (Table 25):
    - Lucian's *A True Story* for space travel;
    - More's *Utopia* for any new society;
  - six of the 25 works with most later works related to them are from this era (Table 22).
- **Chart:** the lineage "Journeys into space" (`#/en/lineages/voyages-out`).
- **Caveat:** thin data, outside the windows of the metrics.

### 2. Foundations (1818–1925)

- **Argument:** in the century after *Frankenstein*, the genre's lasting forms took shape around
  invention and progress, the ideal society peaked and began to sour, and every one of the twelve
  lineages has a step here.
- **Core works:**
  - Shelley, *Frankenstein* (1818);
  - Verne:
    - *Journey to the Center of the Earth* (1864);
    - *From the Earth to the Moon* (1865);
    - *Twenty Thousand Leagues Under the Seas* (1869);
  - Chesney, *The Battle of Dorking* (1871);
  - Abbott, *Flatland* (1884);
  - Stevenson, *Strange Case of Dr Jekyll and Mr Hyde* (1886);
  - Haggard, *She* (1886);
  - Bellamy, *Looking Backward* (1888);
  - Twain, *A Connecticut Yankee in King Arthur's Court* (1889);
  - Wells:
    - *The Time Machine* (1895);
    - *The Island of Doctor Moreau* (1896);
    - *The War of the Worlds* (1897);
  - Burroughs, *A Princess of Mars* (1912);
  - Doyle, *The Lost World* (1912);
  - Čapek, *R.U.R.* (1920);
  - Zamyatin, *We* (1924).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | francophone | 22 | Verne; Robida; Villiers's *The Future Eve* (1880) |
  | Central and Eastern European | 13 | Čapek; the Romanian *O tragedie cerească* (1914) |
  | Russian | 9 | Chernyshevsky's *What Is to Be Done?* (1863); Bogdanov's *Red Star* (1908) |
  | South Asian | 7 | *A Journal of Forty-Eight Hours of the Year 1945* (1835); *Sultana's Dream* (1905) |
  | German | 6 | Lasswitz's *Two Planets* (1897); Herzl's *Old-New Land* (1902) |
  | Iberian | 5 | *The Time Ship* (1887); *Lisboa no Ano 2000* (1906) |
  | Latin American | 4 | *Lima de aquí a cien años* (1843); Lugones's *Strange Forces* (1906) |
  | Brazilian | 4 | *O Doutor Benignus* (1875); *A Rainha do Ignoto* (1899) |
  | Middle Eastern | 3 | *The American Doctors* (1888); *The New Turan* (1912) |
  | Chinese | 3 | Liang Qichao's *The Future of New China* (1902) |
  | Italian | 2 | Salgari's *Le meraviglie del Duemila* (1907) |
  | Japanese | 2 | *The Undersea Warship* (1900) |
  | Nordic | 1 | *Oxygen och Aromasia* (1878) |
  | Korean | 1 | *Ideal Village* (1921) |

- **Movements:**
  - future-war fiction after *The Battle of Dorking*, 1871–1914;
  - the utopian boom after *Looking Backward*, 1888–1900;
  - scientific romance, from the 1890s;
  - le merveilleux scientifique, 1900–1930.
- **Lineages** (every one has a step here):
  - the creature and its creator:
    - *Frankenstein*;
    - *The Future Eve*;
    - *The Island of Doctor Moreau*;
    - *R.U.R.*;
  - the altered body:
    - *Rappaccini's Daughter* (1844);
    - *Jekyll and Hyde*;
    - *Moreau*;
  - the end of the world and after:
    - Shelley's *The Last Man* (1826);
    - *After London* (1885);
    - *The World Set Free* (1913);
  - deep time:
    - *Journey to the Center of the Earth*;
    - *The Time Machine*;
    - *The Death of the Earth* (1910);
  - utopias and their shadows:
    - *Looking Backward*;
    - *News from Nowhere* (1890);
    - *A Modern Utopia* (1904);
  - empire and colonization:
    - *Napoleon and the Conquest of the World* (1836);
    - *The War of the Worlds*;
    - *Two Planets*;
  - gender and society:
    - *What Is to Be Done?*;
    - *Sultana's Dream*;
    - *Herland* (1915);
  - journeys into space:
    - *From the Earth to the Moon*;
    - *Beyond the Planet Earth* (1918);
  - the total state:
    - *The Iron Heel* (1908);
    - *We*;
  - first contact: *Two Planets*;
  - networks and simulations: *The Machine Stops* (1909);
  - machines that think: *Erewhon* (1872).
- **Findings:**
  - technology and progress in 50–57% of the works of each era from 1830 to 1889 (Table 5);
  - discovery and wonder in half the works of 1850–1869 (Table 5);
  - the unexplored Earth in a fifth of the works of 1850–1889 (Table 5);
  - the novum judged most favourably in 1850–1869, and the horizon most hopeful (Table 11);
  - the alternative society in half the works of 1890–1909, judged favourably (Tables 5 and 17);
  - from 1910 the judgement of society falls (Table 11);
  - space travel conventional by 1890–1909 (Table 6);
  - the anticipations (Table 25):
    - *Erewhon* (1872) for artificial intelligence;
    - Robida's *The Twentieth Century* (1882) for networks;
    - *The World Set Free* (1913) for the atomic bomb;
    - Shelley's *The Last Man* (1826) for the influenza of 1918;
  - Wells: six of the 25 works with most later works related to them, *The Time Machine* with 10
    (Table 22);
  - *Five Weeks in a Balloon* (1863), one of the six works that resonance picks out under every
    variant (Table 18).
- **Charts:**
  - the theme river, knowledge group, technology and progress (`#/en/river/knowledge`);
  - anticipation × reaction, by year (`#/en/events`);
  - the trope of space travel (`#/en/tropes/space-travel`).

### 3. Pulps and total states (1926–1945)

- **Argument:** in the same two decades, American magazines made the genre a hopeful commercial
  category while European novels gave the total state its forms; the judgement of society kept
  falling.
- **Core works:**
  - Stapledon:
    - *Last and First Men* (1930);
    - *Star Maker* (1937);
  - Huxley, *Brave New World* (1932);
  - Weinbaum, *A Martian Odyssey* (1934);
  - Čapek, *War with the Newts* (1935);
  - Campbell, *Who Goes There?* (1938);
  - Borges, *Tlön, Uqbar, Orbis Tertius* (1940);
  - Asimov, *Nightfall* (1941).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | Central and Eastern European | 7 | Čapek; Jasieński's *I Burn Paris* (1928) |
  | Russian | 6 | Obruchev's *Sannikov Land* (1926); Belyaev's *Amphibian Man* (1928) |
  | Latin American | 5 | Borges; Bioy Casares's *The Invention of Morel* (1940) |
  | francophone | 3 | Barjavel's *Ashes, Ashes* (1943); *Quinzinzinzili* (1935) |
  | Brazilian | 2 | Lobato's *The Black President* (1926) |
  | South Asian | 2 | *The Twenty-Second Century* (1931) |
  | Chinese | 2 | Lao She's *Cat Country* (1932) |
  | other | 2 | the Dutch *Blocks* (1931); the Greenlandic *Ukiut 300-ngornerat* (1931) |
  | Japanese | 1 | Satō's *A Record of Nonchalant* (1929) |
  | Korean | 1 | *Dr. K's Research* (1929) |
  | German | 1 | *Utopolis* (1930) |
  | African | 1 | *Sons of the Clouds* (1931) |
  | Middle Eastern | 1 | *Rostam in the Twenty-Second Century* (1934) |
  | Nordic | 1 | Boye's *Kallocain* (1940) |

- **Movements:**
  - the Golden Age, 1938–1946, on 12 works (Tables 30 and 31):
    - the only movement with a favourable judgement of its nova;
    - the most hopeful endings of all the movements;
  - Soviet close-aim science fiction, from 1930: near-future invention under Party control;
  - scientific romance, in its last decades;
  - le merveilleux scientifique, at its end.
- **Lineages:**
  - the total state:
    - *Brave New World*;
    - *Kallocain*;
  - journeys into space:
    - *The Skylark of Space* (1928);
    - *Universe* (1941);
  - first contact:
    - *A Martian Odyssey*;
    - *First Contact* (1945);
  - the altered body:
    - *Amphibian Man*;
    - *Beyond This Horizon* (1942);
  - deep time:
    - *Last and First Men*;
    - *Star Maker*;
  - utopias and their shadows: *Brave New World*;
  - empire and colonization: *War with the Newts*;
  - the end of the world and after: *Ashes, Ashes*;
  - gender and society: Burdekin's *Swastika Night* (1937);
  - networks and simulations: *The Invention of Morel*;
  - machines that think: Campbell's *Twilight* (1934).
- **Findings:**
  - the horizon near zero in 1930–1949, and just below it under the variants (Table 12);
  - the alternative society turns against itself (Table 17);
  - war and violence in a fifth of the works of 1930–1949 (Table 5);
  - three ideas peak in 1905–1934 (Table 4):
    - deep time;
    - alien worlds;
    - resistance and revolution;
  - *A Record of Nonchalant*, one of the six robustly resonant works (Table 18);
  - the first rises after events, in 1938 (Table 25):
    - after nuclear fission;
    - after the broadcast of *The War of the Worlds*.
- **Charts:**
  - the alternative society from utopia to dystopia, the heat map's row alone
    (`#/en/stance/themes`);
  - the lineage "The total state" (`#/en/lineages/total-state`).

### 4. The bomb and the saucers (1946–1963)

- **Argument:** the atom and the space race made the genre topical; its ideas of contact,
  catastrophe and the mind peaked and became conventions, and it spread beyond English, while the
  alternative society became a dystopia.
- **Core works:**
  - Orwell, *Nineteen Eighty-Four* (1949);
  - Asimov:
    - *I, Robot* (1950);
    - *Foundation* (1951);
  - Vance, *The Dying Earth* (1950);
  - Bradbury:
    - *The Martian Chronicles* (1950);
    - *Fahrenheit 451* (1953);
  - Clarke, *Childhood's End* (1953);
  - Matheson, *I Am Legend* (1954);
  - Bester, *The Stars My Destination* (1956);
  - Miller, *A Canticle for Leibowitz* (1959);
  - Heinlein:
    - *Starship Troopers* (1959);
    - *Stranger in a Strange Land* (1961);
  - Lem, *Solaris* (1961);
  - Burgess, *A Clockwork Orange* (1962);
  - L'Engle, *A Wrinkle in Time* (1962);
  - Dick, *The Man in the High Castle* (1962).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | Russian | 3 | Yefremov's *Andromeda* (1957); the Strugatskys' *Noon: 22nd Century* (1962) |
  | South Asian | 3 | Ray's *The Diary of a Space Traveller* (1961) |
  | Central and Eastern European | 3 | Lem's *Solaris* and *The Star Diaries* (1957) |
  | Brazilian | 3 | the *Antologia Brasileira de Ficção Científica* (1961); Carneiro's *Darkness* (1963) |
  | German | 2 | Werfel's *Star of the Unborn* (1946); *Enterprise Stardust* (1961) |
  | francophone | 2 | Boulle's *Planet of the Apes* (1963) |
  | Japanese | 2 | Abe's *Inter Ice Age 4* (1958); Hoshi's *Bokko-chan* (1958) |
  | Chinese | 1 | *From the Earth to Mars* (1954) |
  | Nordic | 1 | Martinson's *Aniara* (1956) |
  | Latin American | 1 | *Los altísimos* (1959) |
  | Iberian | 1 | *Gabriel, historia de un robot* (1962) |
  | Korean | 1 | *The Venus Expedition* (1962) |
  | Italian | 1 | *Larger than Life* (1959) |
  | other | 1 | the Welsh *A Week in Future Wales* (1957) |

- **Movements:**
  - the end of close-aim Soviet sf, to 1957;
  - the Soviet Thaw, from *Andromeda* (1957);
  - the first generation of Japanese sf, from 1957;
  - the first wave of Brazilian sf, from 1958.
- **Lineages:**
  - the end of the world and after:
    - *I Am Legend*;
    - *A Canticle for Leibowitz*;
    - *The Drowned World* (1962);
  - first contact:
    - *Childhood's End*;
    - *Solaris*;
  - deep time:
    - *The Dying Earth*;
    - *The Last Question* (1956);
  - machines that think:
    - *A Logic Named Joe* (1946);
    - *Inter Ice Age 4*;
  - the total state:
    - *Nineteen Eighty-Four*;
    - *A Clockwork Orange*;
  - journeys into space: *Aniara*;
  - utopias and their shadows: *Andromeda*;
  - empire and colonization: *The Martian Chronicles*;
  - the creature and its creator: *I, Robot*;
  - the altered body: *Scanners Live in Vain* (1950);
  - networks and simulations: *Time Out of Joint* (1959).
- **Findings:**
  - alien contact in a fifth of the works of 1950–1969 (Table 5);
  - psychic powers in one in eight (Table 5);
  - religion and faith in nearly a fifth (Table 5);
  - the good society down to one work in fourteen (Table 5);
  - nuclear catastrophe (Table 5):
    - none before 1910;
    - one work in ten in 1950–1969;
    - none in 2010–2025;
  - the rises after events cluster in 1938–1960, on two themes, while the corpus more than doubles:
    not seven separate reactions (Table 25);
  - five ideas peak in 1940–1974 (Table 4):
    - psychic powers;
    - determinism and free will;
    - nuclear catastrophe;
    - alien invasion;
    - alien contact;
  - nova turned conventional by 1950–1969 (Table 6):
    - interstellar civilization;
    - nuclear catastrophe;
    - psychic powers;
    - artifacts and megastructures;
    - parallel worlds;
  - *Scanners Live in Vain*, 54 years before the BrainGate implant (Table 25);
  - *The Marching Morons* (1951), robustly resonant (Table 18);
  - *Darkness*, a departure nobody followed (Table 19).
- **Charts:**
  - the trope of nuclear catastrophe (`#/en/tropes/nuclear-catastrophe`);
  - anticipation × reaction, the rows of 1938–1960 (`#/en/events`).

### 5. Inner space (1964–1979)

- **Argument:** the New Wave and feminist sf turned from the machine and the stars to the person,
  the body and gender; the utopia had its one recovery; and five literatures beyond English found
  their classics:
  - Japanese;
  - Soviet;
  - Polish;
  - Italian;
  - Arabic.
- **Core works:**
  - Herbert, *Dune* (1965);
  - Keyes, *Flowers for Algernon* (1966);
  - Ellison (ed.), *Dangerous Visions* (1967);
  - Dick, *Do Androids Dream of Electric Sheep?* (1968);
  - Vonnegut, *Slaughterhouse-Five* (1969);
  - Le Guin:
    - *The Left Hand of Darkness* (1969);
    - *The Dispossessed* (1974);
  - Niven, *Ringworld* (1970);
  - the Strugatskys, *Roadside Picnic* (1972);
  - Clarke, *Rendezvous with Rama* (1973);
  - Haldeman, *The Forever War* (1974);
  - Adams, *The Hitchhiker's Guide to the Galaxy* (1979).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | Japanese | 11 | Mitsuse's *10 Billion Days and 100 Billion Nights* (1965); Komatsu's *Japan Sinks* (1973) |
  | Russian | 10 | the Strugatskys' *Hard to Be a God* (1964) and *Monday Begins on Saturday* (1965) |
  | Central and Eastern European | 8 | Lem's *The Cyberiad* (1965) and *His Master's Voice* (1968) |
  | Arabic | 5 | al-Hakim's *The Conqueror of Time* (1972); Habibi's *The Pessoptimist* (1974) |
  | Italian | 4 | Calvino's *Cosmicomics* (1965) and *t zero* (1967) |
  | francophone | 4 | Barjavel's *The Ice People* (1968); Merle's *Malevil* (1972) |
  | Nordic | 4 | *Tietokonelapsi* (1972) |
  | Latin American | 3 | Gorodischer's *Trafalgar* (1979) |
  | Chinese | 3 | *Little Know-it-All Roams the Future* (1978) |
  | other | 2 | the Dutch *Crusade in Jeans* (1973) |
  | South Asian | 1 | *The Twelfth Manu* (1964) |
  | Korean | 1 | *Perfect Society* (1965) |
  | African | 1 | *Promised Land* (1972) |
  | Iberian | 1 | Pedrolo's *Typescript of the Second Origin* (1974) |
  | German | 1 | *Der Untergang der Stadt Passau* (1975) |

- **Movements:**
  - the New Wave, 1964–1975, and feminist sf, from 1969: neither carries three themes of the
    earlier genre (Tables 30 and 31):
    - technology and progress;
    - discovery and wonder;
    - evolution and transcendence;
  - three that end:
    - the Thaw, to 1970;
    - Brazil's first wave, to 1971;
    - Japan's first generation, to 1979;
  - three that begin:
    - Afrofuturism, from 1974;
    - the Chinese spring of science, from 1978;
    - steampunk, from 1979.
- **Lineages:**
  - gender and society:
    - *The Left Hand of Darkness*;
    - *When It Changed* (1972);
    - *The Female Man* (1975);
  - deep time:
    - *Cosmicomics*;
    - *10 Billion Days and 100 Billion Nights*;
    - *The Heat Death of the Universe* (1967);
  - machines that think:
    - *The Cyberiad*;
    - *Do Androids Dream of Electric Sheep?*;
    - *Tietokonelapsi*;
  - journeys into space:
    - *Beyond Apollo* (1972);
    - *The Forever War*;
  - utopias and their shadows:
    - *The Ones Who Walk Away from Omelas* (1973);
    - *The Dispossessed*;
  - empire and colonization:
    - *Dune*;
    - *The Word for World Is Forest* (1972);
  - the creature and its creator:
    - *Heart of a Dog* (1968);
    - *The Stepford Wives* (1972);
  - the altered body:
    - *Flowers for Algernon*;
    - *The Girl Who Was Plugged In* (1973);
  - networks and simulations:
    - *Ubik* (1969);
    - *The Shockwave Rider* (1975);
  - first contact: *Roadside Picnic*;
  - the end of the world and after: *Japan Sinks*;
  - the total state: *Hard to Be a God*.
- **Findings:**
  - in 1970–1989 (Table 5):
    - identity in nearly a fifth of the works;
    - gender and sexuality in a fifth;
    - state power in nearly a fifth;
  - a woman among the authors of over a fifth of the works of 1970–1989, against one in twenty in
    1950–1969 (Table 1);
  - the alternative society's one recovery, in 1970–1989 (Table 17);
  - the person rises across the two centuries (Table 4):
    - identity;
    - personhood;
    - memory;
    - family;
  - two of the six robustly resonant works (Table 18):
    - *The Ones Who Walk Away from Omelas*;
    - Komatsu's *At the End of the Endless Stream* (1965);
  - the peaks of 1975–2014 begin, among them art and culture (Table 4).
- **Charts:**
  - the theme river, the self and the mind (`#/en/river/self-mind`);
  - the works by women over time (`#/en/traditions/women`);
  - the lineage "Gender and society" (`#/en/lineages/gender-and-society`).

### 6. Networks and bodies (1980–1999)

- **Argument:** cyberpunk joined the network to the corporation and the remade body, the new
  space opera rebuilt the galaxy, and the alternative society fell to its darkest yet, while sf
  grew in Spanish, Chinese, Japanese and German.
- **Core works:**
  - Wolfe, *The Shadow of the Torturer* (1980);
  - Gibson, *Neuromancer* (1984);
  - Card, *Ender's Game* (1985);
  - Atwood, *The Handmaid's Tale* (1985);
  - Robinson, *Red Mars* (1992);
  - Stephenson, *Snow Crash* (1992).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | Japanese | 9 | *Sayonara Jupiter* (1980); *Legend of the Galactic Heroes* (1982); *Yukikaze* (1984) |
  | Iberian | 7 | *Lágrimas de luz* (1984); *Hijos de la eternidad* (1990) |
  | Chinese | 6 | *Five Jade Disks* (1983); *Yellow Peril* (1991) |
  | Latin American | 5 | *Fábulas de una abuela extraterrestre* (1988) |
  | German | 5 | *The Last Day of Creation* (1981); *Andymon* (1982) |
  | Russian | 4 | the Strugatskys' *The Doomed City* (1988); Pelevin's *Omon Ra* (1992) |
  | Central and Eastern European | 3 | Zajdel's *Limes inferior* (1982); Lem's *Fiasco* (1986) |
  | Arabic | 3 | *The Lord from the Spinach Field* (1987) |
  | Southeast Asian | 2 | *The Apollo Centennial* (1980) |
  | Brazilian | 2 | *And Still the Earth* (1981) |
  | Middle Eastern | 2 | *Dolly City* (1992) |
  | South Asian | 2 | Ghosh's *The Calcutta Chromosome* (1996) |
  | African | 1 | Coetzee's *Life & Times of Michael K* (1983) |
  | Korean | 1 | Bok Geo-il's *In Search of the Epitaph* (1987) |
  | Italian | 1 | Evangelisti's *Nicolas Eymerich, inquisitore* (1994) |
  | francophone | 1 | Verne's *Paris in the Twentieth Century*, first published in 1994 |

- **Movements:**
  - cyberpunk, 1980–1995 (Table 31):
    - networks in two thirds of its works;
    - corporate power in half;
    - no alien contact;
    - no time travel;
  - the new space opera, from 1987;
  - Polish sociological sf, to 1990;
  - the Chinese new wave, from 1989;
  - Afrofuturism and Africanfuturism: the darkest societies of the movements (Table 30);
  - feminist sf, continuing;
  - steampunk, continuing.
- **Lineages:**
  - networks and simulations:
    - *True Names* (1981);
    - *Neuromancer*;
    - *Snow Crash*;
    - *Permutation City* (1994);
  - machines that think:
    - *Yukikaze*;
    - *Consider Phlebas* (1987);
    - *A Fire Upon the Deep* (1992);
  - empire and colonization:
    - *In Search of the Epitaph*;
    - *Red Mars*;
    - *The Calcutta Chromosome*;
  - first contact:
    - *Dawn* (1987);
    - *Story of Your Life* (1998);
  - the creature and its creator:
    - *Blood Music* (1985);
    - *He, She and It* (1991);
  - the end of the world and after:
    - *Parable of the Sower* (1993);
    - *Blindness* (1995);
  - gender and society:
    - *Bloodchild* (1984);
    - *The Handmaid's Tale*;
  - the total state:
    - *And Still the Earth*;
    - *The Handmaid's Tale*;
  - utopias and their shadows: *Kirinyaga* (1998);
  - the altered body: *Schismatrix* (1985).
- **Findings:**
  - in 1990–2009 (Table 5):
    - artificial intelligence in one work in eight;
    - genetic engineering in one in seven;
    - corporate power in one in eight;
  - the novum judged at its harshest since 1990 (Table 11);
  - the alternative society at its darkest yet (Table 17);
  - the strongest associations, each a novum with its question (Table 7):
    - simulated reality with reality and illusion;
    - cyborgs with embodiment;
    - robots with personhood;
  - artificial intelligence never became mostly conventional: since 1990, twice as many works
    originate or develop it as use it as given (Table 6);
  - the first work on climate change, *The Sea and Summer* (1987), 91 years after Arrhenius
    (Table 25).
- **Charts:**
  - the gaps, matrix view, for the associations (`#/en/gaps`);
  - the trope of artificial intelligence (`#/en/tropes/artificial-intelligence`);
  - the lineage "Networks and simulations" (`#/en/lineages/networks-and-simulations`).

### 7. The global turn (2000–2025)

- **Argument:** science fiction became a global field, led by Chinese, Japanese, Korean and
  African writers in translation; its societies are the darkest of any era and its endings the
  most hopeful since 1910.
- **Core works:**
  - Miéville, *Perdido Street Station* (2000);
  - McCarthy, *The Road* (2006);
  - Liu Cixin, *The Three-Body Problem* (2006);
  - Collins, *The Hunger Games* (2008);
  - Jemisin, *The Fifth Season* (2015).
- **Other traditions:**

  | Tradition | Works | Named |
  |---|---|---|
  | Chinese | 12 | Liu Cixin; Hao Jingfang's *Folding Beijing* (2012); Chen Qiufan's *Waste Tide* (2013) |
  | Japanese | 8 | Itoh's *Genocidal Organ* (2007) and *Harmony* (2008) |
  | German | 7 | Schätzing's *The Swarm* (2004) |
  | Korean | 6 | Kim Choyeop's *If We Cannot Go at the Speed of Light* (2019) |
  | African | 5 | Beukes's *Zoo City* (2010); Thompson's *Rosewater* (2016) |
  | Central and Eastern European | 3 | Dukaj's *Ice* (2007); Gospodinov's *Time Shelter* (2020) |
  | francophone | 3 | Sansal's *2084* (2015); Le Tellier's *The Anomaly* (2020) |
  | Arabic | 2 | Towfik's *Utopia* (2008); Saadawi's *Frankenstein in Baghdad* (2013) |
  | Nordic | 1 | Sinisalo's *Not Before Sundown* (2000) |
  | Latin American | 1 | *A Planet for Rent* (2001) |
  | Iberian | 1 | *Cold Skin* (2002) |
  | Russian | 1 | *Metro 2033* (2002) |
  | Southeast Asian | 1 | *Philippine Speculative Fiction* (2005) |
  | South Asian | 1 | *The Underground Chamber* (2000) |
  | Middle Eastern | 1 | *The Third Temple* (2015) |

- **Movements:**
  - the Chinese new wave, at its height;
  - climate fiction, from 2000;
  - the New Weird, from 2000;
  - the new space opera, continuing;
  - Afrofuturism and Africanfuturism, continuing.
- **Lineages:**
  - the creature and its creator:
    - *Frankenstein in Baghdad*;
    - *All Systems Red* (2017);
    - *A Psalm for the Wild-Built* (2021);
  - the altered body:
    - *Never Let Me Go* (2005);
    - *Zoo City*;
    - *Annihilation* (2014);
  - networks and simulations:
    - *Sword Art Online 1: Aincrad* (2002);
    - *Air* (2004);
    - *The Anomaly*;
  - journeys into space:
    - *The Martian* (2009);
    - *If We Cannot Go at the Speed of Light*;
  - utopias and their shadows:
    - *Harmony*;
    - *The Ministry for the Future* (2020);
  - first contact:
    - *The Dark Forest* (2008);
    - *Project Hail Mary* (2021);
  - deep time:
    - *Spin* (2005);
    - *Death's End* (2010);
  - the end of the world and after:
    - *The Road*;
    - *The Fifth Season*;
  - gender and society:
    - *Not Before Sundown*;
    - *Ancillary Justice* (2013);
  - machines that think:
    - *Ancillary Justice*;
    - *Death of the Author* (2025);
  - the total state:
    - *The Hunger Games*;
    - *2084*;
  - empire and colonization: *Rosewater*.
- **Findings:**
  - in 2010–2025 (Table 5):
    - artificial intelligence in one work in six;
    - memory in one in six;
    - personhood in one in five;
    - technology and progress in one in twenty;
  - a woman among the authors of half the works since 2010 (Table 1);
  - climate change still in only 5 works (Table 4);
  - the endings split by tradition: since 1953 the novels from other traditions end darker than
    the anglophone ones (Tables 26 and 32);
  - what each tradition stresses, with its caveat of small groups (Table 27);
  - the reactions after 1960 (Table 25):
    - after AlphaGo, a rise;
    - after ChatGPT, too few works to read;
    - after the Moon landing, a fall;
    - after Chernobyl, a fall;
    - after COVID-19, a fall;
  - *Utopia* (Towfik), robustly resonant (Table 18);
  - the 20 peaks in the windows cut at the present, on few works, and the provisional relevance of
    the works since 2022 (Table 37).
- **Charts:**
  - the traditions screen, with each tradition's stance (`#/en/traditions`);
  - the stance by theme, horizon axis (`#/en/stance/themes?axis=horizon`).

### 8. The long view

- **Argument:** across two centuries the genre moved from the society and its progress to the
  person and the power exercised over people; it fears power and keeps hope in its endings.
- **Findings:**
  - what fell (Table 4):
    - technology and progress;
    - the good society;
    - discovery and wonder;
  - what rose (Tables 4 and 5):
    - the person;
    - the power exercised over people;
    - contact, which rose and then fell back;
  - the novum, judged near zero in 1910–1929 and harshest since 1990 (Table 11);
  - fear goes with power (Table 14):
    - state power;
    - freedom and control;
    - social engineering;
  - hope goes with five kinds of theme (Table 14):
    - the good society;
    - future war;
    - discovery;
    - heroism;
    - space;
  - a dark society with a hopeful ending is the norm, stretched most by resistance and revolution
    (Table 14);
  - the landmarks end darker: the 72 core works (Table 13);
  - what stays apart (Tables 9 and 10):
    - the political themes and the themes of contact and wonder seldom share a work;
    - some themes seldom take a stance: ecological crisis is almost never neutral about its
      society.
- **Charts:**
  - the three stance axes by era, the Stance screen's "All works" (`#/en/stance`);
  - the theme river, all groups (`#/en/river`).

### 9. Who answered whom

- **Argument:** the documented answers gather on a few early classics, and the measure of turning
  points finds none that holds; the lineages carry the turns better.
- **Findings:**
  - the 280 relations, mostly influence (Table 21);
  - a few early classics draw the most answers, 10 later works each (Table 22):
    - *Gulliver's Travels*;
    - *The Time Machine*;
  - the answering works are mostly from after 1950 (Table 23);
  - resonance does not find stable turning points, because a work carries few codes (Tables 18 to
    20);
  - departures nobody followed (Table 19):
    - *The Universal Library* (1904);
    - *Darkness* (1963);
    - *When Worlds Collide* (1932).
- **Chart:** the timeline with *Gulliver's Travels* selected and its arcs
  (`#/en/timeline?sel=gullivers-travels`).

### 10. The canon and the shortlists

- **Argument:** the canon built here holds more social speculation and darker endings than the
  books the awards shortlisted.
- **Findings:**
  - the Hugo and Nebula finalists outside the corpus end more hopefully than the anglophone canon,
    a third of the gap from the canon's books never shortlisted, the rest between the two sets of
    finalists (Table 32; corrected at the fact check);
  - the finalists carry more of the nova of space (Tables 34 and 35):
    - alien contact;
    - interstellar civilization;
  - the canon carries more social engineering (Tables 34 and 35).
- **Chart:** the Traditions screen's "Canon and finalists" (`#/en/traditions/canon`).
- **Caveat:** the finalists were coded lightly, with fewer questions.

### 11. What this map cannot see

- **A constructed canon,** two-thirds anglophone.
- **The works the corpus lacks:** 407 named by the sources, among them:
  - Cherryh's *Foreigner*;
  - Conrad's *Heart of Darkness*;
  - Wylie's *The Disappearance*;
  - Deighton's *SS-GB*;
  - Calvino's *Invisible Cities*.
- **Thin early data.**
- **The present,** cut short.
- **Unknown endings,** uneven between traditions.
- **The coding:** records written by a language model under a protocol and checked by double
  coding, with what that check does not measure:
  - kappa 0.84 over the codes;
  - alpha 0.95 to 0.97 on the stance axes.
- **A pointer** to the methodology for the rest.

### 12. Conclusion

- **Argument:** read whole, science fiction kept its endings open while its worlds grew darker;
  what changed is what it feared, from the failure of progress to the reach of power over the
  person, and who wrote it, from a few literatures to many.
- **What it gathers:**
  - the main finding, seen from the end of the eras: the society falling, the horizon steady;
  - the turn of the subject, from progress to the person;
  - the widening of the field: from 8 traditions before 1810 to 16 to 18 in each era from 1950 to
    2009 (Table 1);
  - what the lineages showed that the counts could not: ideas answered and remade across
    languages;
  - what remains open:
    - the present;
    - the works the corpus lacks;
    - other ways to build a canon.
- **The close:** the map as an invitation to read otherwise, linked to its screens.
- **No new findings** are introduced here.

## New figures

What the text needed and no screen showed. At your review (2026-11-07) the first and the third
became views of the page itself, made before the writing; the second is a cut of a chart the page
already has.

1. **The three stance axes by era:** the Stance screen's view "All works" (`#/en/stance`, now its
   default), with the heat map as "By theme" (`#/en/stance/themes`). The essay's main figure, in
   the introduction and in part 8.
2. **The alternative society's judgement by era,** from utopia to dystopia (Table 17), in parts 3
   and 6: the heat map's row for the alternative society, on the society axis, shown alone in the
   essay. The only one still to build, in stage 10.3: a mode of the heat map that shows chosen rows.
3. **The canon against the finalists:** the Traditions screen's view "Canon and finalists"
   (`#/en/traditions/canon`), with the sets' stance and the themes that differ most (Tables 32,
   34 and 35), in part 10.

## Sources and checks

- **Every number** from `docs/findings.md` or its tables; nothing computed in the writing.
- **Every work named** is in the corpus and links to its record; works outside the corpus are
  named as such (part 11).
- **The hedges** of the findings are kept:
  - "in this corpus";
  - descriptive, with no causes;
  - small groups marked.
- **Spoilers:** no ending told in the essay that the records hide; where a horizon is the point,
  the work is named without its ending.
