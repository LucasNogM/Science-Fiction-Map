# Fact check, part 3 (checker A)

**Parts checked:** Inner space; Networks and bodies. **Claims checked:** 206. **Problems:** 11.

## Problems

| # | Part | Quote (short) | Problem | Kind | Source (file and field, or table) | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | Inner space | "Its record names religion and sexuality as its questions" | Read literally, this says those are its only questions. The record also has war and violence at weight 2, which counts as a question, plus three questions at weight 1. | imprecise | data/works/dangerous-visions.json, questions: religion-faith 3, gender-sexuality 3, war-violence 2, justice-vengeance 1, good-society 1, art-culture 1 | "Its record names religion and sexuality as its main questions" |
| 2 | Inner space | "it was answered at once, by Delany's *Triton* (1976) and by Le Guin herself" | Only *Triton* answered it at once. Le Guin's documented response is *Always Coming Home* (1985), eleven years later. Her 1975 piece ("The Day Before the Revolution" in *The Wind's Twelve Quarters*) is recorded as a continuation, a prologue, not an answer. | imprecise | data/relations.json: the-dispossessed → triton (response, documented); → always-coming-home (response, documented); → the-winds-twelve-quarters (continuation, documented) | "it was answered at once by Delany's *Triton* (1976), and a decade later by Le Guin herself, in *Always Coming Home* (1985)" |
| 3 | Inner space | "judged it less harshly than in the decades before or after" | The claim holds only against the two neighbouring eras: −0.54 in 1970–1989, against −0.75 in 1950–1969 and −1.20 in 1990–2009. Earlier decades were milder: −0.50 in 1930–1949, −0.12 in 1910–1929, and positive before 1910. | imprecise | Table 17 (base) | "less harshly than in 1950 to 1969 or 1990 to 2009" |
| 4 | Inner space | "Its record names ecology and empire as its questions" | Same as #1. Religion, determinism and free will, and heroism are also at weight 2. | imprecise | data/works/dune.json, questions: ecology-nature 3, colonialism-empire 3, religion-faith 2, determinism-free-will 2, heroism-leadership 2 | "as its main questions" (or "first questions") |
| 5 | Inner space | "which named Vonnegut as its one influence and made Asimov's Encyclopedia Galactica its target" | (a) Adams named Vonnegut, in a 1979 interview; the book did not. (b) The Foundation relation is an homage: the Guide "has supplanted" the Encyclopaedia Galactica as its usurper. Nothing in the record makes the Encyclopedia the target of satire. | imprecise | data/relations.json: the-sirens-of-titan → the-hitchhikers-guide-to-the-galaxy (influence: "named Vonnegut his one owned influence"); foundation → the-hitchhikers-guide-to-the-galaxy (homage: "makes his irreverent Guide its usurper") | "whose author named Vonnegut as his one influence, and whose Guide has supplanted Asimov's Encyclopedia Galactica" |
| 6 | Inner space | "Outside English the gap that would mark the next half century opened" | Half of the gap was already there. The other traditions had ended below zero in 1930–1949 (−0.36 against +0.21), and the findings say so ("as they did in 1930–1949"). What is new in 1970–1989 is the novum gap (−0.64 against −0.21). On the horizon, the gap reopened rather than opened. | imprecise | Table 38; docs/findings.md §6 "Over time" | "the gap that would mark the next half century opened again, now on the nova as well" |
| 7 | Networks and bodies | "childhood and war are its questions" | Same as #1. Otherness, empathy, and freedom and control are also at weight 2. | imprecise | data/works/enders-game.json, questions: war-violence 3, childhood-youth 3, otherness 2, empathy 2, freedom-control 2 | "childhood and war are its main questions" |
| 8 | Networks and bodies | "the alternative society most harshly of all" | Neither reading holds. (a) Across eras: −1.20 in 1990–2009 is harsher than every earlier era but milder than 2010–2025 (−1.32). (b) Across themes of 1990–2009: after the collapse (−1.64), state power (−1.42), resistance and revolution (−1.29) and freedom and control (−1.25) are all judged more harshly. | overstated | Table 17; Table 16 (1990–2009 column) | "and the alternative society more harshly than in any era before (−1.20, against −0.54 in 1970 to 1989)" |
| 9 | Networks and bodies | "The few societies of these years judged kindly include ..." | The sentence follows a claim about 1990 to 2009, so "these years" reads as 1990–2009. The list is in fact the ten works of 1980–1999 with society +1 or more, and five of them are from the 1980s (*Andymon* 1982, *Always Coming Home* 1985, *A Door into Ocean* 1986, *The Gate to Women's Country* 1988, *The Player of Games* 1988). | imprecise | review/essay/evidence/6-cyberpunk-and-after.md, "Societies judged kindly" (10 of 207); records' stance.society | "The few societies of 1980 to 1999 judged kindly, ten of 207, include ..." |
| 10 | Networks and bodies | "makes its question justice" | Same as #1. The singular is wrong: justice is the first of four questions at weight 2 or more (memory, history, and religion at 2). | imprecise | data/works/the-shadow-of-the-torturer.json, questions: justice-vengeance 3, memory 2, history-civilization 2, religion-faith 2 | "makes justice its first question" |
| 11 | Networks and bodies | "Science fiction grew in other languages, and darker" | The map does not show growth. Other-tradition works: 61 in 1970–1989, 56 in 1990–2009; 59 in 1964–1979, 54 in 1980–1999. Their share rose between the table eras (26.6% to 31.6%, only because the anglophone count fell more) but fell between the part spans (30.7% to 26.1%). The number of traditions per era stayed at 18. | unsupported | Table 38 (other works 61, 56); Table 1 (anglophone 73.4%, 68.4%; traditions 18, 18); evidence files 5 and 6 (other traditions 59 of 192, 54 of 207) | "Science fiction in other languages grew darker", or give the share: "a larger share of the works, from 27% in 1970–1989 to 32% in 1990–2009" |

No spoilers found. Every plot detail in the two parts comes from a record's premise, novum, extrapolation or tension. None repeats an ending or a late twist that a stance.note or texts.significance tells. The candidates I checked:

- Ender's "deceive": the record does not tie it to the final test.
- *Omon Ra*: the essay says nothing about the metro tunnel.
- *Rama*'s departure: not mentioned.
- *Flowers for Algernon*'s decline: not mentioned.
- *Fiasco*'s outcome: not mentioned.
- Thecla's death in *The Shadow of the Torturer*: not mentioned.
- Gilead's frame: not mentioned.

## Checked and supported

- **The only core work of 1964–1979 that judges its society kindly is *The Dispossessed*.** Society +1; the other eleven core works are at 0 or −1 (Dune −1, Flowers 0, Dangerous Visions −1, Androids −1, Slaughterhouse −1, Left Hand 0, Ringworld 0, Roadside −1, Rama 0, Forever War −1, Hitchhiker's −1). Source: evidence/5-new-waves.md core list; records' stance.society.
- **"Its twelve core works" / "its six core works".** Source: evidence files 5 (192 works, 12 core) and 6 (207 works, 6 core).
- **The only core work of 1980–1999 that judges its invention favourably is *Red Mars*.** Novum +1; Shadow 0, Neuromancer 0, Ender's −1, Handmaid's −2, Snow Crash 0. Source: red-mars.json stance.novum; evidence/6.
- ***The Left Hand of Darkness* "more kindly than most of its era".** Society 0. Of the 192 works of 1964–1979, 101 judge their society below 0, so a narrow majority. Source: count over the evidence/5 lines and core list (25 at −2, matching the evidence file's count).
- **The New Wave and feminist sf carry none of technology and progress, discovery and wonder, or evolution and transcendence.** Source: Table 31 (0.0% each); findings §6.
- **In 1970–1989:** identity 18.8%, gender and sexuality 19.6%, state power 18.0%. Source: Table 5.
- **Identity, personhood, memory and family are among the fastest-rising questions.** Source: Table 4 trends: +1.3, +0.9, +0.8, +0.8 (robust).
- **Women among the authors.** 4.8% in 1950–1969, 22.7% in 1970–1989; 160 works, 141 of them since 1950. Source: Table 1; Table 28; findings §6.
- **Six robustly resonant works.** *Omelas* and *At the End of the Endless Stream* are among the six. Source: Table 18.
- **Artifacts and megastructures peak in share in 1970–1989.** 8.3%, the highest of any era; next is 7.9% in 2010–2025. Source: Table 5.
- **The alternative society's "one recovery" in 1970–1989.** −0.54, after −0.75. In the base path this is the only rise after 1850–1869. Source: Table 17; findings §2.
- **Other traditions, 1970–1989.** Society −0.61 against −0.59 (about as harsh); novum −0.64 against −0.21; horizon −0.29 against +0.22. Source: Table 38.
- **Other traditions, 1990–2009.** Society −0.89 against −0.69; novum −0.77 against −0.35; horizon −0.25 against +0.32. Source: Table 38.
- **Exceptions judged kindly.** *Cosmicomics* novum +1; *The Conqueror of Time* novum +1, country EG; *Little Know-it-All* +2/+2. Source: records' stance and country fields.
- ***Little Know-it-All* "opened" the spring of science.** The record calls it "the first original sf novel published after the Cultural Revolution", and it carries the chinese-sf-spring movement. Source: little-know-it-all-roams-the-future.json relevance.justification and movements.
- **Movement dates.** Source: data/eras.json.
  - Thaw 1957–1970.
  - Brazilian first wave 1958–1971.
  - Japanese first generation 1957–1979.
  - Afrofuturism from 1974. Corpus works with the movement in the span: *Dhalgren* (1975) and *Kindred* (1979).
  - Steampunk from 1979, with *Morlock Night*.
  - Polish sociological sf 1979–1990; *Limes inferior* is tagged with it.
  - Chinese new wave from 1989, "main voice ... this century".
  - New space opera, with its "darker politics"; *Consider Phlebas* is tagged with it.
  - New Worlds 1964, London; the writers named; the feminist-sf writers named.
- **Six peaks between 1975 and 2014.** Art and culture, interstellar civilization, genetic engineering, embodiment, mortality and new physics. Source: findings §1 peak table; Table 4.
- **Cyberpunk.** Networks 66.4%, corporate power 53.0%, no alien contact and no time travel. Source: Table 31.
- **Corporate power.** 13.0% in 1990–2009 (one in eight) and 17.1% in 2010–2025 (one in six); at or below 6.8% in every earlier era. Source: Table 5.
- **13 of the 15 strongest associations join a novum with its question.** All three examples in the essay are in the top 15: reality and illusion with simulated reality (1st), cyborgs with embodiment (3rd), corporate power with networks (13th). Source: Table 7; findings §1.
- **Artificial intelligence since 1990.** 22 works originate or develop it against 11 that use it conventionally; it never became conventional. Source: Table 6.
- **Genetic engineering 13.6% in 1990–2009** (about one in seven). Source: Table 5.
- **1990–2009 society −0.75, harsher than every earlier era; novum −0.49 from 1990 on,** against −0.37 or milder before. Source: Table 11.
- **The ten societies of 1980–1999 judged at +1 or more are exactly the ten listed.** Source: evidence/6; records' stance.society.
  - Banks: *The Player of Games*, *Use of Weapons*, *Excession*, all Culture novels per their records.
  - Egan: *Distress*, *Diaspora*.
  - *Blue Mars*, *Always Coming Home* (+2), *A Door into Ocean*, *The Gate to Women's Country*, *Andymon*.
- ***Andymon* is from East Germany.** Its record calls it "GDR sf". Source: andymon.json relevance.justification.
- **Afrofuturism and Africanfuturism imagine the darkest societies among the movements** (−1.18). Source: Table 30.
- **Lineages.** Source: data/lineages.json; Table 24.
  - Butler's *Bloodchild*, *Dawn* and *Parable of the Sower* are in gender and society, first contact, and the end of the world.
  - *The Handmaid's Tale* is in gender and society (step 10) and the total state (step 9).
  - *Roadside Picnic* follows *Solaris* in first contact (steps 7 and 8).
  - Networks and simulations has 12 steps, 1909 to 2020. Four fall between 1981 and 1994: *True Names* 1981, *Neuromancer* 1984, *Snow Crash* 1992, *Permutation City* 1994.
  - Gender and society runs from 1666 to 2013.
- ***The Handmaid's Tale* sets society and novum at −2.** Source: the-handmaids-tale.json stance.
- **Quotations and attributions.** Source: data/relations.json.
  - Atwood called Orwell "a direct model" and wrote the woman's side his novel lacked (nineteen-eighty-four → the-handmaids-tale).
  - Card traced *Ender's Game* to his reading of *Foundation* (foundation → enders-game).
  - *Ender's Game* carries elements of *Starship Troopers* (starship-troopers → enders-game).
  - Wolfe acknowledged Vance (the-dying-earth → the-shadow-of-the-torturer: "amply acknowledged").
  - Gibson drew on Bester, Delany and Russ (three documented influences into neuromancer).
  - Robinson drew on Bradbury, on Dick (homage) and on Bogdanov's *Red Star* of 1908.
  - *A Door into Ocean* answers *Dune*.
  - Critics read *Dune* as a reversal of *Foundation*.
  - Leckie answered Le Guin (response); Russ drew on Le Guin (influence).
  - *Metro 2033* drew on *Roadside Picnic* (documented). The *Annihilation* link is contested, and the essay hedges it as "some critics say".
- **"Ambiguous utopia" is the subtitle of *The Dispossessed*.** Source: the-dispossessed.json subgenres and texts.significance.
- **Neuromancer and Snow Crash.** Both are core and in the cyberpunk movement. Both have corporate power as the first question at weight 3; Snow Crash also has language at 3. Both have novum 0 and society −1. Source: their records.
- **Slaughterhouse-Five and The Forever War.** War and violence is the first question in both, at weight 3. Time travel and future war are both coded "subverts". Source: their records.
- **Flowers for Algernon and Do Androids Dream.** Personhood at weights 2 and 3; empathy 3 in Dick; novum −1 in both. Source: their records.
- **Clarke's and Niven's inventions.** *Rendezvous with Rama* and *Ringworld* both have novum +1. *Roadside Picnic*'s alien contact is coded "subverts". Source: their records.
- **The Forever War against Starship Troopers.** The essay says it "subverts the interstellar war that *Starship Troopers* had made heroic". Its future war is coded "subverts", and *Starship Troopers* is +1/+1. The essay does not call the novel a response here. The link is contested, and the essay's previous part (lines 495–496) already says Haldeman denies it.
- **The Sea and Summer.** First climate-change work in the corpus (1987). Arrhenius calculated warming in 1896, 91 years earlier. Hansen testified to a US Senate committee in 1988 and made warming a "public and policy issue". Source: Table 4; findings §5; data/events.json.
- **Premise details.** Source: each work's novum, premise, extrapolation and tension.
  - *Typescript*: "perhaps the last people left in Catalonia"; language ca.
  - *The Pessoptimist*: letters written from the aliens' ship; a Palestinian who stayed in Israel after 1948; language ar.
  - *10 Billion Days*: Plato, Siddhartha and Asura confront the power that decreed the end of the universe.
  - *In Search of the Epitaph*: Korea still Japanese in 1987.
  - *And Still the Earth*: a military regime and a desert Amazon.
  - *Michael K*: civil war.
  - *Calcutta Chromosome*: colonial laboratory, postcolonial.
  - *Kirinyaga*: Koriba as mundumugu.
  - *Yukikaze*: a pilot and a machine-intelligence fighter.
  - *Schismatrix*: Shapers against Mechanists.
  - *Blood Music*: cell computers loose in a body.
  - Ender's Game: aged six, Battle School in orbit.
  - Rama: 50 km. Ringworld: a million miles wide.
  - Ancillary Justice: language marks no gender.
  - Blazing World: she becomes Empress.
  - The Anomaly: the flight lands twice.
- **External facts.**
  - "Both were written in the years of Vietnam" (1969, 1974): I believe it, and the record of the Starship Troopers–Forever War relation says "drawn from Vietnam".
  - "A story of a few pages" (*Omelas*): the record's format is short-story; I believe it.
