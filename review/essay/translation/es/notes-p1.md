# Notes: Spanish translation, parts 1 to 3

Parts: Introduction (`introduction.md`), Before the name (`before-the-name.md`), Foundations
(`foundations.md`).

## Searches and quotations

- No web search was made. These parts name no work outside the corpus in italics and quote no
  work, so rules 6 and 8 had nothing to search.
- No quotation was translated. The only quotation marks are around “ciencia ficción” in the
  Introduction, a use of the term, not a quotation.

## Titles

- Every work link's label is the `es` title of `review/essay/translation/titles.json`, exactly as it
  stands, also where the English uses a short form:
  - `the-states-and-empires-of-the-moon`: “El otro mundo o Los estados e imperios de la Luna” for the
    English “The Other World”;
  - `caesars-column`: “Caesar's Column: A Story of the Twentieth Century”;
  - `the-battle-of-dorking`: “The Battle of Dorking: Reminiscences of a Volunteer”;
  - `frankenstein`: “Frankenstein o el moderno Prometeo”;
  - `rur`: “R.U.R. (Robots Universales Rossum)”.
- Italic titles without a link take the same index's `es` title, in italics:
  - *Utopía*, *La máquina del tiempo*, *Erewhon*;
  - the list of six in the cautions paragraph: *Relatos verídicos*, *Utopía*, *Nueva Atlántida*,
    *The Man in the Moone*, *El otro mundo o Los estados e imperios de la Luna*, *Viajes de
    Gulliver*; the long form of Cyrano's title is kept there too, though a short *El otro mundo*
    would read more easily, since the rule asks for the index's title as it stands;
  - the creature lineage's caption: *Frankenstein o el moderno Prometeo*.
- Grainville's work shows its French title, *Le Dernier Homme*, so the sentence “un título que Mary
  Shelley [...] puede haber tomado de ella” relies on the reader seeing that it means *El último
  hombre*, Shelley's title in the next part. Left as the English has it, with no gloss added.

## Names from the data and the glossary

- People: Luciano de Samósata (Luciano) and Tomás Moro (Moro) from `data/authors.json`
  (`nameIn.es`). Everyone else keeps the essay's spelling: Jules Verne, Yevgeny Zamyatin, Nikolai
  Chernyshevsky, Alexander Bogdanov, Halide Edib, Tommaso Campanella, “los Strugatsky” for “the
  Strugatskys”. Historical figures not on the map in their usual Spanish forms: Heródoto, Erasmo,
  Copérnico, Luis XV.
- Eras: the heading “Foundations” is “Fundaciones”, the first word of the era's `name.es`
  (“Fundaciones: de Frankenstein a Verne y Wells”). Doubt: “Fundaciones” reads first as
  institutions in Spanish; “Fundamentos” or “Los cimientos” would be plainer, but the data's word
  was kept. “Before the name” is not an era name; translated as “Antes del nombre”.
- Doubt: “from the precursors who had no name for what they wrote” is rendered “desde los
  precursores que no tenían nombre para lo que escribían”, masculine, because the English means the
  writers; the era's `name.es` is “Precursoras”, feminine, for the works, which could not “write”.
- Movement: “The scientific romance” is “El *scientific romance*”, from `data/eras.json` and the
  glossary, which italicize it. The English has no italics there; the data's form was preferred.
- Lineages, from `data/lineages.json` (`title.es`): “Viajes al espacio” and “La criatura y su
  creador” in the captions; in the Introduction, lower case inside the sentence: “la criatura y su
  creador, el Estado total, el fin del mundo y después, el primer contacto”. The article “el” is
  added before “primer contacto” so that the list reads evenly; the first-contact lineage is “el
  linaje del primer contacto”.
- Codes, from `data/codebook.json`, lower case: tecnología y progreso, la buena sociedad, sociedad
  alternativa, nación y nacionalismo, guerra futura, identidad, viaje espacial. Where the English
  does not use a code's label it is translated, not replaced by the label:
  - “the sense of discovery” is “el sentido del descubrimiento”, not “descubrimiento y asombro”;
  - “race and empire among their questions” is “la raza y el imperio entre sus cuestiones”;
  - “what makes someone a person” is “lo que hace de alguien una persona”;
  - “More the first with a new society” is “Moro, la primera con una sociedad nueva”.
