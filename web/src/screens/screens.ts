// The screens of docs/interface.md: their names, the question each one serves, and the stage of
// phase 8 (or 10, for the essay) that builds it.

import type { Lang } from "../i18n.ts";
import type { Screen } from "../state/address.ts";

type Text = Record<Lang, string>;

const Q = {
  themes: {
    en: "When does each speculative idea and each question appear, how widespread does it become, and when does it fade?", es: "¿Cuándo aparece cada idea especulativa y cada cuestión, cuánto se difunde y cuándo se apaga?", pt: "Quando cada ideia especulativa e cada pergunta aparece, quanto se espalha e quando se apaga?",
  },
  stance: {
    en: "Where did science fiction express fear and where hope, by theme and by period?", es: "¿Dónde expresó la ciencia ficción miedo y dónde esperanza, por tema y por periodo?", pt: "Onde a ficção científica expressou medo e onde expressou esperança, por tema e por período?",
  },
  descent: {
    en: "Which works demonstrably shaped, answered or rewrote which others?", es: "¿Qué obras moldearon, respondieron o reescribieron, de forma demostrable, a qué otras?", pt: "Quais obras comprovadamente moldaram, responderam ou reescreveram quais outras?",
  },
  anticipation: {
    en: "What did the genre imagine before it happened, and what did it take up only afterwards?", es: "¿Qué imaginó el género antes de que ocurriera, y qué abordó solo después?", pt: "O que o gênero imaginou antes de acontecer, e o que só abordou depois?",
  },
  traditions: {
    en: "How did different literary traditions treat the same ideas?", es: "¿Cómo trataron las mismas ideas distintas tradiciones literarias?", pt: "Como diferentes tradições literárias trataram as mesmas ideias?",
  },
} satisfies Record<string, Text>;

export const SCREEN_INFO: Record<Screen, { name: Text; question: Text; stage: string }> = {
  home: { name: { en: "Home", es: "Inicio", pt: "Início" }, question: { en: "What the map is for, and what each screen shows.", es: "Para qué sirve el mapa y qué muestra cada pantalla.", pt: "Para que serve o mapa, e o que cada tela mostra." }, stage: "8.7" },
  essay: { name: { en: "Essay", es: "Ensayo", pt: "Ensaio" }, question: { en: "The map read whole: an essay through the eras of science fiction, with its charts.", es: "El mapa leído entero: un ensayo a través de las eras de la ciencia ficción, con sus gráficos.", pt: "O mapa lido por inteiro: um ensaio pelas eras da ficção científica, com seus gráficos." }, stage: "10.3" },
  timeline: { name: { en: "Timeline", es: "Línea de tiempo", pt: "Linha do tempo" }, question: Q.themes, stage: "8.1" },
  catalog: { name: { en: "Catalog", es: "Catálogo", pt: "Catálogo" }, question: { en: "Every work of the map, to look up, sort and compare.", es: "Todas las obras del mapa, para consultar, ordenar y comparar.", pt: "Todas as obras do mapa, para consultar, ordenar e comparar." }, stage: "8.2" },
  river: { name: { en: "Theme river", es: "Río de temas", pt: "Rio de temas" }, question: Q.themes, stage: "8.3" },
  stance: { name: { en: "Stance", es: "Postura", pt: "Postura" }, question: Q.stance, stage: "8.3" },
  lineages: { name: { en: "Lineages", es: "Linajes", pt: "Linhagens" }, question: Q.descent, stage: "8.4" },
  events: { name: { en: "Anticipation × reaction", es: "Anticipación × reacción", pt: "Antecipação × reação" }, question: Q.anticipation, stage: "8.4" },
  gaps: { name: { en: "Gaps", es: "Vacíos", pt: "Lacunas" }, question: { en: "Which ideas seldom meet, and which stances a theme seldom takes?", es: "¿Qué ideas rara vez se encuentran, y qué posturas rara vez adopta un tema?", pt: "Quais ideias raramente se encontram, e que posturas um tema raramente assume?" }, stage: "8.5" },
  tropes: { name: { en: "Tropes", es: "Tropos", pt: "Tropos" }, question: { en: "How does an idea age: when does it become a convention, and when is it subverted?", es: "¿Cómo envejece una idea: cuándo se vuelve una convención, y cuándo se subvierte?", pt: "Como uma ideia envelhece: quando vira convenção, e quando é subvertida?" }, stage: "8.5" },
  traditions: { name: { en: "Traditions", es: "Tradiciones", pt: "Tradições" }, question: Q.traditions, stage: "8.5" },
  method: { name: { en: "Methodology", es: "Metodología", pt: "Metodologia" }, question: { en: "How the answers were made: the protocol, the codebook, the reliability and the limitations.", es: "Cómo se elaboraron las respuestas: el protocolo, el libro de códigos, la fiabilidad y las limitaciones.", pt: "Como as respostas foram feitas: o protocolo, o livro de códigos, a confiabilidade e as limitações." }, stage: "8.6" },
};

