# Fact check: Inner space; Networks and bodies (checker b)

**Parts checked:** Inner space (1964 to 1979); Networks and bodies (1980 to 1999). **Claims checked:** 152. **Problems:** 8 (0 wrong, 6 imprecise, 2 overstated; no spoilers found).

## Problems

| # | Part | Quote (short) | Problem | Kind | Source (file and field, or table) | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | Inner space | "Its record names religion and sexuality as its questions" | The record has three questions at weight 2 or more, not two: religion and faith (3), gender and sexuality (3) and war and violence (2), plus justice, the good society and art at weight 1. Elsewhere the essay counts a question at weight 2 or more. | imprecise | data/works/dangerous-visions.json, questions | "Its record names religion and sexuality as its first questions" |
| 2 | Inner space | "it was answered at once, by Delany's *Triton* (1976) and by Le Guin herself" | Triton (1976, response, documented) is right. Le Guin's own response is *Always Coming Home* (1985), eleven years later, so it was not "at once". Her 1975 *The Wind's Twelve Quarters* is coded as a continuation (the prologue "The Day Before the Revolution"), not a response. | imprecise | data/relations.json: the-dispossessed → triton (response), → always-coming-home (response, 1985), → the-winds-twelve-quarters (continuation) | "it was answered at once by Delany's *Triton* (1976), and a decade later by Le Guin herself" |
| 3 | Inner space | "Its record names ecology and empire as its questions" | The *Dune* record has five questions at weight 2 or more: ecology and nature (3), colonialism and empire (3), religion and faith (2), determinism and free will (2), heroism and leadership (2). | imprecise | data/works/dune.json, questions | "names ecology and empire as its first questions" |
| 4 | Inner space | "which named Vonnegut as its one influence" | The book names no influence. Adams named Vonnegut in a 1979 interview as the one influence he would own up to on *Hitchhiker's*, and singled out *The Sirens of Titan*. | imprecise | data/relations.json: the-sirens-of-titan → the-hitchhikers-guide-to-the-galaxy, description and sources | "whose author named Vonnegut as his one influence" |
| 5 | Inner space | "Ryu Mitsuse's" | data/authors.json gives the name as "Ryū Mitsuse". The essay keeps the macron in "Sakyō Komatsu" and "Chōhei Kambayashi". | imprecise | data/authors.json, ryu-mitsuse.name | "Ryū Mitsuse's" |
| 6 | Networks and bodies | "childhood and war are its questions" | The *Ender's Game* record has five questions at weight 2 or more: war and violence (3), childhood and youth (3), otherness (2), empathy (2), freedom and control (2). | imprecise | data/works/enders-game.json, questions (evidence/6) | "childhood and war are its first questions" |
| 7 | Networks and bodies | "the alternative society most harshly of all" | Read as "of all themes", this is wrong for 1990–2009. Alternative-society works judge their society at −1.20 there, but state power (−1.42), after the collapse (−1.64), resistance and revolution (−1.29) and freedom and control (−1.25) are harsher. Read as "of all eras", it is also wrong: 2010–2025 is harsher (−1.32). The only true reading is "more harshly than any era before" (−1.20, against −0.54 in 1970–1989). | overstated | Tables 16 and 17; findings.md, "From utopia to dystopia" | "and the alternative society more harshly than ever before" |
| 8 | Networks and bodies | "Robinson drew on Bradbury's Mars, on Dick's and on … *Red Star*" | Bradbury and Bogdanov are influences (documented). The link to Dick (*Martian Time-Slip*) is an homage: Robinson names the 39.5-minute midnight pause the "Martian time-slip". "Drew on" overstates a named nod. | overstated | data/relations.json: martian-time-slip → red-mars (homage); the-martian-chronicles → red-mars and red-star → red-mars (influence) | "Robinson drew on Bradbury's Mars and on Bogdanov's *Red Star* … and named a Martian clock-pause after Dick's novel" |

## Checked and supported

The claims below rest on the more delicate sources (rankings, "only", "first", counts and quotations), one per line with the source, so the check can be audited.

### Inner space