- The codebook group in the theme-river caption: “the group of knowledge” is “el grupo del
  conocimiento”, kept as short as the English; the group's full name is “Conocimiento, cultura y
  progreso”.
- Subgenre: “the extraordinary voyage” is “el viaje extraordinario”.
- Screens (`SCREEN_INFO`): río de temas, Anticipación × reacción, catálogo.
- Stance: the scales as “de la distopía a la utopía”, “de la alarma al entusiasmo”, “del fatalismo a
  la esperanza”; “horizon” is “horizonte”; “ambivalent” is “ambivalente”. Since the revision of the
  English (`changes-1.md`), the stance is never a judgement: “show dark societies” is “mostrar
  sociedades sombrías”, “regard its novum favourably / with alarm” is “ver su novum favorablemente /
  con alarma”. Since `changes-4.md` the text says positive and negative rather than the scale:
  “portray its society positively / wholly negatively” is “retratar su sociedad de forma positiva /
  enteramente negativa”, “negative endings” is “finales negativos”; only the evolution beside the
  “alternative society” figure keeps “del lado utópico / distópico”.
- “core works” are “obras del núcleo”; “record” is “ficha” (but “a record of the present”, in the
  general sense, is “un registro del presente”); “event” is “acontecimiento”, as on the screens.
- “nova” is kept twice (“sus nova”, “uno de sus nova”), because the English uses the plural there.

## Names and terms from the works

Taken from the Spanish records already translated (`review/translation/es/works/`), with the
source those records give:

- “la Casa de Salomón” (*Nueva Atlántida*): confirmed in that record against the Porrúa edition
  (México, 1985), as cited on meer.com.
- “el único capitalista” (*Mirando atrás*): confirmed in that record against the Spanish
  translation on Wikisource (*Mirando atrás desde 2000 a 1887*, chapter 5).
- “Gun-Club” (*De la Tierra a la Luna*): the Alianza edition's chapter title “El Gun-Club”, per
  that record. The record notes that the c6 relation text writes “Gun Club”.
- “una Ley recitada” (*La isla del doctor Moreau*): “Ley”, as in that record, which follows the
  Alianza translation (Catalina Martínez Muñoz) for “los Recitadores de la Ley”.
- “su Cuadrado” (*Planilandia*): confirmed by a search in that record.
- Not confirmed in a published translation, used as the earlier records use them: “selenitas”;
  “la isla volante de Laputa”, “la Academia de Lagado”, “proyectistas”; “el Estado Único” and
  “una Tabla” (the record of *Nosotros* writes “la Tabla de las Horas”); “los tasmanos”;
  “superintendente” (Twain's Yankee); “el capitán Nemo”; “las Tres Leyes” (Asimov, as in the
  content files c4, c6 and c7).

## Other choices

- “a peddler of nonsense” is “vendedor de disparates”; the record of *Utopía* has “repartidor de
  disparates” for the different English “dispenser of nonsense”. “No-place” is “Ningún Lugar”.
- “stops being somewhere else and becomes somewhen”: Spanish has no word for “somewhen”, so “deja
  de estar en otra parte y pasa a estar en otro tiempo”.