/**
 * The menu, in order; "work" is the panel of the selected work. The essay comes first in the header;
 * the home page gives it a line of its own under the map's name, not a block.
 */
export const MENU: (Exclude<Screen, "home"> | "work")[] = ["essay", "timeline", "work", "catalog", "river", "stance", "lineages", "events", "gaps", "tropes", "traditions", "method"];

/** What each entry of the menu shows, in a sentence, for the home page; {0} is the number of lineages. */
export const BLURB: Record<(typeof MENU)[number], Text> = {
  essay: { en: "The map read whole: an essay through the eras, with its charts.", es: "El mapa leído entero: un ensayo por las eras, con sus gráficos.", pt: "O mapa lido por inteiro: um ensaio pelas eras, com seus gráficos." },
  timeline: { en: "Every work on its year, by idea, with the links between them.", es: "Cada obra en su año, por idea, con los vínculos entre ellas.", pt: "Cada obra no seu ano, por ideia, com as ligações entre elas." },
  work: { en: "One work's record: what it imagines and asks, its stance, its links. Open one from any screen or the search.", es: "La ficha de una obra: lo que imagina y pregunta, su postura, sus vínculos. Abrir una desde cualquier pantalla o desde la búsqueda.", pt: "A ficha de uma obra: o que imagina e pergunta, sua postura, suas ligações. Abra uma em qualquer tela ou pela busca." },
  catalog: { en: "All the works in one table, to look up, sort and compare.", es: "Todas las obras en una tabla, para consultar, ordenar y comparar.", pt: "Todas as obras numa tabela, para consultar, ordenar e comparar." },
  river: { en: "How the mix of ideas shifts from the precursors to now.", es: "Cómo cambia la mezcla de ideas desde las precursoras hasta hoy.", pt: "Como a mistura de ideias muda, dos precursores até hoje." },
  stance: { en: "Where the genre feared and where it hoped, by theme and period.", es: "Dónde temió el género y dónde tuvo esperanza, por tema y periodo.", pt: "Onde o gênero temeu e onde teve esperança, por tema e por período." },
  lineages: { en: "{0} chains of works that follow one idea as it travels.", es: "{0} cadenas de obras que siguen una idea en su recorrido.", pt: "{0} cadeias de obras que seguem uma ideia pelo caminho." },
  events: { en: "What the genre imagined before an event, and what it took up after.", es: "Lo que el género imaginó antes de un acontecimiento, y lo que abordó después.", pt: "O que o gênero imaginou antes de um acontecimento, e o que só abordou depois." },
  gaps: { en: "Ideas that rarely meet, and stances a theme rarely takes.", es: "Ideas que rara vez se encuentran, y posturas que un tema rara vez adopta.", pt: "Ideias que raramente se encontram, e posturas que um tema raramente assume." },
  tropes: { en: "How an idea ages: when it becomes convention, when it is subverted.", es: "Cómo envejece una idea: cuándo se vuelve convención, cuándo se subvierte.", pt: "Como uma ideia envelhece: quando vira convenção, quando é subvertida." },
  traditions: { en: "Where the works come from, and how each tradition treats the same ideas.", es: "De dónde vienen las obras y cómo trata cada tradición las mismas ideas.", pt: "De onde vêm as obras, e como cada tradição trata as mesmas ideias." },
  method: { en: "How the works were chosen and coded, and what the numbers can't say.", es: "Cómo se eligieron y codificaron las obras, y lo que los números no pueden decir.", pt: "Como as obras foram escolhidas e codificadas, e o que os números não dizem." },
};

export const WORK_NAME: Text = { en: "Work", es: "Obra", pt: "Obra" };
export const NO_WORK: Text = { en: "Select a work on any screen, or search for one", es: "Seleccionar una obra en cualquier pantalla, o buscar una", pt: "Selecione uma obra em qualquer tela, ou busque uma" };