- Identity, personhood, memory and family are "among the questions that rise most". Trends: identity +1.3 (highest), personhood +0.9, memory +0.8, family +0.8 (Table 4; findings.md "What rose").
- In 1970–1989, identity is "nearly a fifth" (18.8%), gender and sexuality "a fifth" (19.6%) and state power "nearly a fifth" (18.0%) (Table 5).
- Neither the New Wave nor feminist sf carries technology and progress, discovery and wonder, or evolution and transcendence: all three at 0.0% in both (Table 31; findings.md "Movements").
- Women among the authors: 4.8% in 1950–1969 ("one in twenty") and 22.7% in 1970–1989 ("more than one in five") (Table 1).
- 160 works have a woman among the authors, 141 of them from 1950 on (findings.md "Women among the authors"; Table 2 women column sums to 160).
- *The Left Hand of Darkness* judges its world "more kindly than most of its era": its society is 0, and 101 of the 192 works of 1964–1979 judge their society below 0, so the majority holds, narrowly (record stance; count from evidence/5 lines).
- Flowers for Algernon and Do Androids Dream are both core works. Both carry personhood, and Dick's also carries empathy (3). Both judge their novum at −1 (records, evidence/5).
- *The Dispossessed* is "the only core work of the era that judges its society kindly": +1, and every other core work of 1964–1979 is at 0 or −1. The same holds among the 10 core works of the table era 1970–1989 (evidence/5 and evidence/6).
- Triton answered *The Dispossessed* (response, documented, 1976).
- Houston (1976), Woman on the Edge of Time (1976) and Motherlines (1978) each judge their society at +1, and so does When It Changed (records; evidence/5 "Societies judged kindly").
- Omelas and At the End of the Endless Stream are among "the six works whose resonance holds under every variant" (Table 18; findings.md "Turning points").
- The utopia's "one recovery", and alternative-society works judging their society "less harshly than in the decades before or after, though still on the dark side": −0.75 (1950–1969), −0.54 (1970–1989), −1.20 (1990–2009). This holds under every variant (Table 17; findings.md Summary 3). "Its one recovery" is the only rise in the path after 1850–1869.
- Slaughterhouse-Five and The Forever War both have war and violence (3) as their first question. Both subvert their novum: time travel in one, future war in the other (records).
- The Forever War and *Starship Troopers*: the essay asserts no intent. The relation is response (contested), and Haldeman denies writing a response. The *Starship Troopers* record itself says the novel "drew direct replies in Haldeman's The Forever War", and the essay's wording stays within that.
- Artifacts and megastructures "in more works of 1970 to 1989 than of any other era": 8.3% (about 19 works), the highest era share in Table 5, and also the most by count.
- Rama and Ringworld both judge their novum at +1. Roadside Picnic subverts alien contact (records).
- Roadside Picnic is the step after Solaris in the first-contact lineage (data/lineages.json, first-contact steps 7–8).
- The Zone was taken up by Metro 2033 (influence, documented) and, "some critics say", by Annihilation (influence, contested; VanderMeer denies) (relations.json).
- Dune: critics read it as a reversal of *Foundation* (response, documented; no statement by Herbert), and Slonczewski answered it with *A Door into Ocean* (response, documented, her study guide) (relations.json).
- Dune "made a planet's ecology the subject of a novel" (dune.json texts.significance; SFE credit).
- *Hitchhiker's*: the Encyclopedia Galactica relation is an homage, with the Guide as the usurper that has "supplanted" it. "Target" is a fair gloss of that.
- 1970–1989, anglophone against the other traditions. Society −0.59 against −0.61 ("about as", within 0.1). Novum −0.21 against −0.64 ("far more harshly"). Horizon +0.22 against −0.29 (above against below zero) (Table 38).
- The exceptions judged their novum kindly: Cosmicomics +1, The Conqueror of Time +1 (country EG), Little Know-it-All +2 (records).
- Little Know-it-All "opened" the spring of science. The record calls it "the first original sf novel published after the Cultural Revolution", published August 1978, inside the movement's 1978–1983 span. "Opened" is supported in that sense.
- Typescript of the Second Origin: Catalan (language ca). The Pessoptimist: Arabic (language ar, country IL). Both premises match the novum descriptions, and neither repeats the ending.
- Movements: the Thaw ends 1970, the Brazilian first wave 1971, the Japanese first generation 1979, Afrofuturism starts 1974 (first works Dhalgren 1975 and Kindred 1979 carry it), and steampunk starts 1979 with Morlock Night (eras.json; work movements).
- Art and culture, interstellar civilization, genetic engineering, embodiment, mortality and new physics all peak between 1975 and 2014 (findings.md, robust peaks; Table 4).
- "Its twelve core works": 12 core works in 1964–1979 (evidence/5).
- Lineage caption: The Blazing World, 1666, to Ancillary Justice, 2013 (Table 24; lineages.json).
- "Both were written in the years of Vietnam" is external: Slaughterhouse-Five was published in 1969, and The Forever War in 1974 (relation note: "drawn from Vietnam"). I believe it.

### Networks and bodies

