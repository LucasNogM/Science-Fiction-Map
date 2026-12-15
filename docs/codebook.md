# Codebook v2.0

**Contents**

<!-- toc depth=3 -->
- [Introduction](#introduction)
- [Novum codes: what the work speculates about (38)](#novum-codes-what-the-work-speculates-about-38)
  - [Minds and machines](#minds-and-machines)
  - [Life and the body](#life-and-the-body)
  - [Space and contact](#space-and-contact)
  - [Time, reality and physics](#time-reality-and-physics)
  - [Social orders and conflict](#social-orders-and-conflict)
  - [Catastrophe and collapse](#catastrophe-and-collapse)
  - [Other speculative elements](#other-speculative-elements)
- [Question codes: what the work discusses (44)](#question-codes-what-the-work-discusses-44)
  - [Self and mind](#self-and-mind)
  - [Encounter and otherness](#encounter-and-otherness)
  - [Power and society](#power-and-society)
  - [Identity and belonging](#identity-and-belonging)
  - [Knowledge, culture and progress](#knowledge-culture-and-progress)
  - [World, survival and the long view](#world-survival-and-the-long-view)
<!-- /toc -->

## Introduction

The codebook is the shared vocabulary for saying what each work in the corpus is about. Every
work record is coded with codes from two families:

- **Novum codes** (38) say what the work speculates about: artificial intelligence,
  time travel, a pandemic. A work gets one to three, the main one first. Each comes with a mode
  that says how the work treats the idea: it originates it, develops it, uses it as a
  convention, subverts it, or satirizes it.
- **Question codes** (44) say what the work discusses through that speculation:
  identity, state power, the limits of knowledge. A work gets one to six, each weighted 3
  (central), 2 (developed) or 1 (present). One or two of them are central.

Codes are arranged in groups (7 for novum codes, 6 for questions) that make the
list easier to read and that the interface uses to cluster themes. Works are coded with the
codes themselves, never with a group.

Each entry gives the code's label and identifier, a definition, what it includes and excludes
(this is what decides between neighbouring codes), and two example works, written as
*Title (Author, year of first publication)*.

This is version 2.0. Versions are MAJOR.MINOR. Versions 0.x come before the pilot freezes the
codebook as 1.0 for the whole corpus. After that, a minor version (1.1, 1.2…) only clarifies
wording or examples, while a new major version changes what the codes cover, and every work
coded with an older major version is recoded. Each work record states the version it was coded
with. The rules for applying the codes are in [protocol.md](protocol.md#6-the-codebook), and
the record they go into is described in [section 7](protocol.md#7-the-analytical-record).

> This file is generated from `data/codebook.json` by `web/scripts/codebook-doc.ts`. Edit the
> JSON, not this file.

## Novum codes: what the work speculates about (38)

A novum code names the speculative element itself: the departure from the reader's reality that the work presents as possible through science, technology or reasoned extrapolation.

### Minds and machines

#### Artificial intelligence · `artificial-intelligence`

A non-biological mind: a computer, program or network that thinks, decides or is aware of itself.

- **Includes:** Disembodied AIs, ship minds, intelligences that emerge from networks.
- **Excludes:** Artificial beings whose body is the point (use robots-androids); automation with no mind behind it.
- **Examples:** *2001: A Space Odyssey (Arthur C. Clarke, 1968)*; *Neuromancer (William Gibson, 1984)*

#### Robots and androids · `robots-androids`

Artificial beings built to act in the physical world, often in human form.

- **Includes:** Robots, androids, automatons and replicants, whatever they are made of (the robots of R.U.R. are synthetic organic matter).
- **Excludes:** Living beings created in a laboratory (use artificial-life); humans fitted with machines (use cyborgs-body-modification).
- **Examples:** *R.U.R. (Karel Čapek, 1920)*; *I, Robot (Isaac Asimov, 1950)*

#### Networks and cyberspace · `networks-cyberspace`

Computer networks or information spaces that people inhabit, navigate or are shaped by.

- **Includes:** Cyberspace, metaverses, pervasive computing, machine-mediated communication, hacking.
- **Excludes:** Worlds that are simulations indistinguishable from reality (use simulated-reality).
- **Examples:** *The Machine Stops (E. M. Forster, 1909)*; *Snow Crash (Neal Stephenson, 1992)*

#### Simulated reality · `simulated-reality`

The world the characters experience is, or may be, artificial: a simulation, an illusion, a constructed reality.

- **Includes:** Simulations mistaken for reality, nested realities, reality breaking down.
- **Excludes:** Network spaces entered knowingly (use networks-cyberspace); hallucinations with nothing at stake about what is real.
- **Examples:** *Simulacron-3 (Daniel F. Galouye, 1964)*; *Ubik (Philip K. Dick, 1969)*

#### Mind uploading and transfer · `mind-uploading`

A mind is copied, moved or stored outside its original body.

- **Includes:** Uploads, backups and new bodies, technological body swaps, digital afterlives.
- **Excludes:** Contact between minds (use psi-powers).
- **Examples:** *Permutation City (Greg Egan, 1994)*; *Altered Carbon (Richard K. Morgan, 2002)*

#### Collective minds · `collective-minds`

Minds made of many: group minds, hive minds, individuals merged into one awareness, by any means.

- **Includes:** Telepathic communion, hive species, planetary or cosmic minds formed by joining many.
- **Excludes:** Telepathy between individuals who stay separate (use psi-powers); a single machine mind (use artificial-intelligence).
- **Examples:** *Star Maker (Olaf Stapledon, 1937)*; *Childhood's End (Arthur C. Clarke, 1953)*

### Life and the body

#### Artificial life · `artificial-life`

Living beings created, assembled or brought back to life by science.

- **Includes:** Reanimation, synthetic organisms, laboratory creatures, organs or bodies kept alive artificially.
- **Excludes:** Changes to existing species (use genetic-engineering or biological-alteration).
- **Examples:** *Frankenstein (Mary Shelley, 1818)*; *Professor Dowell's Head (Alexander Belyaev, 1925)*

#### Genetic and reproductive engineering · `genetic-engineering`

Deliberate design of heredity or reproduction: engineered organisms, designer humans, cloning, artificial gestation.

- **Includes:** Cloning, de-extinction, gene-edited species, selective breeding programmes, engineered plagues when the engineering is the point.
- **Excludes:** Changes to an individual body after birth (use biological-alteration).
- **Examples:** *Brave New World (Aldous Huxley, 1932)*; *Oryx and Crake (Margaret Atwood, 2003)*

#### Biological alteration · `biological-alteration`

Existing bodies or species changed by science or by nature: mutation, enhancement, uplift, surgical transformation.

- **Includes:** Intelligence enhancement, uplifted animals, mutant humans, humans whose biology differs from ours (in sex, for instance), the divergent evolution of humanity, drugs that remake the body or mind; organ and limb transplants; species-wide sterility or a collapse of fertility.
- **Excludes:** Designed heredity (use genetic-engineering); machine parts (use cyborgs-body-modification); devices that shape mood or emotion (use social-engineering).
- **Examples:** *The Island of Doctor Moreau (H. G. Wells, 1896)*; *Flowers for Algernon (Daniel Keyes, 1959)*

#### Cyborgs and body modification · `cyborgs-body-modification`

Human bodies merged with machines or radically rebuilt by technology.

- **Includes:** Implants, prosthetics, cyborgs, bodies redesigned for other environments.
- **Excludes:** Transplants of living organs or limbs (use biological-alteration).
- **Examples:** *The Ship Who Sang (Anne McCaffrey, 1969)*; *Man Plus (Frederik Pohl, 1976)*

#### Longevity and immortality · `longevity-immortality`

Lifespans radically extended, or death overcome.

- **Includes:** Life-extension treatments, rejuvenation, ageless people.
- **Excludes:** Survival through copies of the mind (use mind-uploading).
- **Examples:** *Methuselah's Children (Robert A. Heinlein, 1941)*; *Holy Fire (Bruce Sterling, 1996)*

#### Non-human intelligence of Earth · `terrestrial-intelligence`

Intelligent species or beings native to Earth, neither arriving from elsewhere nor made or altered by science.

- **Includes:** Intelligent animals, surviving or hidden species that think, a non-human people sharing the planet with humans.
- **Excludes:** Uplifted or engineered animals (use biological-alteration or genetic-engineering); beings from other worlds (use alien-contact or alien-invasion).
- **Examples:** *War with the Newts (Karel Čapek, 1935)*; *Gulliver's Travels (Jonathan Swift, 1726)*

### Space and contact

#### Space travel · `space-travel`

Journeys beyond Earth, by rocket, spaceship or any other means, as a central element.

- **Includes:** Voyages to the Moon and planets, interstellar flight, relativistic travel.
- **Excludes:** Space as a mere backdrop for another novum (code that novum instead).
- **Examples:** *From the Earth to the Moon (Jules Verne, 1865)*; *Tau Zero (Poul Anderson, 1970)*

#### Space colonization · `space-colonization`

Humans settling other worlds, orbital habitats or generation ships.

- **Includes:** Colonies, terraforming, generation ships, life on Mars or in the asteroids.
- **Examples:** *The Martian Chronicles (Ray Bradbury, 1950)*; *Red Mars (Kim Stanley Robinson, 1992)*

#### Alien contact · `alien-contact`

Encounter with non-human intelligence, where understanding, communication or coexistence is at stake.

- **Includes:** First contact, alien visitors, life among aliens, signals from elsewhere.
- **Excludes:** Arrivals framed as conquest and war (use alien-invasion); intelligent species native to Earth (use terrestrial-intelligence).
- **Examples:** *Solaris (Stanisław Lem, 1961)*; *Story of Your Life (Ted Chiang, 1998)*

#### Alien invasion · `alien-invasion`

Non-human beings arriving to conquer, replace or destroy.

- **Includes:** Open invasion, infiltration, replacement of humans.
- **Excludes:** Intelligent species native to Earth (use terrestrial-intelligence).
- **Examples:** *The War of the Worlds (H. G. Wells, 1897)*; *The Puppet Masters (Robert A. Heinlein, 1951)*

#### Interstellar civilization · `interstellar-civilization`

Societies that span many worlds, as the frame of the story.

- **Includes:** Galactic empires, federations, interstellar trade and politics.
- **Examples:** *Foundation (Isaac Asimov, 1951)*; *Consider Phlebas (Iain M. Banks, 1987)*

#### Artifacts and megastructures · `artifacts-megastructures`

Vast constructed objects, or the traces of unknown or vanished makers, alien or not.

- **Includes:** Megastructures, derelict ships, relics of lost civilizations, zones left behind by visitors.
- **Examples:** *Ringworld (Larry Niven, 1970)*; *Rendezvous with Rama (Arthur C. Clarke, 1973)*

#### Alien worlds · `alien-worlds`

Imagined planets, their environments and their life, explored as objects of speculation.

- **Includes:** Planetary romance, xenobiology, the ecology of another world; invented secondary worlds with no place in our space or time, explored as objects of speculation with their species and ecology.
- **Excludes:** Encounters with an alien intelligence (use alien-contact; code both when both matter).
- **Examples:** *Somnium (Johannes Kepler, 1634)*; *Mission of Gravity (Hal Clement, 1953)*

### Time, reality and physics

#### Time travel · `time-travel`

Movement through time, or communication across it.

- **Includes:** Time machines, involuntary displacement in time, messages to the past, time loops, devices that show the future or the past; the long sleep or suspended animation that carries a sleeper into the future.
- **Examples:** *The Time Machine (H. G. Wells, 1895)*; *Kindred (Octavia E. Butler, 1979)*

#### Alternate history · `alternate-history`

History that diverged from ours at some point of change.

- **Includes:** Counterfactual versions of a historical period even without a stated point of divergence, when no crossing between worlds is involved.
- **Examples:** *The Man in the High Castle (Philip K. Dick, 1962)*; *The Years of Rice and Salt (Kim Stanley Robinson, 2002)*

#### Parallel worlds and dimensions · `parallel-worlds`

Other universes, dimensions or versions of reality that coexist with ours.

- **Includes:** Multiverses, higher dimensions, crossings between worlds.
- **Excludes:** A single divergent history with no crossing (use alternate-history).
- **Examples:** *Flatland (Edwin A. Abbott, 1884)*; *The Space Between Worlds (Micaiah Johnson, 2020)*

#### Deep time and the far future · `deep-time`

Settings in the very far future or across vast spans of time.

- **Includes:** Dying earths, the end of humanity or of the universe, histories spanning millions of years.
- **Examples:** *Last and First Men (Olaf Stapledon, 1930)*; *The Dying Earth (Jack Vance, 1950)*

#### New physics and cosmic phenomena · `new-physics`

Invented or extreme physics, astronomical events or cosmic scenarios that drive the story.

- **Includes:** Altered physical laws, impossible materials, extreme planets and stars.
- **Excludes:** Cosmic events whose role is to destroy (use natural-catastrophe).
- **Examples:** *Nightfall (Isaac Asimov, 1941)*; *The Three-Body Problem (Liu Cixin, 2006)*

### Social orders and conflict

#### Alternative society · `alternative-society`

An imagined social, political or economic order presented as the world of the story.

- **Includes:** Utopias, dystopias, future states, societies built on one changed rule, invented cultures as thought experiments.
- **Examples:** *Looking Backward (Edward Bellamy, 1888)*; *Nineteen Eighty-Four (George Orwell, 1949)*

#### Social engineering · `social-engineering`

Technologies or sciences for predicting, shaping or controlling people and societies.

- **Includes:** Surveillance, conditioning, mind control, eugenic policy, engineered drugs, sciences that forecast and steer history (such as psychohistory); technologies that shape emotion and mood, imposed or chosen.
- **Excludes:** The society itself (use alternative-society; code both when both matter).
- **Examples:** *We (Yevgeny Zamyatin, 1924)*; *A Clockwork Orange (Anthony Burgess, 1962)*

#### Future war · `future-war`

The war of the future and its weapons as a central speculative element.

- **Includes:** Super-weapons, future wars between nations, interstellar war.
- **Excludes:** Nuclear war and its aftermath (use nuclear-catastrophe); alien conquest (use alien-invasion).
- **Examples:** *The War in the Air (H. G. Wells, 1908)*; *The Forever War (Joe Haldeman, 1974)*

### Catastrophe and collapse

#### Natural and cosmic catastrophe · `natural-catastrophe`

Disaster from nature or the cosmos.

- **Includes:** Comets, floods, poison clouds, a changing sun, new ice ages.
- **Excludes:** Disasters caused by human technology (use nuclear-catastrophe, climate-change or ecological-crisis); disease (use pandemic).
- **Examples:** *The Purple Cloud (M. P. Shiel, 1901)*; *The Drowned World (J. G. Ballard, 1962)*

#### Nuclear catastrophe · `nuclear-catastrophe`

Atomic war, weapons or accidents, and their aftermath.

- **Examples:** *On the Beach (Nevil Shute, 1957)*; *A Canticle for Leibowitz (Walter M. Miller Jr., 1959)*

#### Climate change · `climate-change`

Human-caused change in the planet's climate, and its consequences.

- **Includes:** The responses to it as well: mitigation, adaptation, geoengineering, climate politics.
- **Excludes:** Climate changed by natural causes (use natural-catastrophe).
- **Examples:** *The Water Knife (Paolo Bacigalupi, 2015)*; *The Ministry for the Future (Kim Stanley Robinson, 2020)*

#### Ecological crisis · `ecological-crisis`

Human damage to the environment other than climate change.

- **Includes:** Pollution, overpopulation, exhausted resources, mass extinction.
- **Examples:** *Make Room! Make Room! (Harry Harrison, 1966)*; *The Sheep Look Up (John Brunner, 1972)*

#### Pandemic · `pandemic`

Disease spreading through a population, natural or engineered.

- **Examples:** *The Last Man (Mary Shelley, 1826)*; *Station Eleven (Emily St. John Mandel, 2014)*

#### After the collapse · `post-collapse`

Life after the fall of civilization, whatever caused it.

- **Includes:** Survival, rebuilding, new societies among the ruins. Code the cause as well when the work shows it.
- **Examples:** *Earth Abides (George R. Stewart, 1949)*; *The Road (Cormac McCarthy, 2006)*

### Other speculative elements

#### Psychic powers · `psi-powers`

Mental or innate powers presented as natural or scientific.

- **Includes:** Telepathy, precognition, telekinesis, inborn powers over matter or energy.
- **Excludes:** Minds merged into one (use collective-minds).
- **Examples:** *Slan (A. E. van Vogt, 1940)*; *The Midwich Cuckoos (John Wyndham, 1957)*

#### Unexplored Earth · `unexplored-earth`

Uncharted or hidden regions of the Earth, explored as speculative territory.

- **Includes:** Ocean depths, polar wastes, the interior of the Earth, lost lands, hidden civilizations, surviving prehistoric worlds.
- **Examples:** *Journey to the Center of the Earth (Jules Verne, 1864)*; *The Lost World (Arthur Conan Doyle, 1912)*

#### Environmental engineering · `environmental-engineering`

Technologies that harness energy or reshape the environment and weather on purpose.

- **Includes:** Solar and other new energy, weather control, large-scale engineering of the Earth itself.
- **Excludes:** Remaking other worlds (use space-colonization); responses to climate change (use climate-change).
- **Examples:** *Sultana's Dream (Rokeya Sakhawat Hossain, 1905)*; *Ralph 124C 41+ (Hugo Gernsback, 1911)*

#### Extraordinary invention · `extraordinary-invention`

A single remarkable invention that drives the story.

- **Includes:** Invisibility, flying machines or submarines ahead of their time, death rays.
- **Excludes:** Use only for an invention no specific code covers. It may sit next to codes for other speculative elements of the work, never as a second code for the same element; Science as an institution or a programme of many inventions (use organized-science).
- **Examples:** *Robur the Conqueror (Jules Verne, 1886)*; *The Invisible Man (H. G. Wells, 1897)*

#### Organized science · `organized-science`

Science itself imagined as the speculative element: research institutions, programmes of discovery and invention, and the scientists who run them, when the work invents them rather than merely using them as background.

- **Includes:** Academies and colleges of research, catalogues of anticipated inventions, the projector or mad scientist as a type, a society remade by science as a whole.
- **Excludes:** A single invention that drives the story (use extraordinary-invention or the specific code); the ethics of research (use the question scientific-responsibility).
- **Examples:** *New Atlantis (Francis Bacon, 1626)*; *Gulliver's Travels (Jonathan Swift, 1726)*

## Question codes: what the work discusses (44)

A question code names what the speculation is used to explore: a human, social or philosophical question the work takes up.

### Self and mind

#### Identity · `identity`

What makes someone a particular self, and the same self over time.

- **Includes:** Doubles, divided selves, continuity of the self, multiple bodies or copies.
- **Excludes:** Collective belonging to a nation, people or faith (use nation-nationalism, displacement-exile, race-racism or religion-faith); the nature of humankind (use human-nature).
- **Examples:** *Strange Case of Dr Jekyll and Mr Hyde (Robert Louis Stevenson, 1886)*; *Ancillary Justice (Ann Leckie, 2013)*

#### Consciousness · `consciousness`

What awareness is, and who or what has it.

- **Examples:** *Blindsight (Peter Watts, 2006)*; *Klara and the Sun (Kazuo Ishiguro, 2021)*

#### Memory · `memory`

How memory makes and unmakes people and societies.

- **Includes:** Erased or implanted memories, collective memory, remembrance and forgetting.
- **Examples:** *We Can Remember It for You Wholesale (Philip K. Dick, 1966)*; *The Giver (Lois Lowry, 1993)*

#### Mortality · `mortality`

Death, finitude, and what to make of them.

- **Examples:** *The Last Man (Mary Shelley, 1826)*; *Never Let Me Go (Kazuo Ishiguro, 2005)*

#### Embodiment · `embodiment`

Living in a body: bodily autonomy, disability, transformation, the body as a site of control.

- **Includes:** Physical and cognitive or intellectual disability alike.
- **Examples:** *The Ship Who Sang (Anne McCaffrey, 1969)*; *Dawn (Octavia E. Butler, 1987)*

#### Personhood · `personhood`

Where the line between human and non-human runs, and who counts as a person.

- **Excludes:** The nature and worth of humankind as such (use human-nature).
- **Examples:** *Frankenstein (Mary Shelley, 1818)*; *Do Androids Dream of Electric Sheep? (Philip K. Dick, 1968)*

#### Human nature · `human-nature`

What humans are by nature: rational, corrupt or perfectible; the beast within, and good and evil in the species.

- **Includes:** Misanthropy and human pride, moral evil, the morally divided self, humankind judged from a non-human vantage.
- **Excludes:** Who counts as a person (use personhood); what makes a particular self (use identity).
- **Examples:** *Gulliver's Travels (Jonathan Swift, 1726)*; *Strange Case of Dr Jekyll and Mr Hyde (Robert Louis Stevenson, 1886)*

### Encounter and otherness

#### Otherness · `otherness`

Facing the radically different: fear, prejudice, understanding or kinship.

- **Examples:** *Solaris (Stanisław Lem, 1961)*; *The Left Hand of Darkness (Ursula K. Le Guin, 1969)*

#### Language and communication · `language-communication`

How language shapes thought, and whether different minds can communicate at all.

- **Examples:** *Babel-17 (Samuel R. Delany, 1966)*; *Story of Your Life (Ted Chiang, 1998)*

#### Empathy · `empathy`

The capacity to feel for others, its limits, and what tests it.

- **Examples:** *Do Androids Dream of Electric Sheep? (Philip K. Dick, 1968)*; *Speaker for the Dead (Orson Scott Card, 1986)*

### Power and society

#### State power · `state-power`

Concentrated political power and its abuse.

- **Includes:** Totalitarianism, authoritarian states, theocracies, police states; bureaucracy and administrative indifference to individuals.
- **Examples:** *Nineteen Eighty-Four (George Orwell, 1949)*; *The Handmaid's Tale (Margaret Atwood, 1985)*

#### Freedom and control · `freedom-control`

The freedom of the individual against conditioning, surveillance, censorship or social pressure.

- **Includes:** Totalizing ideologies and systems of thought that reorder how people see the world.
- **Excludes:** The structure of the state itself (use state-power; code both when both matter).
- **Examples:** *Fahrenheit 451 (Ray Bradbury, 1953)*; *A Clockwork Orange (Anthony Burgess, 1962)*

#### Resistance and revolution · `resistance-revolution`

Rebellion and revolution, and how change against power happens.

- **Examples:** *The Iron Heel (Jack London, 1908)*; *The Star Fraction (Ken MacLeod, 1995)*

#### Inequality and class · `inequality-class`

Class division, exploitation, and unequal access to the future.

- **Examples:** *The Time Machine (H. G. Wells, 1895)*; *High-Rise (J. G. Ballard, 1975)*

#### Corporate power · `corporate-power`

Markets, corporations and commodification as the forces that rule lives.

- **Examples:** *The Space Merchants (Frederik Pohl and C. M. Kornbluth, 1952)*; *Neuromancer (William Gibson, 1984)*

#### Colonialism and empire · `colonialism-empire`

Conquest, empire and colonial domination, of other peoples or of other worlds.

- **Examples:** *Dune (Frank Herbert, 1965)*; *The Word for World Is Forest (Ursula K. Le Guin, 1972)*

#### War and violence · `war-violence`

War, militarism, and the ethics of violence.

- **Examples:** *Starship Troopers (Robert A. Heinlein, 1959)*; *The Forever War (Joe Haldeman, 1974)*

#### Justice and vengeance · `justice-vengeance`

Crime, guilt, punishment and revenge: who is to blame, and what justice demands.

- **Examples:** *The Stars My Destination (Alfred Bester, 1956)*; *Frankenstein in Baghdad (Ahmed Saadawi, 2013)*

#### Media and consumerism · `media-consumerism`

Mass media, spectacle, advertising and consumer culture.

- **Includes:** Philistinism: petty-bourgeois taste, mores and conformity.
- **Examples:** *Feed (M. T. Anderson, 2002)*; *The Hunger Games (Suzanne Collins, 2008)*

#### The good society · `good-society`

What a good society would be: utopian designs, their costs, and their critics.

- **Includes:** The city and its architecture as the form of a social order.
- **Examples:** *Herland (Charlotte Perkins Gilman, 1915)*; *The Dispossessed (Ursula K. Le Guin, 1974)*

#### Collective response · `collective-response`

How societies organize and govern a collective response to a crisis: institutions, cooperation, policy.

- **Includes:** Public trust in science and expertise, when a warning contradicts what people see.
- **Excludes:** The abuse of concentrated power (use state-power); designs for an ideal society (use good-society).
- **Examples:** *Japan Sinks (Sakyō Komatsu, 1973)*; *The Ministry for the Future (Kim Stanley Robinson, 2020)*

#### Alienation · `alienation`

Isolation, and the loss of connection or meaning in modern and technological life.

- **Examples:** *The Machine Stops (E. M. Forster, 1909)*; *The Drowned World (J. G. Ballard, 1962)*

#### Labour and automation · `labor-automation`

Work and labour, and what becomes of them and of workers when machines do the work.

- **Examples:** *R.U.R. (Karel Čapek, 1920)*; *Player Piano (Kurt Vonnegut, 1952)*

#### Heroism and leadership · `heroism-leadership`

Heroes, messiahs and charismatic leaders, and what following them costs.

- **Includes:** The cult of the hero, messianic figures, the responsibility of leaders and of their followers.
- **Excludes:** The power of a state as such (use state-power); faith and religious institutions (use religion-faith; code both when both matter).
- **Examples:** *Dune Messiah (Frank Herbert, 1969)*; *Lord of Light (Roger Zelazny, 1967)*

### Identity and belonging

#### Gender and sexuality · `gender-sexuality`

Gender roles and sexuality, and how they are constructed.

- **Examples:** *The Left Hand of Darkness (Ursula K. Le Guin, 1969)*; *The Female Man (Joanna Russ, 1975)*

#### Race and racism · `race-racism`

Race, racism and racial hierarchies, including allegories of them.

- **Includes:** Works that criticise racial hierarchies and works that endorse them: the code records the question, not the work's answer.
- **Examples:** *O Presidente Negro (Monteiro Lobato, 1926)*; *Kindred (Octavia E. Butler, 1979)*

#### Religion and faith · `religion-faith`

Faith, religion, the sacred, and religious institutions.

- **Examples:** *A Canticle for Leibowitz (Walter M. Miller Jr., 1959)*; *The Sparrow (Mary Doria Russell, 1996)*

#### Family and reproduction · `family-reproduction`

Parenthood, reproduction, kinship and the family.

- **Excludes:** Childhood and coming of age as such (use childhood-youth).
- **Examples:** *The Handmaid's Tale (Margaret Atwood, 1985)*; *The Children of Men (P. D. James, 1992)*

#### Love and desire · `love-desire`

Romantic love, desire and intimacy, and what the speculative premise does to them.

- **Examples:** *The Invention of Morel (Adolfo Bioy Casares, 1940)*; *Solaris (Stanisław Lem, 1961)*

#### Displacement and exile · `displacement-exile`

Homeland, exile, migration, refugees and diaspora: belonging to a place, and losing it.

- **Examples:** *Aniara (Harry Martinson, 1956)*; *Japan Sinks (Sakyō Komatsu, 1973)*

#### Nation and nationalism · `nation-nationalism`

Nationhood, national character and national rivalry: patriotism, nationalism and national decline.

- **Includes:** Invasion fears and national unpreparedness, national self-criticism, satire of a nation's supposed character.
- **Excludes:** Conquest and rule of other peoples (use colonialism-empire); the war itself (use war-violence; code both when both matter).
- **Examples:** *The Battle of Dorking (George Tomkyns Chesney, 1871)*; *Cat Country (Lao She, 1932)*

#### Childhood and youth · `childhood-youth`

Childhood, adolescence and coming of age, and what the speculative premise does to them.

- **Includes:** Education and upbringing, the use and exploitation of children, the passage to adulthood.
- **Excludes:** Parenthood, kinship and the family as such (use family-reproduction).
- **Examples:** *Ender's Game (Orson Scott Card, 1985)*; *The Hunger Games (Suzanne Collins, 2008)*

### Knowledge, culture and progress

#### Scientific responsibility · `scientific-responsibility`

The ethics of research and invention: what makers and scientists owe for what their work does.

- **Includes:** Creators facing what their research or invention has done; experiments on living beings; the choice to pursue or withhold a discovery; the safeguards and rules built into created beings, and how they fail (machine ethics).
- **Excludes:** General faith in or fear of technology (use technology-progress); science misused by states or markets (use state-power or corporate-power).
- **Examples:** *Frankenstein (Mary Shelley, 1818)*; *Cat's Cradle (Kurt Vonnegut, 1963)*

#### Limits of knowledge · `limits-of-knowledge`

What cannot be known or understood: an unknowable universe, the failures of science.

- **Examples:** *Solaris (Stanisław Lem, 1961)*; *Roadside Picnic (Arkady and Boris Strugatsky, 1972)*

#### Reality and illusion · `reality-illusion`

What is real, and how anyone can tell: illusion, simulation, unreliable perception.

- **Includes:** Lies, hoaxes and unreliable accounts: whether testimony and travellers' tales can be believed.
- **Examples:** *The Invention of Morel (Adolfo Bioy Casares, 1940)*; *Ubik (Philip K. Dick, 1969)*

#### Technology and progress · `technology-progress`

Faith in progress and its critique: whether technology, science or social and moral reform make human life better.

- **Includes:** The idea of progress in general, technological, moral or social.
- **Examples:** *The Machine Stops (E. M. Forster, 1909)*; *Ralph 124C 41+ (Hugo Gernsback, 1911)*

#### Determinism and free will · `determinism-free-will`

Fate, prediction and choice: whether the future can be known, or changed.

- **Examples:** *Foundation (Isaac Asimov, 1951)*; *The Minority Report (Philip K. Dick, 1956)*

#### Cosmic meaning · `cosmic-meaning`

Humanity's place and meaning in a vast or indifferent universe.

- **Examples:** *Star Maker (Olaf Stapledon, 1937)*; *The Nine Billion Names of God (Arthur C. Clarke, 1953)*

#### Discovery and wonder · `discovery-wonder`

The pursuit and the wonder of discovery: exploration, and scientific inquiry for its own sake.

- **Excludes:** What cannot be known (use limits-of-knowledge).
- **Examples:** *Twenty Thousand Leagues Under the Seas (Jules Verne, 1869)*; *Rendezvous with Rama (Arthur C. Clarke, 1973)*

#### Art and culture · `art-culture`

Art, storytelling and culture: what stories, books and art do, and what becomes of them.

- **Includes:** Authorship, storytelling about stories, metafiction, the survival or destruction of art and books; myth and legend, and their retelling through a speculative frame.
- **Examples:** *Fahrenheit 451 (Ray Bradbury, 1953)*; *Station Eleven (Emily St. John Mandel, 2014)*

### World, survival and the long view

#### Ecology and nature · `ecology-nature`

Humanity's relationship with nature and ecosystems.

- **Examples:** *Dune (Frank Herbert, 1965)*; *Annihilation (Jeff VanderMeer, 2014)*

#### Survival · `survival`

Staying alive against hostile environments, scarcity or catastrophe.

- **Examples:** *The Cold Equations (Tom Godwin, 1954)*; *The Martian (Andy Weir, 2011)*

#### Evolution and transcendence · `evolution-transcendence`

The evolution of humanity or of life, past or future: origins and survivals, degeneration, successors, transcendence, the posthuman.

- **Includes:** Humanity's evolutionary past and the antiquity of life, surviving prehistoric species and missing links, reversion and degeneration.
- **Examples:** *Last and First Men (Olaf Stapledon, 1930)*; *Childhood's End (Arthur C. Clarke, 1953)*

#### History and civilization · `history-civilization`

The course of history, and the rise and fall of civilizations.

- **Examples:** *Foundation (Isaac Asimov, 1951)*; *A Canticle for Leibowitz (Walter M. Miller Jr., 1959)*