- “the long sleep” is “el largo letargo”, as in the record of *El año 2440*, since “sueño” also
  means dream (and *El sueño* is Kepler's title two paragraphs later).
- “turned the voyage into romance” is “convirtieron el viaje en relato novelesco”: a Spanish
  “romance” reads as a love affair or a ballad.
- “a complacent Britain” is “una Gran Bretaña autocomplaciente”; “complaciente” is a false friend.
- “the brutal stranger he protects” is “el desconocido brutal al que protege”, to keep “extraño”
  apart from the title *El extraño caso*.
- “close reading” is “la lectura atenta”; “Every chart in the text is live” is “Todos los gráficos
  del texto son interactivos”; “the books the awards shortlisted” is “los libros que los premios
  eligieron como finalistas”; “the median lead” is “la antelación mediana”.
- “Vonnegut, at one remove, said his first novel did too” is “Vonnegut dijo que su primera novela
  también, de forma indirecta”, with the hedge moved to the end of the clause so that it qualifies
  the borrowing, as in the English.
- “a creature stitched together in Baghdad” is “una criatura cosida a retazos en Bagdad”.
- “Japanese political fiction” is “la ficción política japonesa”; “the influenza of 1918” is “la
  gripe de 1918”; “computer” is “computadora”; “the Civil War” is “la guerra de Secesión”.
- “Lucian's A True Story [...], written around the year 160” is “[Relatos verídicos], que Luciano de
  Samósata escribió hacia el año 160”, to avoid a participle agreeing with a plural title. Elsewhere
  participles after a title are feminine, agreeing with “obra” (“escrita”, “modelada”,
  “enmarcada”).
- “Its answers set the pattern of a lineage” is “Sus respuestas marcan la pauta de un linaje”, as
  open as the English about whose answers they are.

## Revision 7 (changes-6.md)

- Before the name: “rechazando una de sus costumbres” became “donde un isleño rechaza la costumbre
  de una “república fingida” en la que los novios se ven desnudos antes de casarse”.
- “república fingida” is my own translation of Bacon's “feigned commonwealth”: no Spanish edition
  with the passage was found (see the searches below).
- Doubt: “república imaginaria” would read more plainly; “fingida” keeps Bacon's sense of an
  invented state and the closeness to the quoted English.
- “couples see each other naked before they marry” is “los novios se ven desnudos antes de casarse”;
  “las parejas se ven desnudas” could read as being seen by others.
- “an islander” is “un isleño”.
- Foundations, first paragraph: the “desde ... hasta” list became its own sentence of four clauses
  joined by semicolons, since each title is followed by “, de <autor>,”; commas alone made a chain.
- “carves its made beings out of animals” is “talla sus seres fabricados a partir de animales”;
  “binds them with laws” is “los ata con leyes”: the verbs of the Moreau paragraph (“talla
  animales”, “los ata con una Ley recitada”), which the English also repeats (carves, binds).
- “made beings” is “seres fabricados”, as in the creature lineage's caption (“el ser fabricado”).
- “makes them workers for industry” is “los convierte en trabajadores para la industria”.
- “forbid them to harm a human” is “les prohíben hacer daño a un ser humano”, the usual Spanish
  wording of Asimov's First Law; not checked against an edition.
- “stitches one together from the dead of bombings” is “cose uno a retazos con los muertos de los
  atentados con bomba”: “cosida a retazos” from an earlier round, “los muertos de los atentados con
  bomba” from `the-global-turn.md` and the work's record (“víctimas de atentados”).
- “until they rise and wipe out humanity” is “hasta que se alzan y exterminan a la humanidad”, after
  the record of *R.U.R. (Robots Universales Rossum)* (“se alzan contra sus creadores y los
  exterminan”); the clause on the Three Laws of *Yo, robot* was dropped, as in the English.
- Labels: `rur` keeps the full index label “R.U.R. (Robots Universales Rossum)” and `frankenstein`
  the short “Frankenstein”, as both already stand in the file.
- Only the changed passages were rewrapped; the line after the new Frankenstein sentence was
  rewrapped too, to stay near 100 columns.
- Search 1, `Bacon "Nueva Atlántida" "desnudos" "antes de" casarse república libro "uno de
  vuestros"`: no snippet with the passage; two Spanish PDFs it returned were opened and searched.
- Both PDFs carry the same abridged translation (Biblioteca Upasika, “Utopías Espirituales”; and
  eBooket), which has no trace of the passage (no “desnudos” in that sense, no pools of Adam and
  Eve): https://www.eruizf.com/masonico/ritos/rosacruz/autores/varios/francis_bacon_la_nueva_atlantida.pdf
  and https://www.epedagogia.com.br/materialbibliotecaonine/1906La-Nueva-Atlantida.pdf
- Search 2, `"Nueva Atlántida" Bacon "estanques de Adán y Eva"`: only English sources.
- Search 3, `Bacon Nueva Atlántida Joabin "república" "verse desnudos" matrimonio`: no Spanish
  rendering of the passage.

## Revision 9 (changes-8.md)

- Every paragraph the English split was split the same way; no two English sentences were joined.
- Introduction: “Both come from a list of 82 codes” is “Ambos proceden de una lista de 82
  códigos”, masculine because it covers the *novum* and the questions.
- Introduction: the comma in “y, como todas las obras” was dropped; the English has none (“and
  since every work”).
- Before the name: “The book builds its island” is “El libro construye su isla”.
- Before the name: “try him for teaching” was “lo juzgan por enseñar”; now “lo procesan por
  enseñar”, to keep “juzgar” out of the essay, even in its legal sense.
- Doubt: “lo someten a juicio” would also work, but “juicio” is already in that sentence.
- Gulliver's sources take their wording from the es descriptions in `data/relations.json`:
  - “the deadpan first-person travel lie” is “la mentira de viajero contada en primera persona y
    con seriedad impasible”;
  - “may owe hints for its flying island” is “puede deber [...] ideas para su isla volante”;
  - “estranged from his own kind” is “alejado de los de su especie”;
  - “the rational commonwealth” is “la república racional”.
- “the satire of New Atlantis seen above” is “la sátira de [Nueva Atlántida] vista más arriba”.
- “Its fourth” is “El cuarto”, elliptical as in the English, after “Su tercer viaje”.
- “reasoning horses” is “caballos que razonan”, as in the work's discussion text.
- The `map:essay/who-answered-whom` link keeps the Introduction's label “Quién respondió a quién”.
- *La ciudad del sol*: “seven rings named after the planets” is “siete círculos que llevan el
  nombre de los planetas”, from the work's record.
- *La ciudad del sol*: “officials match couples by eugenic rules” is “los funcionarios fijan las
  uniones según reglas eugenésicas”, from the work's record.
- “wholly positive on all three counts” is “enteramente positivas en los tres aspectos”, as in
  Foundations.
- “the Enlightenment” is “la Ilustración”.
- The four Enlightenment titles followed by “in Polish”, “in Russian”, “in Danish” and “in French”
  now read “escrita en polaco por <autor>” and so on.
- That form replaces the pair “, de <autor>, en polaco,” with one clause and keeps the English
  count of commas; the participle is feminine, agreeing with “obra”, as in earlier rounds.
- Terms from the work records:
  - “un noble náufrago” and “es reeducado” (*Mikołaja Doświadczyńskiego przypadki*);
  - “un cajón provisto de alas de águila” and “guiado solo por la ley natural” (*The Newest
    Voyage*);
  - “los papeles de los sexos están invertidos” and “uno de los primeros viajes al futuro de la
    ficción” (*Anno 7603*).
- Foundations: the comma after “En 1818” was dropped; the English has none (“In 1818 Mary
  Shelley's”).
- “(society, *novum* and ending)” keeps the parentheses: “(sociedad, *novum* y final)”.
- “and it holds” repeats the verb, as the English does: “y reúne”.
- “holds a world exposition in Shanghai” is “celebra una exposición universal en Shanghái”.
- Doubt: the record says only “exposición”; “universal” is the usual Spanish for a world's fair.
- “run on electricity” (*Altneuland*) and “its cars running on electricity” (*Ideal Village*) both
  use “funciona con electricidad”, from the records.
- “dreams a Korea” is “sueña con una Corea”.
- “a liberal Turkey of two parties” is “una Turquía liberal de dos partidos”; the record has
  “bipartidista”.
- “In [...] it is the equality of women and men” is “ese cambio es la igualdad entre mujeres y
  hombres”: a bare “es” would not say what “it” is.
- “inverts purdah” is “invierte el purdah”, in roman as in the record; “Ladyland” is kept.
- “three male visitors find their assumptions about women undone” is “tres visitantes varones ven
  derrumbarse sus supuestos sobre las mujeres”.
- The sentence on the other traditions in 1890 to 1909 is now its own paragraph; the comma after
  “De 1890 a 1909” was dropped, as in the English.
- “have evolved into two species” is “han evolucionado hasta formar dos especies”.
- “are by Wells” is “son de Wells”; “Before him” stays “Antes que él”, right after it.
- The changed paragraphs were rewrapped by script at 100 columns, keeping “20 %” and “H. G.” on one
  line.