- Cyberpunk was named after Bethke's 1983 story and defined by Neuromancer (1984) and Sterling's anthology Mirrorshades (1986) (eras.json cyberpunk; mirrorshades.json format anthology).
- In cyberpunk, networks are in 66.4% of the works ("two thirds") and corporate power in 53.0% ("half"). Alien contact and time travel are at 0% (Table 31; findings.md).
- Corporate power is 6.1% or less of every era with 14 or more works before 1990, then 13.0% in 1990–2009 ("one in eight") and 17.1% since 2010 ("one in six") (Table 5).
- Neuromancer and Snow Crash both name corporate power (3) as their first question, and Snow Crash also has language (3). Both are at society −1 and novum 0 (records, evidence/6).
- Gibson drew on Bester, Delany and Russ. All three are influence, documented: Bester's *The Stars My Destination* (Gibson's "talisman"), Delany's *Nova* (Gibson says Delany influenced him) and Russ's *The Female Man* (Delany and critics) (relations.json).
- Of the 15 strongest pairs, 13 join a novum with a question. The two exceptions are pandemic with after the collapse, and non-human intelligence of Earth with unexplored Earth. The three examples are in the list (Table 7; findings.md).
- Artificial intelligence: since 1990, 22 works originate or develop it and 11 take it as given ("twice"), and it never became conventional (Table 6; findings.md).
- Consider Phlebas carries the movement new-space-opera, whose description includes "darker politics" (consider-phlebas.json; eras.json).
- Networks lineage: 12 steps, from The Machine Stops (1909) to The Anomaly (2020). Four steps fall in 1981–1994: True Names 1981, Neuromancer 1984, Snow Crash 1992 and Permutation City 1994 (lineages.json).
- The Handmaid's Tale: Atwood calls Orwell "a direct model", and the novel is "written from the female point of view Orwell's lacked" (relations.json nineteen-eighty-four → the-handmaids-tale).
- The Handmaid's Tale is in two lineages: gender and society (step 10) and the total state (step 9). Society and novum are both −2 (record; lineages.json).
- Ender's Game: Card traced it to his teenage reading of *Foundation* (1991 introduction), and it carries elements of *Starship Troopers* (Hantke, Suvin) (relations.json).
- Genetic engineering is 13.6% of 1990–2009 ("one in seven") (Table 5).
- 1990–2009 society −0.75, harsher than every earlier era (Table 11).
- Novum −0.49 from 1990, harsher than every earlier era; the harshest before was −0.37 (Table 11).
- The societies judged kindly in 1980–1999 are 10 of 207, all named or covered in the essay. Banks: The Player of Games, Use of Weapons, Excession (all Culture). Egan: Distress, Diaspora. Also Blue Mars, Always Coming Home, A Door into Ocean, The Gate to Women's Country and Andymon (evidence/6). Andymon's record names it GDR sf (andymon.json).
- *A Door into Ocean* "answers *Dune*" (response, documented).
- Red Mars is "the only core work of the era that judges its invention favourably". Its novum is +1; the other five core works of 1980–1999 are at 0, 0, −1, −2 and 0 (evidence/6).
- Red Mars draws on Bogdanov's *Red Star* (1908) and Bradbury's *The Martian Chronicles* (influence, documented).
- Butler: Bloodchild is in gender and society, Dawn in first contact, Parable of the Sower in the end of the world (lineages.json).
- Afrofuturism has the darkest societies of the movements: −1.18 (Table 30; findings.md).
- Blindness is in Portuguese (pt) and follows Parable in the end-of-the-world lineage.
- The Shadow of the Torturer "inherits Vance's dying Earth, as Wolfe acknowledged": the SFE says Wolfe "amply acknowledged Vance's central influence" (relations.json the-dying-earth → the-shadow-of-the-torturer). Its first question is justice and vengeance (3).
- 1990–2009, anglophone against the other traditions. Society −0.69 against −0.89. Novum −0.35 against −0.77 ("above all"). Horizon +0.32 against −0.25 (Table 38).
- Limes inferior carries polish-social-fiction (1979–1990), whose description reads "veiled allegories of the communist state" (limes-inferior.json; eras.json).
- Chinese new wave: after 1989, it "became the genre's main voice this century" (eras.json chinese-new-wave).
- The Sea and Summer is the first work with climate change. It came 91 years after Arrhenius (1896) and one year before Hansen (1988), and that testimony "made global warming a public and policy issue" (Table 4; Table 25; events.json).
- "Its six core works": 6 core works in 1980–1999 (evidence/6).
- "Science fiction grew in other languages": eras.json supports it ("non-anglophone traditions revived after political change"). The corpus counts are mixed, though. Other-tradition works go from 59 (1964–1979) to 54 (1980–1999). By table era they go from 61 to 56, while their share rises from 26.6% to 31.6% (Table 1). Not flagged.

### Spoilers

Nothing in these two parts tells an ending or a late twist. Borderline phrasings I checked and left alone:

- Ender's Game, "isolate, deceive and train": the deception is premise-level (record novum, social engineering). The essay never says the final test is the real battle.
- Rama, "builders … known only by what they built": this describes the empty ship. The departure of Rama is not told.
- The Shadow of the Torturer, "pity … breaks his guild's oath": this is an early inciting event, and Thecla's death is not told.
- Hitchhiker's, "answers 42": this is a mid-book joke. The twist that Earth is a computer is not told.
