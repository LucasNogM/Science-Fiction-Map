# Metodología

<!-- The Spanish of docs/methodology.md, shown on the page's Methodology screen. Each section names the English section it translates and that English's hash; web/scripts/export-method.ts leaves out a section whose English has changed since. -->

**Índice**

<!-- toc -->
- [Introducción](#introducción)
- [Corpus](#corpus)
- [La ficha](#la-ficha)
- [El libro de códigos](#el-libro-de-códigos)
- [Fiabilidad](#fiabilidad)
- [Relaciones y linajes](#relaciones-y-linajes)
- [Contexto](#contexto)
- [Métricas](#métricas)
- [La muestra de control](#la-muestra-de-control)
- [Cubiertas e imágenes](#cubiertas-e-imágenes)
- [Limitaciones](#limitaciones)
- [Fuentes](#fuentes)
- [Cómo citar](#cómo-citar)
<!-- /toc -->

## Introducción
<!-- section: introduction · from: 5000ee65 -->

> **Antes de leer.** Este mapa se hizo con la ayuda de inteligencia artificial generativa y puede
> contener errores. No pretende faltar al respeto a ninguna persona, obra ni derecho. La
> investigación es puramente académica, sin fines comerciales.

El Mapa de la ciencia ficción traza cómo las preocupaciones de la ciencia ficción literaria
surgieron, se difundieron, cambiaron y se respondieron unas a otras, desde las precursoras hasta el
presente, a través de 935 obras, cada una descrita por una ficha estructurada. Plantea siete
preguntas:

1. **Temas.** ¿Cuándo aparece cada idea especulativa y cada cuestión, cuánto se difunde y cuándo se
   apaga?
2. **Postura.** ¿Dónde expresó la ciencia ficción miedo y dónde esperanza, por tema y por periodo?
3. **Puntos de inflexión.** ¿Qué obras cambiaron lo que vino después de ellas?
4. **Descendencia.** ¿Qué obras moldearon, respondieron o reescribieron, de forma demostrable, a qué
   otras?
5. **Anticipación y reacción.** ¿Qué imaginó el género antes de que ocurriera, y qué abordó solo
   después?
6. **Tradiciones.** ¿Cómo trataron las mismas ideas distintas tradiciones literarias?
7. **Canon y reconocimiento.** ¿En qué difiere el canon, tal como se ve hoy, de lo que se celebró
   en su momento?

Se responden de dos maneras, que se verifican mutuamente, ya que todo patrón remite a las obras que
hay detrás de él:

- las preguntas 1, 2, 3, 5, 6 y 7, con mediciones sobre fichas codificadas;
- la pregunta 4, con relaciones documentadas entre obras y linajes seleccionados por el curador.

Las partes del método encajan en orden:

- **Corpus:** seleccionado según dos criterios:
  - la pertenencia al campo;
  - la relevancia.
- **Ficha:** cada obra recibe una, con
  - su identidad;
  - sus puntuaciones de relevancia;
  - una codificación con un libro de códigos común:
    - aquello sobre lo que especula;
    - lo que plantea;
    - su postura en tres ejes;
  - textos breves;
  - una cubierta de la primera edición.
- **Relaciones y contexto:**
  - vínculos documentados entre obras;
  - linajes;
  - el contexto a la luz del cual se leen las obras:
    - eras;
    - movimientos;
    - tradiciones;
    - acontecimientos.
- **Métricas:**
  - calculadas a partir de las fichas;
  - comparadas con una muestra de control de finalistas de premios;
  - todo hallazgo principal, recalculado con variantes.

Los resultados se muestran en las pantallas de la página:

- la línea de tiempo;
- el panel de la obra;
- el catálogo;
- el río de temas;
- la postura;
- los linajes;
- anticipación × reacción;
- los vacíos;
- los tropos;
- las tradiciones;
- esta metodología.

Los datos son la fuente de verdad: la página solo los lee.

- Todo hecho tiene una fuente.
- Toda relación declara su evidencia.
- Toda ficha indica su confianza.
- El método se probó en un piloto de 30 obras antes de aplicarse al corpus.
- Toda regla que un programa puede verificar la impone un validador.

Las métricas son descriptivas: muestran patrones en este corpus, un canon construido según los
criterios que siguen, y no ponen a prueba ninguna hipótesis.

## Corpus
<!-- section: corpus · from: 3fa72cb1 -->

### El campo

#### Dentro del ámbito

La ciencia ficción literaria en cualquier lengua, desde las precursoras hasta 2026, en estas formas:

- novelas;
- novelas cortas;
- cuentos;
- colecciones de relatos;
- antologías;
- novelas de relatos;
- obras de teatro;
- poemas.

Fuera del ámbito, y contados solo como evidencia de alcance cuando una obra se adapta a ellos:

- cine;
- televisión;
- cómics;
- juegos.

#### Pertenencia al campo

Una obra pertenece al campo cuando su premisa se apoya en al menos un **novum**, término de Darko
Suvin para un elemento que se aparta de la realidad empírica del lector y que la obra presenta como
posible por medio de la ciencia, la tecnología o una extrapolación razonada, no de la magia o lo
sobrenatural. El novum no tiene por qué ser original: una ópera espacial que usa el viaje más
rápido que la luz como otras cien sigue teniendo uno.

Se excluyen:

- las obras con una premisa mágica o sobrenatural;
- las obras cuyo elemento especulativo es ornamental.

Nada de lo siguiente hace por sí solo de una obra un caso límite:

- un novum sin explicar que no se presenta como magia (*Parentesco*);
- un marco onírico (*El sueño de la sultana*);
- una sátira sostenida por un marco coherente de ciencia ficción (*El planeta de los simios*).

#### Obras de frontera

Las obras de frontera se incluyen y se marcan, cada una con uno de estos tipos y una nota, cuando la
ciencia ficción es uno de los varios marcos que la obra usa:

| Tipo | Se usa cuando | Ejemplo |
|---|---|---|
| Fantasía científica | Marco de ciencia ficción con elementos que se leen como magia | *La Tierra moribunda* |
| Ficción extraña (weird) | Ficción cósmica o extraña con un marco racional, no sobrenatural | *En las montañas de la locura* |
| Terror | Terror cuya amenaza tiene una base de ciencia ficción | *¿Quién anda ahí?* |
| Fabulación | Fábula literaria que toma prestados recursos de la ciencia ficción | *Las cosmicómicas* |
| Sátira | El elemento especulativo sirve a la sátira y a nada más | *Viajes de Gulliver* |
| Realismo mágico | Realismo mágico con un elemento de ciencia ficción | |
| Misterio | Una historia policial en un escenario de ciencia ficción, en la que domina el misterio | |
| Marco sobrenatural | Un recurso sobrenatural enmarca una especulación por lo demás científica | *El sueño* |
| Relato marco | La ciencia ficción es sobre todo una historia contada dentro de otra que no es de ciencia ficción | *La muerte de la autora* |
| Otro | Ninguno de los anteriores; la nota lo explica | |

### Relevancia

Cada obra recibe una puntuación de 0 a 3 en seis dimensiones de relevancia **global** y en su
posición en su **propia tradición**. Un 0 significa que no hay evidencia; cualquier otra puntuación
requiere una justificación y al menos una fuente.

| Dimensión | 1 | 2 | 3 |
|---|---|---|---|
| Influencia | Con eco en unas pocas obras posteriores | Influencia documentada en varias obras o autores posteriores | Fundó un tropo, un subgénero o un término duradero (*Neuromante*) |
| Reconocimiento | Una lista de finalistas o una lista de referencia | Un gran premio, o varias listas de referencia | Grandes premios y presencia constante en listas y estudios académicos, o solo esa presencia en obras anteriores a los premios o fuera de su alcance (*Nosotros*) |
| Alcance | Notable en su propio mercado | Ampliamente traducida, reeditada o adaptada | Una presencia cultural global (*1984*) |
| Papel histórico | Un episodio notable de la historia del género | Primera obra u obra definitoria de una tradición, un movimiento o un mercado | Un punto de inflexión citado en las historias del género (*Ralph 124C 41+*) |
| Representatividad | Un caso típico de un movimiento, un subgénero o una tradición | Un ejemplo estándar | El ejemplar canónico (*Neuromante*, para el cyberpunk) |
| Innovación | Una variación novedosa | Renovó sustancialmente una idea o una forma | Introdujo algo nuevo en el género (*La última y la primera humanidad*) |
| Posición en su tradición | Conocida dentro de su tradición | Una obra importante de su tradición | Una obra fundacional o central (*El problema de los tres cuerpos*) |

#### Tablas fijas

Cuatro dimensiones siguen tablas fijas, para que la misma evidencia reciba la misma puntuación sea
cual sea la tradición:

- **Reconocimiento,** según el historial de la propia obra:
  - un 2 por una victoria en un gran premio (más abajo), o por dos o más listas de referencia
    canónicas;
  - un 1 por cualquiera de estos:
    - puestos de finalista sin victoria;
    - premios menores o regionales;
    - premios a la trayectoria;
    - concursos de manuscritos;
    - una sola lista.
- **Alcance:**
  - un 2 por cualquiera de estos:
    - cinco o más traducciones;
    - reediciones continuas durante décadas;
    - una adaptación de amplia difusión;
  - un 1 por menos traducciones o por adaptaciones menores.
- **Papel histórico:**
  - un 2 cuando una historia o una enciclopedia citada por su título llama a la obra primera o
    definitoria, sin discusión;
  - un 1 por una condición de “primera” disputada o sin fuente.
- **Posición en su tradición:**
  - un 3 cuando una historia de la ciencia ficción de la tradición, citada por su título, llama a la
    obra fundacional, un clásico o un hito;
  - un 2 cuando la trata como importante o representativa;
  - un 1 sin una fuente así.

#### Grandes premios

| Campo | Premios |
|---|---|
| El género | Hugo, Nebula, Locus, Retro Hugo, Clarke, Campbell Memorial, Philip K. Dick, BSFA, Tiptree (Otherwise), Sturgeon |
| Obras de frontera | World Fantasy Award |
| Campos nacionales y regionales | El premio principal de cada uno: Seiun, Galaxy, Grand Prix de l'Imaginaire y sus equivalentes |
| Ciencia ficción publicada fuera del género | Los premios principales de una literatura nacional: Booker, Goncourt, Jabuti y sus equivalentes |

#### Inclusión

Una obra entra cuando se cumple una de estas condiciones:

- dos o más dimensiones, entre ellas la posición en su tradición, puntúan 2 o más;
- cualquier dimensión puntúa 3.

Una sola evidencia sólida es común; dos independientes distinguen a una obra relevante. Tres reglas
más:

- Fuera de la tradición anglófona, una posición en su tradición de 2 basta por sí sola: las
  dimensiones globales se miden sobre todo con premios, listas y recuentos de traducciones
  anglófonos, y una posición de 2 ya exige una fuente citada por su título.
- Los volúmenes posteriores de una serie cuyo primer volumen es del núcleo entran con un alcance
  de 2.
- Ganar o no ganar un premio no admite ni excluye una obra.

### Niveles e indicadores

| Nivel | Regla (la posición en su tradición queda fuera de las sumas) |
|---|---|
| Núcleo | Dos o más dimensiones globales puntúan 3, o las seis puntuaciones globales suman 13 o más |
| Relevante | Una dimensión global puntúa 3, o las puntuaciones globales suman 10 o más, o la posición en su tradición es 3 |
| Contexto | Cualquier otra obra que pase el criterio de inclusión |

Los niveles se calculan a partir de las puntuaciones; un ajuste manual exige un motivo por escrito,
y el validador los enumera todos. Los niveles se contrastaron con el juicio del curador en el
piloto, y el umbral de relevante se fijó en 10 sobre el corpus cribado: con 8, la mayoría de las
obras eran relevantes y los niveles ya no las distinguían.

Dos indicadores se derivan del año:

- una **precursora** se publicó antes de 1810; las precursoras tienen una franja propia y quedan
  fuera de las ventanas temporales, que empiezan en 1810;
- una obra de los cinco años más recientes, de 2022 a 2026, tiene relevancia **provisional**, ya
  que los premios y las listas tardan años en asentarse.

### Unidades, fechas y títulos

#### Una ficha por obra

Cada ficha es un único texto publicado. Las extensiones siguen los umbrales de la SFWA:

- un cuento tiene menos de 17 500 palabras;
- una novela corta, de 17 500 a 40 000;
- una novela, más.

#### Series

Una serie es una secuencia narrativa: volúmenes que continúan una misma historia o siguen a los
mismos personajes, en el orden que quiso el autor. Un escenario compartido o un sello editorial no
bastan: el ciclo de Hain y los *Voyages extraordinaires* no son series. Cada volumen se puntúa en
su propia ficha; los volúmenes que no entran se enumeran en la ficha de la serie.

#### La regla de las series

Cuando el primero de los volúmenes de una serie que pasan por sí mismos es del núcleo, todo volumen
posterior entra con un alcance de 2: una serie del núcleo se lee y se traduce como un todo, mientras
que los premios y las listas van a su primer volumen. La regla no se extiende a las series
encabezadas por una obra relevante o de contexto.

#### Cuentos y colecciones

- Un cuento emblemático es una obra por derecho propio (“Anochecer”).
- Una colección de relatos o una antología es una obra solo cuando listas, premios o la crítica
  nombran el libro mismo (*Yo, robot*).
- Un cuento emblemático conserva su ficha cuando una colección que lo contiene también está en el
  corpus; las métricas cuentan entonces cada texto una vez.
- Una novela ampliada a partir de un cuento es una obra aparte.

#### Fechas

El año es el de la primera publicación en cualquier forma, y una publicación por entregas cuenta
desde su primera entrega. La ficha añade:

- la primera edición en libro, cuando es posterior;
- la parte más antigua de una novela de relatos;
- el año de escritura, cuando es muy anterior;
- *circa*, para las fechas aproximadas.

Las obras de teatro toman el año de publicación o de estreno, el que sea anterior; los premios, el
año en que se entregaron.

#### Lugares

- La lengua original.
- El país de la primera publicación.
- Una **tradición principal**, una de 20, fijada por la lengua, con dos excepciones:
  - las obras publicadas primero en el sur de Asia, en África o en el Sudeste Asiático pertenecen a
    esas tradiciones regionales;
  - las obras en lengua árabe pertenecen a la árabe.
- Una tradición secundaria, que registra, por ejemplo, la diáspora de un autor.

#### Títulos

- El título usual en su escritura original, con una transliteración donde haga falta.
- El título de la primera publicación, cuando difiere.
- El título usual en inglés.
- El título de la edición brasileña.

### La construcción del corpus

El tamaño del corpus se deriva del criterio: ningún periodo ni tradición tiene un número fijo de
plazas, y se rastrea toda tradición, no solo la anglófona. Las candidatas procedieron de:

- una lista inicial;
- el piloto;
- rastreos por tradición y periodo;
- los volúmenes posteriores de cada serie;
- una comprobación de exhaustividad frente a las listas canónicas y las ganadoras de los grandes
  premios.

Las candidatas de la comprobación se cribaron de dos maneras:

- las que tenían dos o más evidencias, una por una;
- las que tenían una sola, en su mayoría ficción breve premiada y mucho más numerosas, mediante una
  muestra aleatoria de 100, de las que pasaron 8.

Toda obra considerada se conserva con sus puntuaciones y el motivo de cualquier exclusión, y el
curador revisa por excepción los casos señalados, primero los más decisivos.

| Medida | Valor |
|---|---|
| Obras consideradas | 1667: 935 incluidas, 37 excluidas por no ser ciencia ficción, 695 por no ser lo bastante relevantes |
| Niveles | 72 del núcleo, 285 relevantes, 578 de contexto |
| Indicadores | 21 precursoras, 9 provisionales, 180 obras de frontera |
| Lengua y tradición | 66 % escritas en inglés; 611 obras (65 %) anglófonas; 20 tradiciones, cada una con al menos una obra |
| Autores | 545 distintos; una mujer entre los autores de 160 obras (17 %) |
| Formatos | 654 novelas, 108 cuentos, 70 novelas cortas, 41 colecciones de relatos, 37 novelas de relatos, 14 antologías, 8 obras de teatro, 3 poemas |

El informe de cobertura da la distribución completa por periodo, tradición, lengua, formato y
autoría, para hacer visibles los sesgos heredados.

## La ficha
<!-- section: the-record · from: 63300651 -->

Además de la identidad y la relevancia, cada ficha guarda la versión del libro de códigos con que se
codificó y lo que sigue.

### Novum

De uno a tres códigos de novum, el principal primero, cada uno con una descripción de una frase y un
**modo**: lo que la obra hace con la idea, no si la explica. Seguidos a lo largo del tiempo, los
modos de un novum dan su ciclo de vida.

| Modo | Significado | Ejemplo |
|---|---|---|
| Origina | Introduce la idea, o le da la forma que adoptó el género | *Frankenstein*, vida artificial |
| Desarrolla | Amplía o replantea a fondo una idea ya existente | *Yo, robot*, robots sujetos a leyes |
| Convencional | Usa la idea como una convención establecida | El viaje más rápido que la luz en la mayor parte de la ópera espacial |
| Subvierte | Vuelve las convenciones o los supuestos de la idea contra sí mismos | *¿Sueñan los androides con ovejas eléctricas?* |
| Satiriza | Trata la idea con ironía o comicidad | *Guía del autoestopista galáctico* |

### Extrapolación y tensión central

- **Extrapolación:** lo que el novum cambia en el mundo de la obra.
- **Tensión central:** los dos polos que la obra enfrenta entre sí (creador frente a criatura,
  individuo frente a Estado).

### Cuestiones

De uno a seis códigos de cuestión, cada uno con una nota sobre dónde se manifiesta la cuestión y un
peso:

- **3, central**, una o dos por obra;
- **2, desarrollada**;
- **1, presente**.

### Postura

Tres ejes de −2 a +2. Una sola etiqueta, utópica o distópica, no puede distinguir una utopía ambigua
de un colapso que termina en esperanza; tres ejes sí.

| Valor | Sociedad representada | Actitud ante el novum | Horizonte |
|---|---|---|---|
| −2 | Distopía: opresiva o rota de forma sistemática, y eso es central (*1984*) | Alarma: ante todo una amenaza (*R.U.R.*) | Fatalismo: el desenlace cierra la esperanza (*La hora final*) |
| −1 | Injusticia grave o decadencia, no totalizadoras | Recelo | Sombrío, con una posibilidad tenue |
| 0 | Corriente, o no examinada (*Solaris*) | Neutral: una herramienta o un escenario (*Parentesco*) | Abierto o indefinido (*Pícnic extraterrestre*) |
| +1 | Mejor que la del lector, con un precio visible (*Los desposeídos*) | Favorable | Esperanzador, con un precio (*Estación Once*) |
| +2 | Utopía: ofrecida como modelo (*Matriarcadia*) | Entusiasmo: una promesa (*El marciano*) | Esperanza: las cosas pueden mejorarse (*El Ministerio del Futuro*) |

- Los ejes registran la actitud de la propia obra, no la de quien la codifica; donde la crítica
  discrepa, la nota registra ambas lecturas.
- Para un novum de catástrofe, el eje de la actitud juzga la catástrofe tal como la obra la
  presenta, y las respuestas se ven en el horizonte.
- **Ambivalente** marca una obra que sostiene deliberadamente lecturas opuestas; no es una forma de
  registrar incertidumbre.
- Un horizonte 0 asignado porque ninguna fuente accesible cuenta el final se señala como **final
  desconocido**.

### Textos

Tres textos de hasta 60 palabras en un inglés llano:

- la **premisa**, sin spoilers;
- **lo que plantea**, aquello que la obra explora;
- **por qué importa**, por qué la obra es importante para el género, marcado como spoiler cuando
  revela el final.

No se usan palabras valorativas como “obra maestra”.

### Premios

Cada premio que la propia obra ganó o del que fue finalista, con categoría y año.

### Subgéneros

De ninguno a tres, de una lista cerrada:

- ópera espacial;
- romance planetario, con espada y planeta;
- CF dura;
- CF militar;
- cyberpunk;
- steampunk;
- distopía;
- utopía;
- apocalíptica y posapocalíptica;
- mundo perdido;
- viaje extraordinario;
- Tierra moribunda;
- historia alternativa, que procede del código de novum del mismo nombre.

Cada uno se define a partir de su entrada en The Encyclopedia of Science Fiction. Quedan fuera de la
lista:

- lo que el libro de códigos registra como novum;
- los modos, como la sátira;
- las categorías casi vacías.

Un subgénero es o bien:

- **nombrado**, con la fuente que llama así a la obra;
- o **inferido**, con la razón por la que se aplica la definición.

No es un movimiento: una novela cyberpunk de 2010 no forma parte del movimiento cyberpunk de la
década de 1980.

### Cómo se hace una ficha

- La **investigación** va primero y reúne, con fuentes, los datos que la ficha necesita:
  - primera aparición y edición;
  - autores;
  - premios;
  - una cubierta candidata;
  - para la codificación, una sinopsis que incluye el final, y un resumen de lo que la crítica dice
    sobre aquello de lo que trata la obra y sobre la actitud que adopta.
- La **codificación** viene después, a partir de esa investigación y de las fuentes que cita.
- Los **textos** van al final, a partir de la codificación terminada; no pueden cambiar un código, y
  un desacuerdo se registra como una objeción para el curador.

La relevancia procede del cribado y no se vuelve a puntuar.

#### Fichas reducidas

Las obras del núcleo y las relevantes reciben una ficha completa; las de contexto, una ficha
reducida.

- Quedan fuera de una ficha reducida:
  - la extrapolación;
  - la tensión;
  - las notas de las cuestiones;
  - los textos.
- Se conservan, para que los códigos aún puedan comprobarse:
  - los modos;
  - las descripciones;
  - los pesos;
  - la nota de la postura.
- Su investigación es más breve:
  - The Encyclopedia of Science Fiction;
  - la Science Fiction Awards Database;
  - el artículo de la obra en Wikipedia;
  - una sinopsis más breve, con el final;
  - una lectura crítica.

El corpus tiene 361 fichas completas, cuatro de ellas de obras de contexto, y 574 reducidas.

#### Confianza

Estos campos se comprueban con al menos una fuente externa, y cada ficha enumera los campos
comprobados:

- el año;
- los autores;
- los títulos principal, inglés y brasileño;
- el formato;
- los premios;
- la edición de la cubierta.

| Nivel | Significado |
|---|---|
| Alta | Se ha comprobado todo campo verificable |
| Media | Algunos campos siguen sin comprobar, pero nada está en duda |
| Baja | Algo está en conflicto o no pudo confirmarse; el validador lo señala |

Las fichas de confianza baja reciben una comprobación específica del conflicto; siete siguen con
confianza baja, casos en que solo un catálogo inaccesible o un ejemplar físico lo resolvería. El
cribado del corpus tiene una confianza propia, sobre la evidencia para la inclusión; el informe de
cobertura cuenta las obras que dejó con confianza baja.

#### Idiomas

Todo texto se escribe en inglés y se traduce al portugués de Brasil y a un español neutro; cada
traducción guarda una huella de su inglés, para que un cambio posterior la señale como
desactualizada.

## El libro de códigos
<!-- section: the-codebook · from: 6a59518d -->

Las obras se codifican con dos familias, 82 códigos en total.

- **Códigos de novum (38):** aquello sobre lo que especula la obra, en siete grupos:
  - mentes y máquinas;
  - la vida y el cuerpo;
  - espacio y contacto;
  - tiempo, realidad y física;
  - órdenes sociales y conflicto;
  - catástrofe y colapso;
  - otros elementos especulativos.
- **Códigos de cuestión (44):** lo que la obra plantea a través de esa especulación, en seis grupos:
  - el yo y la mente;
  - encuentro y alteridad;
  - poder y sociedad;
  - identidad y pertenencia;
  - conocimiento, cultura y progreso;
  - el mundo, la supervivencia y el largo plazo.

Cada código tiene:

- una definición;
- notas sobre lo que incluye y lo que excluye, que distinguen los códigos vecinos;
- dos obras de ejemplo.

Las obras se codifican con códigos, nunca con grupos; los grupos organizan las pantallas.

### Reglas de codificación

1. **Codificar la obra, no un resumen**: la obra entera, final incluido, tal como la describen sus
   fuentes, y su recepción crítica; los textos publicados se escriben después.
2. **Nunca inferir un código a partir de una palabra**: “red” en un resumen no convierte una obra en
   una obra sobre informática.
3. **Preferir el código más específico**: *invención extraordinaria* es un último recurso, nunca un
   segundo código para el mismo elemento.
4. **El código registra la cuestión, no la respuesta**: una obra que respalda la jerarquía racial se
   codifica como *raza y racismo*, igual que una que la ataca; la postura recoge la actitud.
5. **Entre dos valores contiguos, elegir el más conservador**: más cerca de 0 en la postura, más
   bajo en las puntuaciones y los pesos.
6. **Codificar una antología o una colección de relatos por lo que se repite** entre sus relatos, o
   por los relatos que destaca la crítica.

### Cómo se construyó y se congeló

- Una versión inicial, 0.1, con 33 códigos de novum y 32 de cuestión, se aplicó libremente a las 30
  obras del piloto (codificación abierta), lo que dio la 0.2, con siete códigos nuevos.
- Dos codificaciones independientes de las 30 obras con la 0.2 midieron la concordancia y reunieron
  los fallos del libro de códigos.
- En la consolidación se añadieron, renombraron, ampliaron, redefinieron o aclararon códigos, y el
  único código por debajo del umbral de kappa, *responsabilidad científica* (0,27), se redefinió.
- El piloto se recodificó y el libro de códigos se congeló como 1.0, con 35 códigos de novum y 40 de
  cuestión.
- Mientras se hacían las fichas, el libro de códigos cambió una vez: las propuestas se reunieron,
  sin aplicarse, y se resolvieron en una sola revisión después de hechas las fichas de las obras del
  núcleo. Esa revisión produjo la 2.0:
  - siete códigos añadidos;
  - dieciséis ampliados o aclarados;
  - la regla de las antologías añadida;
  - toda ficha anterior revisada de nuevo frente a los cambios.
- A partir de entonces, el libro de códigos queda congelado hasta que estén hechas todas las fichas.

Las versiones son MAYOR.MENOR:

- una versión menor solo aclara la redacción;
- una mayor cambia lo que cubren los códigos, y señala toda ficha codificada con una versión mayor
  anterior hasta que se recodifique.

## Fiabilidad
<!-- section: reliability · from: ef0c5f0f -->

La concordancia se mide por **doble codificación**: una obra se codifica dos veces, de forma
independiente, siguiendo el mismo procedimiento, a partir del mismo archivo de investigación, y
ninguna de las codificaciones ve la otra. La comparación abarca:

- la decisión de campo (dentro, frontera, fuera);
- la presencia de cada código de novum;
- la presencia de cada cuestión con peso 2 o más;
- los modos, donde ambas codificaciones eligieron el código;
- los tres ejes de la postura y la ambivalencia;
- en el piloto, las siete puntuaciones de relevancia.

Las estadísticas:

- el kappa de Cohen para cada código que alguna de las dos codificaciones aplicó a al menos cinco
  obras de la muestra;
- la concordancia bruta para los códigos más raros;
- el alfa ordinal de Krippendorff para la postura y las puntuaciones.

| Medida | Mantener | Revisar la definición | Redefinir, fusionar o descartar |
|---|---|---|---|
| Kappa | 0,6 o más | 0,4 a 0,6 | Menos de 0,4 |
| Alfa | 0,8 o más (fiable) | 0,667 a 0,8 (provisional: el mínimo para seguir adelante) | Menos de 0,667 |

### El piloto

Las 30 obras, de 13 tradiciones, se eligieron para cubrir las eras, los formatos y los casos
difíciles que el corpus iba a encontrar, y las 30 se codificaron dos veces. Los casos difíciles:

- una precursora;
- una obra de teatro y un poema;
- series;
- obras de frontera;
- una obra reciente;
- cuentos;
- publicaciones por entregas en revistas.

El piloto también ejecutó todas las métricas para comprobar que daban una señal razonable.

### La muestra del corpus

Las fichas se hicieron en lotes de unas diez obras por periodo y tradición, y una obra de cada lote
se codificó una segunda vez: 85 obras, 28 relevantes y 57 de contexto, con el libro de códigos 2.0.
Seis obras del núcleo también se codificaron dos veces, con la 1.0, y coincidieron en toda decisión
de campo, todo modo y todo valor de postura, pero seis son demasiado pocas para poner a prueba un
código y no se cuentan abajo.

### Resultados

| Medida | Piloto: 30 obras, libro de códigos 0.2 | Corpus: 85 obras, libro de códigos 2.0 |
|---|---|---|
| Decisión de campo | 97 % de concordancia, kappa 0,89 | 100 % de concordancia, kappa 1,00 |
| Códigos lo bastante frecuentes para el kappa | 13 de 71 | 50 de 82 |
| Kappa medio de esos códigos | 0,83 | 0,84 |
| Mantener / revisar / redefinir | 12 / 0 / 1 | 48 / 2 / 0 |
| Modos, donde ambas eligieron el código | 86 %, kappa 0,73 | 89 %, kappa 0,79 |
| Postura: sociedad, novum, horizonte | alfa 0,95; 0,93; 0,98 | alfa 0,95; 0,96; 0,97 |
| Ambivalente | kappa 0,62 | kappa 1,00 |

- En el piloto, las puntuaciones de relevancia alcanzaron un alfa de 0,82 a 0,94, todas fiables
  salvo la representatividad, provisional con 0,76. La relevancia no se puntuó dos veces en el
  corpus.
- En la muestra del corpus:
  - los 32 códigos demasiado raros para ponerlos a prueba coincidieron, cada uno, en el 98 % o más
    de las obras;
  - *realidad simulada* y *respuesta colectiva* no se usaron en ninguna de las codificaciones;
  - *ciencia organizada* (kappa 0,55) y *alienación* (0,58) caen en la franja de revisión, que
    espera a la próxima versión mayor;
  - la mayoría de los desacuerdos en los modos se dan entre *desarrolla* y *convencional*.
- Todo desacuerdo se registra por obra en el informe de fiabilidad.

### Arbitraje

Una tercera codificación de cada obra con doble codificación arbitra, y las tres se combinan según
reglas fijas:

- un código se mantiene cuando lo tienen dos de las tres codificaciones, o solo la tercera, cuando
  el código era nuevo o recién ampliado en su versión;
- los modos y la decisión de campo van por mayoría, y la tercera desempata;
- un peso es la mediana de tres, o el menor de dos;
- cada valor de postura es la mediana, y la ambivalencia va por mayoría;
- las puntuaciones de relevancia toman el valor más bajo cuando difieren.

Las decisiones del curador sobre los casos señalados se aplican al final.

### Qué significa la concordancia

Como ambas codificaciones siguen el mismo procedimiento a partir de la misma investigación, su
concordancia mide la estabilidad del procedimiento, no el grado en que coincidirían jueces
independientes, y no pone a prueba la propia investigación. La comprobación externa es la revisión,
por parte del curador, de muestras extraídas por periodo y tradición, y de todo caso señalado.

## Relaciones y linajes
<!-- section: relations-and-lineages · from: d6d560a9 -->

### Relaciones

Una **relación** une una obra anterior con una posterior, ambas del corpus, siempre hacia delante en
el tiempo.

| Tipo | Significado | Ejemplo |
|---|---|---|
| Influencia | La obra posterior se nutrió, de forma demostrable, de la anterior | *Nosotros* → *1984* |
| Respuesta | Responde al argumento o a la visión de la anterior | *Un mundo feliz* → *La isla* |
| Subversión | Invierte deliberadamente las convenciones o los valores de la anterior | |
| Reescritura | Vuelve a contar o recrea la anterior | *La isla del doctor Moreau* → *La hija del doctor Moreau* |
| Homenaje | Le rinde tributo abiertamente, sin volver a contarla | |
| Continuación | Una secuela fuera de una serie, por lo general de otro autor | *La máquina del tiempo* → *Las naves del tiempo* |

| Evidencia | Significado | Requisito |
|---|---|---|
| Documentada | El autor lo dijo, o los estudios académicos coinciden | Al menos una fuente |
| Disputada | Las fuentes discrepan | Fuentes de ambos lados (*Nosotros* → *Un mundo feliz*: Orwell sostuvo que había una deuda; Huxley negó haber leído *Nosotros*) |
| Inferida | Una lectura de los textos | La descripción defiende la relación |

La fuerza de una relación:

- 1 para un vínculo menor;
- 2 para uno significativo;
- 3 para uno decisivo, en el que la obra posterior es difícil de imaginar sin la anterior.

El orden dentro de una serie corresponde a la ficha de la serie, no a las relaciones, y la
semejanza temática nunca se registra como relación.

#### Cómo se encontraron las relaciones

La investigación de cada ficha completa anota toda relación que afirma una fuente, y cada par se
comprueba, se tipifica y se describe con sus fuentes. Las 72 obras del núcleo se investigaron en
ambas direcciones; las obras de contexto tuvieron una búsqueda propia, más breve, que conservó como
máximo cuatro relaciones por obra, para que la descendencia no se concentrara solo en las obras
investigadas por completo.

La depuración descarta los vínculos que se apoyan en:

- la semejanza;
- un blog o un texto promocional de cubierta;
- las atribuciones a un género o a un autor, y no a una obra;
- las afirmaciones sin fuente.

También traslada una deuda al primer volumen de una serie, y marca como inferido un vínculo cuya
fuente nombra al autor pero no la obra.

#### Lo que contiene el corpus

280 relaciones, que unen 288 obras.

- Por evidencia:
  - 249 documentadas;
  - 17 disputadas;
  - 14 inferidas.
- Por tipo:
  - 174 de influencia;
  - 50 de respuesta;
  - 29 de homenaje;
  - 16 de continuación;
  - 6 de subversión;
  - 5 de reescritura.

### Linajes

Los linajes son cadenas seleccionadas por el curador que cuentan cómo viajó una idea. Hay doce:

- la criatura y su creador;
- el Estado total;
- utopías y sus sombras;
- primer contacto;
- máquinas que piensan;
- el fin del mundo y después;
- viajes al espacio;
- el cuerpo alterado;
- género y sociedad;
- imperio y colonización;
- redes y simulaciones;
- tiempo profundo.

Cómo se hacen:

- Los pasos se eligen entre las obras que tienen los códigos del tema, en orden cronológico.
- Los textos se escriben a partir de las fichas, sin investigación nueva.
- Los linajes se leyeron en conjunto, para que no repitan pasos.
- Un paso puede entrar solo por motivos temáticos; donde pasos consecutivos tienen una relación, la
  página muestra su evidencia (13 de 134 vínculos).
- Un texto que cuenta cómo termina una obra se marca como spoiler.

Hay 146 pasos, de 11 a 13 por linaje, de Luciano (160) a 2025, que abarcan de 3 a 7 tradiciones
cada uno.

## Contexto
<!-- section: context · from: cbbf606a -->

### Eras

Las eras son franjas para leer la historia literaria; el indicador de precursora y las ventanas
temporales siguen, en cambio, la línea de 1810.

| Era | Años |
|---|---|
| Precursoras | 160 a 1817 |
| Fundaciones: de Frankenstein a Verne y Wells | 1818 a 1925 |
| La formación del género: las revistas pulp y la Edad de Oro | 1926 a 1945 |
| La expansión de posguerra | 1946 a 1963 |
| Nuevas olas | 1964 a 1979 |
| El cyberpunk y después | 1980 a 1999 |
| El giro global | desde 2000 |

### Movimientos

Hay 20 movimientos, cada uno con:

- fechas;
- una descripción;
- fuentes;
- tradiciones, donde corresponda.

Algunos son internacionales:

- el *scientific romance*;
- la Edad de Oro;
- la New Wave;
- la ciencia ficción feminista;
- el cyberpunk.

Algunos pertenecen a una sola tradición:

- *le merveilleux scientifique*;
- el Deshielo soviético;
- la primera generación de la CF japonesa;
- la primera ola de la CF brasileña;
- la nueva ola china.

Una obra entra en un movimiento cuando una fuente la sitúa en él, no por su fecha; 155 obras
pertenecen al menos a uno. Una etiqueta solo es un movimiento cuando las fuentes la tratan como tal.

### Tradiciones

Las tradiciones, principales y secundarias, son los 20 campos literarios para los que se escribieron
las obras.

### Acontecimientos históricos

Hay 92 acontecimientos, de 1815 a 2022, en siete categorías:

- ciencia;
- tecnología;
- política;
- guerra;
- sociedad;
- medio ambiente;
- cultura.

Cada uno tiene:

- un año;
- los códigos de novum con los que se relaciona;
- sus fuentes.

Un acontecimiento puede nombrar las obras que lo imaginaron, solo las anteriores a él, y solo cuando
una fuente lo dice.

## Métricas
<!-- section: metrics · from: 9e9050a6 -->

Todas las métricas se calculan a partir de las fichas congeladas cuando se genera la página.

### Criterios por defecto

- **Obras:** cada una cuenta una vez; una variante las pondera por nivel:
  - núcleo, 3;
  - relevante, 2;
  - contexto, 1.
- **Textos:** cada uno cuenta una vez. Una colección de relatos, una antología o una novela de
  relatos que reimprime obras del corpus cuenta por la proporción de sus piezas que no están en el
  corpus, o por la mitad cuando sus piezas no se contaron; quince libros se ponderan así.
- **Códigos:** una cuestión cuenta con peso 2 o más; un código de novum, siempre que esté registrado.
- **Finales desconocidos:** datos ausentes, que quedan fuera de toda medida del horizonte, en el
  corpus y en la muestra de control. Esas obras reciben antes una búsqueda específica, y un final
  solo cuenta cuando una fuente dice qué ocurre al final, o cuando se leen las últimas páginas, no
  cuando una fuente solo juzga su tono. Tras ella, 34 obras del corpus y 31 finalistas siguen con el
  final desconocido.
- **Ventanas:** desde 1810, de 20 años de ancho, en pasos de 5 años. Las últimas ventanas se
  detienen en el último año con datos y se marcan como cortadas en el presente.
- **Incertidumbre:** para que los pesos no exageren la precisión,
  - las proporciones llevan un intervalo de Wilson del 95 % sobre el número efectivo de obras (la
    fórmula de Kish);
  - las medias de postura llevan un error estándar sobre ese mismo número.

### Las métricas

| Métrica | Definición | Responde a |
|---|---|---|
| Prevalencia | Proporción de las obras de una ventana que tienen un código | 1 |
| Tendencia y pico | Pendiente por mínimos cuadrados de una proporción a lo largo de las ventanas, en puntos por década; la ventana de 20 obras o más en que es más alta | 1 |
| Postura por tema | Media de cada eje sobre las obras con un código, por ventana o en total | 2 |
| Asociación | Lift (las obras con ambos códigos sobre las que daría el azar) y PMI, su logaritmo en base 2 | 1 |
| Vacíos | Pares que el azar pondría en muchas obras y que rara vez se encuentran | 1 |
| Vacíos de postura | Un signo de postura (negativo, cero, positivo) que un tema rara vez adopta, frente a la proporción de ese signo en el corpus | 1 |
| Ciclo de vida de un novum | Su primera obra, y la mezcla de sus modos a lo largo de las ventanas | 1 |
| Novedad, transitoriedad, resonancia | El alejamiento respecto de las obras inmediatamente anteriores, y cuánto lo siguieron las posteriores | 3 |
| Descendencia | Obras relacionadas por obra, las documentadas y las disputadas juntas, las inferidas aparte | 4 |
| Anticipación y reacción | Por acontecimiento: la obra más antigua con un novum relacionado, la antelación, y la proporción con un código relacionado en los 20 años anteriores y en los 20 a partir de él | 5 |
| Tradiciones y grupos | Prevalencia y postura por tradición principal, por la presencia de una mujer entre los autores o editores, y por movimiento | 6 |
| Canon y reconocimiento | Las proporciones de los códigos en el corpus y en la muestra de control sobre las mismas ventanas, la divergencia de Jensen–Shannon de sus perfiles medios, y las obras de un solo conjunto | 7 |

El **río de temas** muestra, para cada ventana, la proporción de obras con un código de cada grupo
de novum, con su intervalo, y la mezcla escalada al 100 %. En la comparación de grupos, un tema se
considera más frecuente en un grupo cuando su frecuencia allí es al menos una vez y media la del
conjunto del corpus.

### Resonancia

La resonancia sigue a Barron, Huang, Spang y DeDeo (PNAS, 2018).

- **Perfil:** cada obra se convierte en un perfil sobre los códigos, normalizado a 1:
  - el novum principal pesa 3;
  - los demás códigos de novum, 2;
  - las cuestiones, su peso.
- **Novedad:** la divergencia de Jensen–Shannon media, en base 2, respecto de las K obras
  publicadas inmediatamente antes.
- **Transitoriedad:** lo mismo, frente a las K obras inmediatamente posteriores.
- **Resonancia:** la novedad menos la transitoriedad; un valor alto señala un alejamiento que las
  sucesoras siguieron.
- **K** es 20.
- **Exclusiones:**
  - las obras de una misma serie quedan fuera de las ventanas de las demás;
  - las precursoras cuentan como predecesoras;
  - la muestra de control queda fuera.
- **Cobertura:** las K primeras obras no tienen novedad y las K últimas no tienen transitoriedad
  (“demasiado recientes para medirse”); se miden 894 de las 935 obras.

La medida describe el alejamiento temático tal como se codificó, no la calidad literaria.

### Números mínimos de obras

En los hallazgos, calculados cuando se genera la página:

| Medida | Mínimo |
|---|---|
| Una ventana leída como dato | 10 obras |
| Una media de postura | 5 obras |
| Una asociación | El par en 3 obras o más |
| Un vacío | Esperado en 3 obras o más, hallado en un tercio de eso o menos |
| Un vacío de postura | Esperado en 3 obras o más, hallado en 1 o en ninguna |
| Un grupo, o un tema frecuente en él | 10 obras en el grupo; el tema en 3 de ellas |
| Una divergencia entre el corpus y la muestra de control | 10 obras en cada conjunto |

En las pantallas, que calculan sus cifras sobre las obras que pasan los filtros:

| Medida | Mínimo |
|---|---|
| Una ventana, una proporción o un recuento dibujados | 3 obras; con menos, lleva un rayado |
| Una media de postura dibujada | 3 obras; con menos, se oculta hasta que el lector lo pide, y entonces lleva un rayado |
| Un grupo comparado | 10 obras |

### Robustez

Todo hallazgo principal se recalcula con estas variantes:

- ventanas de 10 y de 30 años;
- K de 10 y de 40;
- obras ponderadas por nivel;
- cada serie contada como una sola obra, representada por su primer volumen.

Un hallazgo solo es **robusto** si su dirección se sostiene en toda variante que le afecta: el ancho
de una ventana no afecta a una media de postura, y K solo afecta a la resonancia.

Los candidatos son los códigos presentes en 30 obras o más y los resultados más fuertes:

- las tendencias de al menos medio punto porcentual por década, cuyo signo debe sostenerse;
- los picos, cuya ventana no debe desplazarse más de 15 años;
- los signos de postura en los ejes de la sociedad y del horizonte, tomados donde la media está a
  dos errores estándar de 0 en 10 obras o más;
- las 20 obras más resonantes, que deben seguir entre las 50 primeras;
- las 15 asociaciones más fuertes, cuyo lift debe mantenerse en 1,5 o más.

De 217 candidatos, se sostienen 158:

- 28 de 29 tendencias;
- 15 de 15 asociaciones;
- 76 de 87 signos de postura;
- 33 de 66 picos;
- 6 de 20 obras resonantes.

La postura por era se comprobó aparte, con la ponderación y con la variante de las series. No se
pusieron a prueba:

- las proporciones por era;
- los ciclos de vida;
- el eje del novum;
- la clasificación de los temas.

Como las obras más resonantes cambian con K, la resonancia se muestra solo como una medida
exploratoria, y los puntos de inflexión se cuentan a través de las relaciones y los linajes.

### Cómo se muestra la incertidumbre

Cada tipo tiene una marca, la misma en todas las pantallas:

- demasiado pocas obras;
- cortada en el presente;
- relevancia provisional;
- final desconocido;
- no robusto.

Los spoilers están ocultos por defecto:

- el texto de por qué importa, cuando revela el final;
- el horizonte y la nota de la postura;
- los textos de los linajes que cuentan un final;
- el eje del horizonte de los gráficos de postura, ya que, con un filtro, una media de pocas obras
  puede revelar sus finales.

Con un filtro, las marcas de robustez desaparecen, porque la comprobación se hizo sobre todo el
corpus.

## La muestra de control
<!-- section: the-control-sample · from: 91c3d897 -->

Para comparar el canon de hoy con lo que se reconoció en su momento, una **muestra de control** reúne
todas las finalistas a mejor novela de estos premios, a partir de la Science Fiction Awards
Database: 746 puestos de finalista, 593 obras distintas.

- los premios Hugo, desde 1953;
- los premios Nebula, desde 1966, para obras de 1965.

Cada finalista se trata de una de tres maneras:

- una finalista del corpus usa su ficha completa: 185 obras;
- una finalista que no cumple el criterio de campo se enumera con el motivo, casi siempre la
  fantasía: 128;
- cada una de las demás finalistas recibe una **codificación reducida**, 280 finalistas, 44 de ellas
  obras de frontera:
  - códigos de novum;
  - códigos de cuestión con pesos;
  - los tres valores de postura;
  - sin textos, puntuaciones ni relaciones.

La comparación contrasta las novelas y las novelas de relatos del corpus desde 1953, y su parte
anglófona, con las 280 finalistas codificadas.

- La codificación reducida se apoya en menos fuentes y registra alrededor de una quinta parte menos
  de cuestiones por obra (3,31 frente a 4,02), pero el mismo número de códigos de novum (2,38 frente
  a 2,40), así que parte de cualquier diferencia en las cuestiones se debe a la codificación.
- 31 de las finalistas (11 %) tienen un final desconocido.
- La muestra es anglófona y empieza en la década de 1950, así que solo comprueba esa parte del
  canon.
- Como el corpus se construye según los criterios de este método, la comparación describe esos
  criterios tanto como la recepción posterior.

## Cubiertas e imágenes
<!-- section: covers-and-images · from: 45096e4f -->

Cada obra se muestra con una imagen de su **primera edición**:

- la cubierta de la primera edición en libro en la lengua original, también para las obras
  publicadas primero por entregas;
- la página de título o el frontispicio, para los libros anteriores a las cubiertas ilustradas;
- para un cuento, el número de la revista o el libro en que apareció por primera vez.

Cuando no se encuentra la primera edición, se usa la edición más antigua disponible, marcada, con
una nota que dice por qué.

Cada imagen registra:

- su tipo;
- su edición: editorial, lugar, año;
- su fuente;
- su crédito, cuando se conoce;
- su licencia:
  - dominio público;
  - CC0;
  - CC BY o CC BY-SA, ambas con crédito;
  - **cita**, para las cubiertas protegidas por derechos de autor.

Primero se busca en Wikimedia Commons, porque registra la licencia de cada archivo; después, en
otras bibliotecas abiertas, archivos y catálogos. Cada cubierta se coteja con la edición a la que se
atribuye. Una cubierta reproducida como cita es una miniatura de baja resolución, usada solo para
identificar la obra en un estudio crítico, con su fuente y su crédito en la página de créditos de
las imágenes, y se retira si el titular de los derechos lo pide.

De las 935 obras, 853 tienen cubierta:

- 643 como cita;
- 196 en dominio público;
- 14 con licencia libre.

Las 82 que no la tienen, en su mayoría japonesas y del sur de Asia, muestran un sustituto
tipográfico, nunca una imagen genérica de banco de imágenes.

## Limitaciones
<!-- section: limitations · from: 32d8030b -->

### Un canon construido

Los hallazgos describen este corpus, no todo lo publicado.

### El peso anglófono

- El 65 % de las obras son anglófonas y el 66 % están escritas en inglés.
- Las fuentes críticas están sobre todo en inglés, y las dimensiones globales de la relevancia se
  apoyan en premios y listas anglófonos.
- Las obras de las tradiciones menos estudiadas se conocen sobre todo a través de la traducción y la
  crítica.

### Obras ausentes

- Las candidatas con una sola evidencia solo se cribaron por muestreo, así que pueden faltar obras
  relevantes.
- Las fuentes nombran 407 obras fuera del corpus como antecesoras o respuestas; son las que más
  pesan en la descendencia. Entre ellas:
  - *Foreigner*, de Cherryh;
  - *El corazón de las tinieblas*, de Conrad;
  - *Las ciudades invisibles*, de Calvino.

### Investigación

- Las fichas se apoyan en descripciones publicadas de las obras, y la codificación en un archivo de
  investigación, no en una nueva lectura de cada texto.
- Las fichas reducidas se apoyan en menos fuentes, entre ellas un artículo de Wikipedia.
- No pudo consultarse la ISFDB, la primera fuente bibliográfica que nombra el método.

### Concordancia

Mide la estabilidad de un procedimiento a partir de una investigación compartida, no la concordancia
de jueces independientes. Además:

- la muestra del corpus no tiene ninguna obra del núcleo;
- 32 códigos eran demasiado raros para ponerlos a prueba;
- *ciencia organizada* y *alienación* solo alcanzan un kappa de 0,55 y 0,58;
- la relevancia solo se puntuó dos veces en el piloto.

### Un libro de códigos congelado

Los vacíos detectados más tarde se codificaron con el código más cercano y esperan a una versión
posterior. Entre ellos:

- nanotecnología;
- nuevas fuentes de energía;
- enfermedad mental;
- drogas;
- paranoia;
- esclavitud;
- imperialismo cultural.

### La codificación reduce

Una obra se convierte en unos pocos códigos, alrededor de 2,3 códigos de novum y 4 cuestiones en las
novelas desde 1953, lo que estrecha la resonancia y hace que los pares de códigos de novum sean raros
por construcción.

### Datos escasos en los inicios

- Las 21 precursoras quedan fuera de las ventanas.
- Cada era de 20 años anterior a 1890 tiene 28 obras o menos.
- Las décadas de 1810, 1820, 1840 y 1850 tienen menos de cinco obras cada una.

### El presente

- Nueve obras tienen relevancia provisional.
- Las ventanas cortadas en el presente reúnen 21 y 50 obras.
- Las K últimas obras no tienen resonancia.

### Finales desconocidos

34 obras del corpus y 31 finalistas, de forma desigual:

- el 11 % de las finalistas y de las novelas no anglófonas desde 1953;
- menos del 2 % de las anglófonas.

### Spoilers

El selector oculta lo que cuenta un final:

- el horizonte;
- la nota de la postura;
- un texto de por qué importa marcado como spoiler;
- los pasos y los resúmenes marcados de los linajes.

El novum y los textos que lo describen quedan a la vista, así que una obra cuya idea es su
revelación, como *La invención de Morel*, la muestra en su propio panel; los linajes, donde aparece
dentro de las historias de otras obras, la ocultan.

### La muestra de control

Es anglófona, empieza en 1953 y tiene una codificación reducida.

### Grupos

- Los grupos mezclan el periodo con el lugar.
- Los grupos de menos de 40 obras tienen márgenes amplios.
- Siete tradiciones con menos de 10 obras quedan fuera de las comparaciones por tradición.
- Hay una mujer entre los autores del 17 % de las obras, y de la mitad de las obras desde 2010.

### Descendencia

Se concentra en los clásicos más antiguos: han tenido más tiempo para recibir respuestas, y la
historiografía los pone en el centro.

### Causa

La anticipación y la reacción sitúan obras distintas una junto a otra, incluyen las tendencias
largas y no pueden mostrar causalidad.

### Robustez

Solo se puso a prueba para los códigos frecuentes y los resultados más fuertes.

### Fichas y pesos parciales

- Siete fichas siguen con confianza baja.
- Quince libros que reimprimen obras del corpus solo cuentan en parte.

## Fuentes
<!-- section: sources · from: 18869883 -->

- **El campo**
  - Darko Suvin, para el novum.
- **Obras de referencia**
  - The Encyclopedia of Science Fiction, para la crítica, la historia y los subgéneros.
  - La ISFDB, designada para la bibliografía.
  - La Locus Science Fiction Awards Database, para los premios.
  - La Science Fiction Awards Database, para los premios.
  - Los sitios web de los propios premios.
  - Catálogos de bibliotecas nacionales y de editoriales, para las ediciones brasileñas.
  - Wikipedia, como guía hacia las fuentes anteriores.
  - *Billion Year Spree*, de Aldiss, una historia del género.
  - La historia del género de Roberts.
  - La historia del género de Luckhurst.
  - Historias de cada tradición, citadas por su título.
- **Listas de referencia canónicas**
  - *Science Fiction: The 100 Best Novels*, de Pringle.
  - Su continuación, de Broderick y Di Filippo.
  - Los SF Masterworks.
  - Las encuestas de todos los tiempos de Locus.
  - Las encuestas de todos los tiempos de Astounding/Analog.
  - Las colecciones de la Library of America.
  - *Anatomy of Wonder*.
  - *100 Must-Read Science Fiction Novels*, de Andrews y Rennison.
  - *Essential SF*, de Cowie y Chester.
  - La biblioteca básica de Gunn.
  - La biblioteca básica de Del Rey.
  - El *Science Fiction Hall of Fame* de la SFWA.
  - Encuestas nacionales, como las encuestas de todos los tiempos de S-F Magazine.
- **Imágenes**
  - Wikimedia Commons.
  - Open Library.
  - Internet Archive.
  - Wikipedia en la lengua original.
  - Catálogos de bibliotecas y de editoriales.
  - Natural Earth, para el mapamundi.
- **Método**
  - Los umbrales de extensión de la SFWA.
  - ISO 639 para las lenguas e ISO 3166 para los países.
  - El kappa de Cohen.
  - El alfa de Krippendorff.
  - El intervalo de Wilson.
  - El tamaño muestral efectivo de Kish.
  - El lift y la información mutua puntual.
  - La divergencia de Jensen–Shannon.
  - Barron, Huang, Spang y DeDeo (PNAS, 2018), para la resonancia.

## Cómo citar
<!-- section: how-to-cite · from: d3ff959b -->

El mapa se cita por su autor, su título y su año. Si se consultó en línea, se añaden su dirección y
el día de la consulta, ya que sus fichas pueden revisarse. APA da los nombres de pila del autor como
iniciales; ABNT y BibTeX los dan completos.

- **APA:** Morais, L. N. (2026). *Mapa de la ciencia ficción* [Mapa interactivo].
- **ABNT:** MORAIS, Lucas Nogueira. **Mapa de la ciencia ficción**. 2026.
- **Una ficha:** el título de su obra, como parte del mapa, con la dirección de la ficha, la
  dirección del mapa seguida de `#/es/work/` y del id de la obra:
  - MORAIS, Lucas Nogueira. Frankenstein o el moderno Prometeo. In: MORAIS, Lucas Nogueira.
    **Mapa de la ciencia ficción**. 2026. `#/es/work/frankenstein`.

En BibTeX:

```
@misc{morais2026mapacf,
  author = {Morais, Lucas Nogueira},
  title = {Mapa de la ciencia ficción},
  year = {2026}
}
```
