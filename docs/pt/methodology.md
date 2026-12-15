# Metodologia

<!-- The Portuguese of docs/methodology.md, shown on the page's Methodology screen. Each section names the English section it translates and that English's hash; web/scripts/export-method.ts leaves out a section whose English has changed since. -->

**Sumário**

<!-- toc -->
- [Introdução](#introdução)
- [Corpus](#corpus)
- [A ficha](#a-ficha)
- [O livro de códigos](#o-livro-de-códigos)
- [Confiabilidade](#confiabilidade)
- [Relações e linhagens](#relações-e-linhagens)
- [Contexto](#contexto)
- [Métricas](#métricas)
- [A amostra de controle](#a-amostra-de-controle)
- [Capas e imagens](#capas-e-imagens)
- [Limitações](#limitações)
- [Fontes](#fontes)
- [Como citar](#como-citar)
<!-- /toc -->

## Introdução
<!-- section: introduction · from: 5000ee65 -->

> **Antes de ler.** Este mapa foi feito com o auxílio de inteligência artificial generativa e pode
> conter erros. Não há intenção de desrespeitar nenhuma pessoa, obra ou direito. A pesquisa tem
> fins puramente acadêmicos, não comerciais.

O Mapa da Ficção Científica traça como as preocupações da ficção científica literária surgiram, se
espalharam, mudaram e responderam umas às outras, das precursoras ao presente, por meio de 935
obras, cada uma descrita por uma ficha estruturada. Ele faz sete perguntas:

1. **Temas.** Quando aparece cada ideia especulativa e cada questão, quanto ela se difunde e quando
   se apaga?
2. **Postura.** Onde a ficção científica expressou medo e onde expressou esperança, por tema e por
   período?
3. **Pontos de virada.** Quais obras mudaram o que veio depois delas?
4. **Descendência.** Quais obras comprovadamente moldaram, responderam ou reescreveram quais outras?
5. **Antecipação e reação.** O que o gênero imaginou antes de acontecer, e o que ele só retomou
   depois?
6. **Tradições.** Como diferentes tradições literárias trataram as mesmas ideias?
7. **Cânone e reconhecimento.** Em que o cânone, tal como visto hoje, difere do que foi celebrado
   na época?

Elas são respondidas de duas maneiras, que se verificam uma à outra, já que todo padrão leva de
volta às obras por trás dele:

- as perguntas 1, 2, 3, 5, 6 e 7, com medições sobre fichas codificadas;
- a pergunta 4, com relações documentadas entre obras e linhagens com curadoria.

As partes do método se encaixam em ordem:

- **Corpus:** selecionado por dois critérios:
  - o pertencimento ao campo;
  - a relevância.
- **Ficha:** cada obra recebe uma, com
  - sua identidade;
  - suas pontuações de relevância;
  - uma codificação com um livro de códigos comum:
    - aquilo sobre o que especula;
    - o que discute;
    - sua postura em três eixos;
  - textos curtos;
  - uma capa da primeira edição.
- **Relações e contexto:**
  - ligações documentadas entre obras;
  - linhagens;
  - o contexto à luz do qual as obras são lidas:
    - eras;
    - movimentos;
    - tradições;
    - eventos.
- **Métricas:**
  - calculadas a partir das fichas;
  - comparadas com uma amostra de controle de finalistas de prêmios;
  - todo achado principal recalculado sob variantes.

Os resultados aparecem nas telas da página:

- a linha do tempo;
- o painel da obra;
- o catálogo;
- o rio de temas;
- a postura;
- as linhagens;
- antecipação × reação;
- as lacunas;
- os tropos;
- as tradições;
- esta metodologia.

Os dados são a fonte da verdade: a página apenas os lê.

- Todo fato tem uma fonte.
- Toda relação declara sua evidência.
- Toda ficha informa sua confiança.
- O método foi testado num piloto de 30 obras antes de ser aplicado ao corpus.
- Toda regra que um programa pode verificar é imposta por um validador.

As métricas são descritivas: mostram padrões neste corpus, um cânone construído pelos critérios
abaixo, e não testam hipóteses.

## Corpus
<!-- section: corpus · from: 3fa72cb1 -->

### O campo

#### Dentro do escopo

A ficção científica literária em qualquer língua, das precursoras a 2026, nestas formas:

- romances;
- novelas;
- contos;
- coletâneas;
- antologias;
- romances de contos;
- peças;
- poemas.

Fora do escopo, e contados apenas como evidência de alcance quando uma obra é adaptada para eles:

- cinema;
- televisão;
- quadrinhos;
- jogos.

#### Pertencimento ao campo

Uma obra pertence ao campo quando sua premissa se apoia em ao menos um **novum**, termo de Darko
Suvin para um elemento que se afasta da realidade empírica do leitor e que a obra apresenta como
possível pela ciência, pela tecnologia ou por uma extrapolação racional, não pela magia ou pelo
sobrenatural. O novum não precisa ser original: uma space opera que usa a viagem mais rápida que a
luz como cem outras ainda tem um.

Excluem-se:

- obras com uma premissa mágica ou sobrenatural;
- obras cujo elemento especulativo é ornamental.

Nada disto, por si só, faz de uma obra um caso de fronteira:

- um novum não explicado que não é apresentado como magia (*Kindred: Laços de Sangue*);
- uma moldura de sonho (*O Sonho da Sultana*);
- uma sátira sustentada por uma moldura coerente de ficção científica (*O Planeta dos Macacos*).

#### Obras de fronteira

As obras de fronteira são incluídas e marcadas, cada uma com um destes tipos e uma nota, quando a
ficção científica é uma das várias molduras que a obra usa:

| Tipo | Usar quando | Exemplo |
|---|---|---|
| Fantasia científica | Moldura de ficção científica com elementos que se leem como magia | *Contos de Dying Earth* |
| Ficção estranha (weird) | Ficção cósmica ou estranha com uma moldura racional, não sobrenatural | *Nas Montanhas da Loucura* |
| Horror | Horror cuja ameaça tem uma base de ficção científica | *O Enigma de Outro Mundo* |
| Fabulação | Fábula literária que toma emprestados recursos da ficção científica | *As cosmicômicas* |
| Sátira | O elemento especulativo serve à sátira e a nada mais | *Viagens de Gulliver* |
| Realismo mágico | Realismo mágico com um elemento de ficção científica | |
| Mistério | Uma história policial num cenário de ficção científica, com o mistério dominante | |
| Moldura sobrenatural | Um recurso sobrenatural emoldura uma especulação que, de resto, é científica | *Somnium* |
| Narrativa-moldura | A ficção científica é sobretudo uma história contada dentro de outra que não é de ficção científica | *Death of the Author* |
| Outro | Nenhum dos anteriores; a nota explica | |

### Relevância

Cada obra recebe uma pontuação de 0 a 3 em seis dimensões de relevância **global** e em sua posição
na **própria tradição**. Um 0 significa nenhuma evidência; toda outra pontuação exige uma
justificativa e ao menos uma fonte.

| Dimensão | 1 | 2 | 3 |
|---|---|---|---|
| Influência | Ecoada por algumas obras posteriores | Influência documentada em várias obras ou autores posteriores | Fundou um tropo, um subgênero ou um termo duradouro (*Neuromancer*) |
| Reconhecimento | Uma lista de finalistas ou uma lista de referência | Um grande prêmio, ou várias listas de referência | Grandes prêmios e presença constante em listas e nos estudos acadêmicos, ou só essa presença para obras anteriores aos prêmios ou fora do alcance deles (*Nós*) |
| Alcance | Notável no próprio mercado | Amplamente traduzida, reeditada ou adaptada | Uma presença cultural global (*1984*) |
| Papel histórico | Um episódio notável da história do gênero | Primeira obra ou obra definidora de uma tradição, de um movimento ou de um mercado | Um ponto de virada citado nas histórias do gênero (*Ralph 124C 41+*) |
| Representatividade | Um caso típico de um movimento, subgênero ou tradição | Um exemplo padrão | O exemplar canônico (*Neuromancer*, para o cyberpunk) |
| Inovação | Uma variação nova | Renovou substancialmente uma ideia ou forma | Introduziu algo novo no gênero (*Last and First Men*) |
| Posição na tradição | Conhecida dentro de sua tradição | Uma obra importante de sua tradição | Uma obra fundadora ou central (*O problema dos três corpos*) |

#### Tabelas fixas

Quatro dimensões seguem tabelas fixas, para que a mesma evidência receba a mesma pontuação qualquer
que seja a tradição:

- **Reconhecimento,** pelo histórico da própria obra:
  - um 2 por uma vitória num grande prêmio (abaixo), ou por duas ou mais listas de referência
    canônicas;
  - um 1 por qualquer destes:
    - indicações como finalista sem vitória;
    - prêmios menores ou regionais;
    - prêmios pelo conjunto da obra;
    - concursos de originais;
    - uma única lista.
- **Alcance:**
  - um 2 por qualquer destes:
    - cinco ou mais traduções;
    - reedição contínua por décadas;
    - uma adaptação de ampla distribuição;
  - um 1 por menos traduções ou por adaptações menores.
- **Papel histórico:**
  - um 2 quando uma história ou enciclopédia citada pelo nome chama a obra de primeira ou de
    definidora, sem contestação;
  - um 1 quando a condição de “primeira” é contestada ou não tem fonte.
- **Posição na tradição:**
  - um 3 quando uma história da ficção científica da tradição, citada pelo nome, chama a obra de
    fundadora, de clássico ou de marco;
  - um 2 quando ela discute a obra como importante ou representativa;
  - um 1 sem uma fonte assim.

#### Grandes prêmios

| Campo | Prêmios |
|---|---|
| O gênero | Hugo, Nebula, Locus, Retro Hugo, Clarke, Campbell Memorial, Philip K. Dick, BSFA, Tiptree (Otherwise), Sturgeon |
| Obras de fronteira | World Fantasy Award |
| Campos nacionais e regionais | O principal prêmio de cada um: Seiun, Galaxy, Grand Prix de l'Imaginaire e seus pares |
| Ficção científica publicada fora do gênero | Os principais prêmios de uma literatura nacional: Booker, Goncourt, Jabuti e seus pares |

#### Inclusão

Uma obra entra quando vale uma destas condições:

- duas ou mais dimensões, entre elas a posição na tradição, têm pontuação 2 ou mais;
- qualquer dimensão tem pontuação 3.

Uma evidência forte é comum; duas independentes distinguem uma obra relevante. Mais três regras:

- Fora da tradição anglófona, uma posição na tradição de 2 basta por si só: as dimensões globais
  são medidas sobretudo com prêmios, listas e contagens de traduções anglófonos, e uma posição de 2
  já exige uma fonte citada pelo nome.
- Os volumes posteriores de uma série cujo primeiro volume é do núcleo entram com alcance 2.
- Vencer ou não vencer um prêmio não admite nem exclui uma obra.

### Níveis e marcadores

| Nível | Regra (a posição na tradição fica fora das somas) |
|---|---|
| Núcleo | Duas ou mais dimensões globais têm pontuação 3, ou as seis pontuações globais somam 13 ou mais |
| Relevante | Uma dimensão global tem pontuação 3, ou as pontuações globais somam 10 ou mais, ou a posição na tradição é 3 |
| Contexto | Qualquer outra obra que passe na inclusão |

Os níveis são calculados a partir das pontuações; um ajuste manual exige um motivo por escrito, e o
validador lista todos eles. Os níveis foram conferidos com o julgamento do curador no piloto, e o
limiar de relevante foi fixado em 10 no corpus triado: com 8, a maioria das obras era relevante e
os níveis já não as distinguiam.

Dois marcadores decorrem do ano:

- uma **precursora** foi publicada antes de 1810; as precursoras têm uma faixa própria e ficam fora
  das janelas de tempo, que começam em 1810;
- uma obra dos cinco anos mais recentes, de 2022 a 2026, tem relevância **provisória**, já que
  prêmios e listas levam anos para se assentar.

### Unidades, datas e títulos

#### Uma ficha por obra

Cada ficha é um único texto publicado. As extensões seguem os limiares da SFWA:

- um conto tem menos de 17.500 palavras;
- uma novela, de 17.500 a 40.000;
- um romance, mais.

#### Séries

Uma série é uma sequência narrativa: volumes que continuam uma mesma história ou acompanham os
mesmos personagens, na ordem pretendida pelo autor. Um cenário comum ou um selo editorial não
basta: o ciclo Hainish e as *Voyages extraordinaires* não são séries. Cada volume é pontuado em sua
própria ficha; os volumes que não entram são listados na ficha da série.

#### A regra das séries

Quando o primeiro volume de uma série a passar por conta própria é do núcleo, todo volume posterior
entra com alcance 2: uma série do núcleo é lida e traduzida como um todo, enquanto prêmios e listas
vão para o seu primeiro volume. A regra não alcança séries encabeçadas por uma obra relevante ou de
contexto.

#### Contos e coletâneas

- Um conto marcante é uma obra própria (“O Cair da Noite”).
- Uma coletânea ou antologia só é uma obra quando listas, prêmios ou a crítica nomeiam o próprio
  livro (*Eu, Robô*).
- Um conto marcante mantém sua ficha quando uma coletânea que o contém também está no corpus; as
  métricas então contam cada texto uma vez.
- Um romance expandido a partir de um conto é uma obra separada.

#### Datas

O ano é o da primeira publicação em qualquer forma, e uma publicação seriada conta a partir da
primeira parte. A ficha acrescenta:

- a primeira edição em livro, quando posterior;
- a parte mais antiga de um romance de contos;
- o ano de escrita, quando muito anterior;
- *circa*, para datas aproximadas.

As peças recebem o ano de publicação ou de estreia, o que vier primeiro; os prêmios, o ano em que
foram entregues.

#### Lugares

- A língua original.
- O país da primeira publicação.
- Uma **tradição principal**, uma de 20, definida pela língua, com duas exceções:
  - obras publicadas primeiro no Sul da Ásia, na África ou no Sudeste Asiático pertencem a essas
    tradições regionais;
  - obras em língua árabe pertencem à árabe.
- Uma tradição secundária, que registra, por exemplo, a diáspora de um autor.

#### Títulos

- O título usual em sua escrita original, com uma transliteração onde for preciso.
- O título da primeira publicação, quando difere.
- O título usual em inglês.
- O título da edição brasileira.

### A construção do corpus

O tamanho do corpus decorre do critério: nenhum período ou tradição tem um número fixo de vagas, e
toda tradição é varrida, não só a anglófona. As candidatas vieram de:

- uma lista inicial;
- o piloto;
- varreduras por tradição e período;
- os volumes posteriores de toda série;
- uma verificação de completude contra as listas canônicas e os vencedores dos grandes prêmios.

As candidatas da verificação foram triadas de duas maneiras:

- as que tinham duas ou mais evidências, uma a uma;
- as que tinham uma só, em sua maioria ficção curta premiada e muito mais numerosas, por uma
  amostra aleatória de 100, das quais 8 passaram.

Toda obra considerada é mantida com suas pontuações e o motivo de qualquer exclusão, e o curador
revisa por exceção os casos sinalizados, os mais decisivos primeiro.

| Medida | Valor |
|---|---|
| Obras consideradas | 1.667: 935 incluídas, 37 excluídas por não serem ficção científica, 695 por não serem relevantes o bastante |
| Níveis | 72 do núcleo, 285 relevantes, 578 de contexto |
| Marcadores | 21 precursoras, 9 provisórias, 180 obras de fronteira |
| Língua e tradição | 66% escritas em inglês; 611 obras (65%) anglófonas; 20 tradições, cada uma com ao menos uma obra |
| Autores | 545 distintos; uma mulher entre os autores de 160 obras (17%) |
| Formatos | 654 romances, 108 contos, 70 novelas, 41 coletâneas, 37 romances de contos, 14 antologias, 8 peças, 3 poemas |

O relatório de cobertura dá a distribuição completa por período, tradição, língua, formato e
autoria, para tornar visíveis os vieses herdados.

## A ficha
<!-- section: the-record · from: 63300651 -->

Além da identidade e da relevância, cada ficha guarda a versão do livro de códigos com que foi
codificada e o que segue.

### Novum

De um a três códigos de novum, o principal primeiro, cada um com uma descrição de uma frase e um
**modo**: o que a obra faz com a ideia, não se ela a explica. Acompanhados ao longo do tempo, os
modos de um novum dão o seu ciclo de vida.

| Modo | Significado | Exemplo |
|---|---|---|
| Origina | Introduz a ideia, ou lhe dá a forma que o gênero adotou | *Frankenstein*, vida artificial |
| Desenvolve | Amplia ou repensa substancialmente uma ideia existente | *Eu, Robô*, robôs sujeitos a leis |
| Convencional | Usa a ideia como uma convenção estabelecida | A viagem mais rápida que a luz na maior parte da space opera |
| Subverte | Volta as convenções ou os pressupostos da ideia contra eles mesmos | *Androides Sonham com Ovelhas Elétricas?* |
| Satiriza | Trata a ideia de forma irônica ou cômica | *O guia do mochileiro das galáxias* |

### Extrapolação e tensão central

- **Extrapolação:** o que o novum muda no mundo da obra.
- **Tensão central:** os dois polos que a obra opõe um ao outro (criador versus criatura,
  indivíduo versus Estado).

### Questões

De um a seis códigos de questão, cada um com uma nota sobre onde a questão aparece e um peso:

- **3, central**, uma ou duas por obra;
- **2, desenvolvida**;
- **1, presente**.

### Postura

Três eixos de −2 a +2. Um só rótulo, utópico ou distópico, não consegue distinguir uma utopia
ambígua de um colapso que termina em esperança; três eixos conseguem.

| Valor | Sociedade retratada | Atitude diante do novum | Horizonte |
|---|---|---|---|
| −2 | Distopia: sistematicamente opressiva ou arruinada, e isso é central (*1984*) | Alarme: acima de tudo uma ameaça (*R.U.R.*) | Fatalismo: o desfecho exclui a esperança (*A Hora Final*) |
| −1 | Injustiça ou decadência graves, não totalizantes | Desconfiança | Sombrio, com uma possibilidade tênue |
| 0 | Comum, ou não examinada (*Solaris*) | Neutra: uma ferramenta ou um cenário (*Kindred: Laços de Sangue*) | Aberto ou indefinido (*Piquenique na estrada*) |
| +1 | Melhor que a do leitor, com custos visíveis (*Os Despossuídos*) | Favorável | Esperançoso, a um custo (*Estação Onze*) |
| +2 | Utopia: oferecida como modelo (*Terra das mulheres*) | Entusiasmo: uma promessa (*Perdido em Marte*) | Esperança: as coisas podem ser melhoradas (*The Ministry for the Future*) |

- Os eixos registram a atitude da própria obra, não a de quem a codifica; onde os críticos
  discordam, a nota registra as duas leituras.
- Para um novum de catástrofe, o eixo da atitude julga a catástrofe tal como a obra a apresenta, e
  as respostas aparecem no horizonte.
- **Ambivalente** marca uma obra que sustenta de propósito leituras opostas; não é uma forma de
  registrar incerteza.
- Um horizonte 0 atribuído porque nenhuma fonte acessível conta o final é sinalizado como **final
  desconhecido**.

### Textos

Três textos de até 60 palavras em inglês simples:

- a **premissa**, sem spoilers;
- **o que discute**, aquilo que a obra explora;
- **por que importa**, a importância da obra para o gênero, marcado como spoiler quando revela o
  final.

Não se usam palavras avaliativas como “obra-prima”.

### Prêmios

Cada prêmio que a própria obra venceu ou de que foi finalista, com categoria e ano.

### Subgêneros

De zero a três, de uma lista fechada:

- space opera;
- romance planetário, com espada e planeta;
- FC hard;
- FC militar;
- cyberpunk;
- steampunk;
- distopia;
- utopia;
- apocalíptica e pós-apocalíptica;
- mundo perdido;
- viagem extraordinária;
- Terra moribunda;
- história alternativa, que vem do código de novum de mesmo nome.

Cada um é definido a partir de seu verbete em The Encyclopedia of Science Fiction. Ficam fora da
lista:

- o que o livro de códigos registra como novum;
- modos, como a sátira;
- categorias quase vazias.

Um subgênero é:

- **nomeado**, com a fonte que chama a obra assim;
- ou **inferido**, com o motivo pelo qual a definição se aplica.

Ele não é um movimento: um romance cyberpunk de 2010 não faz parte do movimento cyberpunk dos anos
1980.

### Como uma ficha é feita

- A **pesquisa** vem primeiro e reúne, com fontes, os fatos de que a ficha precisa:
  - primeira aparição e edição;
  - autores;
  - prêmios;
  - uma capa candidata;
  - para a codificação, uma sinopse que inclui o final, e um relato do que a crítica diz sobre
    aquilo de que a obra trata e sobre a atitude que ela assume.
- A **codificação** vem em seguida, a partir dessa pesquisa e das fontes que ela cita.
- Os **textos** vêm por último, a partir da codificação concluída; não podem mudar um código, e uma
  discordância é registrada como uma objeção para o curador.

A relevância vem da triagem e não é pontuada de novo.

#### Fichas leves

As obras do núcleo e as relevantes recebem uma ficha completa; as de contexto, uma ficha leve.

- Ficam fora de uma ficha leve:
  - a extrapolação;
  - a tensão;
  - as notas das questões;
  - os textos.
- Mantêm-se, para que os códigos ainda possam ser verificados:
  - os modos;
  - as descrições;
  - os pesos;
  - a nota da postura.
- Sua pesquisa é mais curta:
  - The Encyclopedia of Science Fiction;
  - a Science Fiction Awards Database;
  - o artigo da obra na Wikipédia;
  - uma sinopse mais curta, com o final;
  - uma leitura crítica.

O corpus tem 361 fichas completas, quatro delas de obras de contexto, e 574 leves.

#### Confiança

Estes campos são conferidos com ao menos uma fonte externa, e cada ficha lista os campos
conferidos:

- o ano;
- os autores;
- o título principal, o inglês e o brasileiro;
- o formato;
- os prêmios;
- a edição da capa.

| Nível | Significado |
|---|---|
| Alta | Todo campo verificável foi conferido |
| Média | Alguns campos seguem sem conferência, mas nada está em dúvida |
| Baixa | Algo está em conflito ou não pôde ser confirmado; o validador o sinaliza |

As fichas de confiança baixa recebem uma verificação dirigida do conflito; sete continuam com
confiança baixa, casos em que só um catálogo inacessível ou um exemplar físico o resolveria. A
triagem do corpus mantém uma confiança própria, sobre a evidência para a inclusão; o relatório de
cobertura conta as obras que ela deixou com confiança baixa.

#### Línguas

Todo texto é escrito em inglês e traduzido para o português brasileiro e para um espanhol neutro;
cada tradução guarda uma impressão digital do seu inglês, para que uma mudança posterior a sinalize
como desatualizada.

## O livro de códigos
<!-- section: the-codebook · from: 6a59518d -->

As obras são codificadas com duas famílias, 82 códigos ao todo.

- **Códigos de novum (38):** aquilo sobre o que a obra especula, em sete grupos:
  - mentes e máquinas;
  - a vida e o corpo;
  - espaço e contato;
  - tempo, realidade e física;
  - ordens sociais e conflito;
  - catástrofe e colapso;
  - outros elementos especulativos.
- **Códigos de questão (44):** o que a obra discute por meio dessa especulação, em seis grupos:
  - o eu e a mente;
  - encontro e alteridade;
  - poder e sociedade;
  - identidade e pertencimento;
  - conhecimento, cultura e progresso;
  - o mundo, a sobrevivência e o longo prazo.

Cada código tem:

- uma definição;
- notas sobre o que inclui e o que exclui, que distinguem códigos vizinhos;
- duas obras de exemplo.

As obras são codificadas com códigos, nunca com grupos; os grupos organizam as telas.

### Regras de codificação

1. **Codificar a obra, não um resumo**: a obra inteira, com o final, tal como suas fontes a
   descrevem, e sua recepção crítica; os textos publicados são escritos depois.
2. **Nunca inferir um código a partir de uma palavra**: “rede” num resumo não faz de uma obra uma
   obra sobre computação.
3. **Preferir o código mais específico**: *invenção extraordinária* é um último recurso, nunca um
   segundo código para o mesmo elemento.
4. **O código registra a questão, não a resposta**: uma obra que endossa a hierarquia racial é
   codificada como *raça e racismo*, como uma que a ataca; a postura carrega a atitude.
5. **Entre dois valores adjacentes, escolher o mais conservador**: mais perto de 0 na postura, mais
   baixo nas pontuações e nos pesos.
6. **Codificar uma antologia ou uma coletânea pelo que se repete** entre seus contos, ou pelos
   contos que a crítica destaca.

### Como foi construído e congelado

- Uma versão inicial, 0.1, com 33 códigos de novum e 32 de questão, foi aplicada livremente às 30
  obras do piloto (codificação aberta), dando a 0.2, com sete códigos novos.
- Duas codificações independentes das 30 obras com a 0.2 mediram a concordância e reuniram as
  falhas do livro de códigos.
- Na consolidação, códigos foram acrescentados, renomeados, ampliados, redefinidos ou esclarecidos,
  e o único código abaixo do limiar de kappa, *responsabilidade científica* (0,27), foi redefinido.
- O piloto foi recodificado e o livro de códigos foi congelado como 1.0, com 35 códigos de novum e
  40 de questão.
- Enquanto as fichas eram feitas, o livro de códigos mudou uma vez: as propostas foram reunidas,
  não aplicadas, e resolvidas numa só revisão depois de feitas as fichas das obras do núcleo. Essa
  revisão produziu a 2.0:
  - sete códigos acrescentados;
  - dezesseis ampliados ou esclarecidos;
  - a regra das antologias acrescentada;
  - toda ficha anterior conferida de novo diante das mudanças.
- Depois disso, o livro de códigos fica congelado até que todas as fichas estejam prontas.

As versões são MAIOR.MENOR:

- uma versão menor só esclarece a redação;
- uma maior muda o que os códigos cobrem, e sinaliza toda ficha codificada com uma versão maior
  anterior até que ela seja recodificada.

## Confiabilidade
<!-- section: reliability · from: ef0c5f0f -->

A concordância é medida por **dupla codificação**: uma obra é codificada duas vezes, de forma
independente, seguindo o mesmo procedimento, a partir do mesmo arquivo de pesquisa, e nenhuma das
codificações vê a outra. A comparação abrange:

- a decisão de campo (dentro, fronteira, fora);
- a presença de cada código de novum;
- a presença de cada questão com peso 2 ou mais;
- os modos, onde as duas codificações escolheram o código;
- os três eixos da postura e a ambivalência;
- no piloto, as sete pontuações de relevância.

As estatísticas:

- o kappa de Cohen para cada código que uma ou outra codificação aplicou a ao menos cinco obras da
  amostra;
- a concordância bruta para os códigos mais raros;
- o alfa ordinal de Krippendorff para a postura e as pontuações.

| Medida | Manter | Revisar a definição | Redefinir, fundir ou descartar |
|---|---|---|---|
| Kappa | 0,6 ou mais | 0,4 a 0,6 | Abaixo de 0,4 |
| Alfa | 0,8 ou mais (confiável) | 0,667 a 0,8 (provisório: o mínimo para prosseguir) | Abaixo de 0,667 |

### O piloto

As 30 obras, de 13 tradições, foram escolhidas para cobrir as eras, os formatos e os casos difíceis
que o corpus encontraria, e todas as 30 foram codificadas duas vezes. Os casos difíceis:

- uma precursora;
- uma peça e um poema;
- séries;
- obras de fronteira;
- uma obra recente;
- contos;
- publicações seriadas em revistas.

O piloto também rodou todas as métricas para ver se davam um sinal razoável.

### A amostra do corpus

As fichas foram feitas em lotes de cerca de dez obras por período e tradição, e uma obra de cada
lote foi codificada uma segunda vez: 85 obras, 28 relevantes e 57 de contexto, com o livro de
códigos 2.0. Seis obras do núcleo também foram codificadas duas vezes, com a 1.0, e concordaram em
toda decisão de campo, todo modo e todo valor de postura, mas seis são poucas demais para testar um
código e não são contadas abaixo.

### Resultados

| Medida | Piloto: 30 obras, livro de códigos 0.2 | Corpus: 85 obras, livro de códigos 2.0 |
|---|---|---|
| Decisão de campo | 97% de concordância, kappa 0,89 | 100% de concordância, kappa 1,00 |
| Códigos frequentes o bastante para o kappa | 13 de 71 | 50 de 82 |
| Kappa médio desses códigos | 0,83 | 0,84 |
| Manter / revisar / redefinir | 12 / 0 / 1 | 48 / 2 / 0 |
| Modos, onde as duas escolheram o código | 86%, kappa 0,73 | 89%, kappa 0,79 |
| Postura: sociedade, novum, horizonte | alfa 0,95; 0,93; 0,98 | alfa 0,95; 0,96; 0,97 |
| Ambivalente | kappa 0,62 | kappa 1,00 |

- No piloto, as pontuações de relevância chegaram a alfa de 0,82 a 0,94, todas confiáveis, exceto
  a representatividade, provisória com 0,76. A relevância não foi pontuada duas vezes no corpus.
- Na amostra do corpus:
  - os 32 códigos raros demais para testar concordaram, cada um, em 98% ou mais das obras;
  - *realidade simulada* e *resposta coletiva* não foram usados por nenhuma das codificações;
  - *ciência organizada* (kappa 0,55) e *alienação* (0,58) caem na faixa de revisão, que espera a
    próxima versão maior;
  - a maioria das discordâncias nos modos fica entre *desenvolve* e *convencional*.
- Toda discordância é registrada por obra no relatório de confiabilidade.

### Arbitragem

Uma terceira codificação de cada obra com dupla codificação arbitra, e as três são combinadas por
regras fixas:

- um código fica quando duas das três codificações o têm, ou só a terceira, quando o código era
  novo ou recém-ampliado em sua versão;
- os modos e a decisão de campo vão pela maioria, com a terceira desempatando;
- um peso é a mediana de três, ou o menor de dois;
- cada valor de postura é a mediana, e a ambivalência vai pela maioria;
- as pontuações de relevância ficam com o valor mais baixo quando diferem.

As decisões do curador sobre os casos sinalizados são aplicadas por último.

### O que a concordância significa

Como as duas codificações seguem o mesmo procedimento a partir da mesma pesquisa, sua concordância
mede quão estável é o procedimento, não quanto juízes independentes concordariam, e não testa a
própria pesquisa. A verificação externa é a revisão, pelo curador, de amostras tiradas por período
e tradição, e de todo caso sinalizado.

## Relações e linhagens
<!-- section: relations-and-lineages · from: d6d560a9 -->

### Relações

Uma **relação** liga uma obra anterior a uma posterior, ambas do corpus, sempre para a frente no
tempo.

| Tipo | Significado | Exemplo |
|---|---|---|
| Influência | A obra posterior comprovadamente se valeu da anterior | *Nós* → *1984* |
| Resposta | Responde ao argumento ou à visão da anterior | *Admirável mundo novo* → *A ilha* |
| Subversão | Inverte de propósito as convenções ou os valores da anterior | |
| Reescrita | Reconta ou reimagina a anterior | *A ilha do Dr. Moreau* → *A Filha do Doutor Moreau* |
| Homenagem | Presta tributo abertamente, sem recontar | |
| Continuação | Uma sequência fora de uma série, em geral de outro autor | *A máquina do tempo* → *The Time Ships* |

| Evidência | Significado | Exigência |
|---|---|---|
| Documentada | O autor o disse, ou os estudos acadêmicos concordam | Ao menos uma fonte |
| Contestada | As fontes discordam | Fontes dos dois lados (*Nós* → *Admirável mundo novo*: Orwell defendeu a dívida; Huxley negou ter lido *Nós*) |
| Inferida | Uma leitura dos textos | A descrição defende a relação |

A força de uma relação:

- 1 para uma ligação menor;
- 2 para uma significativa;
- 3 para uma decisiva, em que a obra posterior é difícil de imaginar sem a anterior.

A ordem dentro de uma série pertence à ficha da série, não às relações, e a semelhança temática
nunca é registrada como relação.

#### Como as relações foram encontradas

A pesquisa de cada ficha completa anota toda relação que uma fonte afirma, e cada par é conferido,
tipificado e descrito com suas fontes. As 72 obras do núcleo foram pesquisadas nas duas direções; as
obras de contexto tiveram uma busca própria, mais curta, que manteve no máximo quatro relações para
cada uma, para que a descendência não se concentrasse só nas obras pesquisadas por completo.

A curadoria descarta as ligações que se apoiam em:

- semelhança;
- um blog ou um texto de capa;
- créditos dados a um gênero ou a um autor, e não a uma obra;
- afirmações sem fonte.

Ela também transfere uma dívida para o primeiro volume de uma série e marca como inferida uma
ligação cuja fonte nomeia o autor, mas não a obra.

#### O que o corpus tem

280 relações, que unem 288 obras.

- Por evidência:
  - 249 documentadas;
  - 17 contestadas;
  - 14 inferidas.
- Por tipo:
  - 174 de influência;
  - 50 de resposta;
  - 29 de homenagem;
  - 16 de continuação;
  - 6 de subversão;
  - 5 de reescrita.

### Linhagens

As linhagens são cadeias com curadoria que contam como uma ideia viajou. São doze:

- a criatura e seu criador;
- o Estado total;
- utopias e suas sombras;
- primeiro contato;
- máquinas que pensam;
- o fim do mundo e depois;
- viagens ao espaço;
- o corpo alterado;
- gênero e sociedade;
- império e colonização;
- redes e simulações;
- tempo profundo.

Como são feitas:

- Os passos são escolhidos entre as obras que trazem os códigos do tema, em ordem cronológica.
- Os textos são escritos a partir das fichas, sem pesquisa nova.
- As linhagens foram lidas em conjunto, para que não repitam passos.
- Um passo pode entrar só por motivos temáticos; onde passos consecutivos têm uma relação, a página
  mostra sua evidência (13 de 134 ligações).
- Um texto que conta como uma obra termina é marcado como spoiler.

São 146 passos, de 11 a 13 por linhagem, de Lucian (160) a 2025, em 3 a 7 tradições cada uma.

## Contexto
<!-- section: context · from: cbbf606a -->

### Eras

As eras são faixas para a leitura da história literária; o marcador de precursora e as janelas de
tempo seguem, em vez disso, a linha de 1810.

| Era | Anos |
|---|---|
| Precursoras | 160 a 1817 |
| Fundações: de Frankenstein a Verne e Wells | 1818 a 1925 |
| A formação do gênero: as pulps e a Era de Ouro | 1926 a 1945 |
| A expansão do pós-guerra | 1946 a 1963 |
| Novas ondas | 1964 a 1979 |
| O cyberpunk e depois | 1980 a 1999 |
| A virada global | a partir de 2000 |

### Movimentos

São 20 movimentos, cada um com:

- datas;
- uma descrição;
- fontes;
- tradições, onde se aplicam.

Alguns são internacionais:

- o *scientific romance*;
- a Era de Ouro;
- a New Wave;
- a ficção científica feminista;
- o cyberpunk.

Alguns pertencem a uma só tradição:

- *le merveilleux scientifique*;
- o Degelo soviético;
- a primeira geração da FC japonesa;
- a primeira onda da FC brasileira;
- a nova onda chinesa.

Uma obra entra num movimento quando uma fonte a situa nele, não por sua data; 155 obras pertencem a
ao menos um. Um rótulo só é um movimento quando as fontes o tratam como tal.

### Tradições

As tradições, principais e secundárias, são os 20 campos literários para os quais as obras foram
escritas.

### Eventos históricos

São 92 eventos, de 1815 a 2022, em sete categorias:

- ciência;
- tecnologia;
- política;
- guerra;
- sociedade;
- ambiente;
- cultura.

Cada um tem:

- um ano;
- os códigos de novum com que se relaciona;
- suas fontes.

Um evento pode nomear as obras que o imaginaram, só as anteriores, e só quando uma fonte o diz.

## Métricas
<!-- section: metrics · from: 9e9050a6 -->

Todas as métricas são calculadas a partir das fichas congeladas quando a página é gerada.

### Padrões

- **Obras:** cada uma conta uma vez; uma variante as pondera pelo nível:
  - núcleo, 3;
  - relevante, 2;
  - contexto, 1.
- **Textos:** cada um conta uma vez. Uma coletânea, antologia ou romance de contos que reimprime
  obras do corpus conta pela parcela de suas peças que não estão no corpus, ou pela metade quando
  suas peças não foram contadas; quinze livros são ponderados assim.
- **Códigos:** uma questão conta com peso 2 ou mais; um código de novum, sempre que é listado.
- **Finais desconhecidos:** dados ausentes, deixados fora de toda medida do horizonte, no corpus e
  na amostra de controle. Essas obras recebem antes uma busca dirigida, e um final só conta quando
  uma fonte diz o que acontece no fim, ou quando as páginas finais são lidas, não quando uma fonte
  apenas julga seu tom. Depois dela, 34 obras do corpus e 31 finalistas seguem com final
  desconhecido.
- **Janelas:** a partir de 1810, de 20 anos de largura, em passos de 5 anos. As últimas janelas
  param no último ano com dados e são marcadas como cortadas no presente.
- **Incerteza:** para que os pesos não exagerem a precisão,
  - as parcelas trazem um intervalo de Wilson de 95% sobre o número efetivo de obras (a fórmula de
    Kish);
  - as médias de postura trazem um erro-padrão sobre o mesmo número.

### As métricas

| Métrica | Definição | Responde a |
|---|---|---|
| Prevalência | Parcela das obras de uma janela que têm um código | 1 |
| Tendência e pico | Inclinação, por mínimos quadrados, de uma parcela ao longo das janelas, em pontos por década; a janela de 20 obras ou mais em que ela é mais alta | 1 |
| Postura por tema | Média de cada eixo sobre as obras com um código, por janela ou no total | 2 |
| Associação | Lift (as obras com os dois códigos sobre o que o acaso daria) e PMI, seu logaritmo na base 2 | 1 |
| Lacunas | Pares que o acaso poria em muitas obras e que raramente se encontram | 1 |
| Lacunas de postura | Um sinal de postura (negativo, zero, positivo) que um tema raramente assume, contra a parcela desse sinal no corpus | 1 |
| Ciclo de vida de um novum | Sua primeira obra, e a mistura de seus modos ao longo das janelas | 1 |
| Novidade, transitoriedade, ressonância | O afastamento em relação às obras imediatamente anteriores, e quanto as posteriores o seguiram | 3 |
| Descendência | Obras relacionadas por obra, as documentadas e as contestadas juntas, as inferidas à parte | 4 |
| Antecipação e reação | Por evento: a obra mais antiga com um novum relacionado, a antecedência, e a parcela com um código relacionado nos 20 anos anteriores e nos 20 a partir dele | 5 |
| Tradições e grupos | Prevalência e postura por tradição principal, por haver uma mulher entre os autores ou organizadores, e por movimento | 6 |
| Cânone e reconhecimento | As parcelas dos códigos no corpus e na amostra de controle nas mesmas janelas, a divergência de Jensen–Shannon de seus perfis médios, e as obras de um só conjunto | 7 |

O **rio de temas** mostra, para cada janela, a parcela das obras com um código de cada grupo de
novum, com seu intervalo, e a mistura escalada a 100%. Na comparação de grupos, um tema é dito mais
frequente num grupo quando é ali pelo menos uma vez e meia mais frequente do que no corpus inteiro.

### Ressonância

A ressonância segue Barron, Huang, Spang e DeDeo (PNAS, 2018).

- **Perfil:** cada obra se torna um perfil sobre os códigos, normalizado para 1:
  - o novum principal pesa 3;
  - os outros códigos de novum, 2;
  - as questões, o seu peso.
- **Novidade:** a divergência de Jensen–Shannon média, na base 2, em relação às K obras publicadas
  imediatamente antes.
- **Transitoriedade:** o mesmo, em relação às K obras imediatamente posteriores.
- **Ressonância:** a novidade menos a transitoriedade; um valor alto marca um afastamento que as
  sucessoras seguiram.
- **K** é 20.
- **Exclusões:**
  - as obras de uma mesma série ficam fora das janelas umas das outras;
  - as precursoras contam como antecessoras;
  - a amostra de controle fica de fora.
- **Cobertura:** as K primeiras obras não têm novidade e as K últimas não têm transitoriedade
  (“recentes demais para medir”); 894 das 935 obras são medidas.

A medida descreve o afastamento temático tal como codificado, não a qualidade literária.

### Números mínimos de obras

Nos achados, calculados quando a página é gerada:

| Medida | Mínimo |
|---|---|
| Uma janela lida como dado | 10 obras |
| Uma média de postura | 5 obras |
| Uma associação | O par em 3 obras ou mais |
| Uma lacuna | Esperada em 3 obras ou mais, encontrada em um terço disso ou menos |
| Uma lacuna de postura | Esperada em 3 obras ou mais, encontrada em 1 ou em nenhuma |
| Um grupo, ou um tema frequente nele | 10 obras no grupo; o tema em 3 delas |
| Uma divergência entre o corpus e a amostra de controle | 10 obras em cada conjunto |

Nas telas, que calculam seus números sobre as obras que passam nos filtros:

| Medida | Mínimo |
|---|---|
| Uma janela, uma parcela ou uma contagem desenhada | 3 obras; com menos, fica hachurada |
| Uma média de postura desenhada | 3 obras; com menos, fica oculta até que o leitor peça, e então hachurada |
| Um grupo comparado | 10 obras |

### Robustez

Todo achado principal é recalculado sob estas variantes:

- janelas de 10 e de 30 anos;
- K de 10 e de 40;
- obras ponderadas pelo nível;
- cada série contada como uma única obra, representada por seu primeiro volume.

Um achado só é **robusto** se sua direção se sustenta em toda variante que o afeta: a largura de uma
janela não afeta uma média de postura, e K só afeta a ressonância.

Os candidatos são os códigos em 30 obras ou mais e os resultados mais fortes:

- as tendências de ao menos meio ponto percentual por década, cujo sinal deve se sustentar;
- os picos, cuja janela não deve se deslocar mais de 15 anos;
- os sinais de postura nos eixos da sociedade e do horizonte, tomados onde a média está a dois
  erros-padrão de 0 em 10 obras ou mais;
- as 20 obras mais ressonantes, que devem permanecer entre as 50 primeiras;
- as 15 associações mais fortes, cujo lift deve ficar em 1,5 ou mais.

Dos 217 candidatos, 158 se sustentam:

- 28 de 29 tendências;
- 15 de 15 associações;
- 76 de 87 sinais de postura;
- 33 de 66 picos;
- 6 de 20 obras ressonantes.

A postura por era foi verificada à parte, sob a ponderação e a variante das séries. Não foram
testados:

- as parcelas por era;
- os ciclos de vida;
- o eixo do novum;
- a ordenação dos temas.

Como as obras mais ressonantes mudam com K, a ressonância é mostrada só como uma medida
exploratória, e os pontos de virada são contados por meio das relações e das linhagens.

### Como a incerteza é mostrada

Cada tipo tem uma marca, a mesma em todas as telas:

- obras de menos;
- cortada no presente;
- relevância provisória;
- final desconhecido;
- não robusto.

Os spoilers ficam ocultos por padrão:

- o texto de por que importa, quando revela o final;
- o horizonte e a nota da postura;
- os textos das linhagens que contam um final;
- o eixo do horizonte nos gráficos de postura, já que, sob um filtro, a média de poucas obras pode
  revelar seus finais.

Sob um filtro, as marcas de robustez somem, porque a verificação foi feita sobre o corpus inteiro.

## A amostra de controle
<!-- section: the-control-sample · from: 91c3d897 -->

Para comparar o cânone de hoje com o que foi reconhecido na época, uma **amostra de controle** reúne
todos os finalistas de melhor romance destes prêmios, a partir da Science Fiction Awards Database:
746 indicações como finalista, 593 obras distintas.

- os prêmios Hugo, desde 1953;
- os prêmios Nebula, desde 1966, para obras de 1965.

Cada finalista é tratado de uma de três maneiras:

- um finalista do corpus usa sua ficha completa: 185 obras;
- um finalista que não passa no critério de campo é listado com o motivo, quase sempre fantasia:
  128;
- todo outro finalista recebe uma **codificação leve**, 280 finalistas, 44 deles obras de fronteira:
  - códigos de novum;
  - códigos de questão com pesos;
  - os três valores de postura;
  - sem textos, pontuações nem relações.

A comparação opõe os romances e os romances de contos do corpus de 1953 em diante, e a parte
anglófona deles, aos 280 finalistas codificados.

- A codificação leve se apoia em menos fontes e traz cerca de um quinto a menos de questões por obra
  (3,31 contra 4,02), mas o mesmo número de códigos de novum (2,38 contra 2,40), de modo que parte
  de qualquer diferença nas questões vem da codificação.
- 31 dos finalistas (11%) têm final desconhecido.
- A amostra é anglófona e começa nos anos 1950, por isso verifica só essa parte do cânone.
- Como o corpus é construído pelos critérios deste método, a comparação descreve tanto esses
  critérios quanto a recepção posterior.

## Capas e imagens
<!-- section: covers-and-images · from: 45096e4f -->

Cada obra é mostrada com uma imagem de sua **primeira edição**:

- a capa da primeira edição em livro na língua original, inclusive para as obras publicadas primeiro
  em forma seriada;
- a folha de rosto ou o frontispício, para livros de antes das capas ilustradas;
- para um conto, o número da revista ou o livro em que saiu pela primeira vez.

Quando a primeira edição não é encontrada, usa-se a edição mais antiga disponível, marcada, com uma
nota que diz por quê.

Cada imagem registra:

- seu tipo;
- sua edição: editora, lugar, ano;
- sua fonte;
- seu crédito, quando conhecido;
- sua licença:
  - domínio público;
  - CC0;
  - CC BY ou CC BY-SA, ambas com crédito;
  - **citação**, para capas protegidas por direitos autorais.

O Wikimedia Commons é consultado primeiro, porque registra a licença de cada arquivo; depois, outras
bibliotecas abertas, arquivos e catálogos. Uma capa é conferida com a edição a que se diz pertencer.
Uma capa em citação é uma miniatura de baixa resolução, usada só para identificar a obra num estudo
crítico, com sua fonte e seu crédito na página de créditos das imagens, e é removida se o titular
dos direitos pedir.

Das 935 obras, 853 têm capa:

- 643 como citação;
- 196 em domínio público;
- 14 sob licença livre.

As 82 sem capa, em sua maioria japonesas e do Sul da Ásia, mostram um substituto tipográfico, nunca
uma imagem de banco de imagens.

## Limitações
<!-- section: limitations · from: 32d8030b -->

### Um cânone construído

Os achados descrevem este corpus, não tudo o que foi publicado.

### O peso anglófono

- 65% das obras são anglófonas e 66% foram escritas em inglês.
- As fontes críticas são em sua maioria em inglês, e as dimensões globais da relevância se apoiam em
  prêmios e listas anglófonos.
- As obras de tradições menos estudadas são conhecidas sobretudo por meio de traduções e da crítica.

### Obras ausentes

- As candidatas com uma só evidência foram triadas apenas por amostra, por isso podem faltar obras
  relevantes.
- As fontes nomeiam 407 obras fora do corpus como ancestrais ou respostas; elas pesam sobretudo na
  descendência. Entre elas:
  - *Foreigner*, de Cherryh;
  - *Coração das trevas*, de Conrad;
  - *As cidades invisíveis*, de Calvino.

### Pesquisa

- As fichas se apoiam em relatos publicados sobre as obras, e a codificação num arquivo de pesquisa,
  não numa nova leitura de cada texto.
- As fichas leves se apoiam em menos fontes, entre elas um artigo da Wikipédia.
- A ISFDB, a primeira fonte bibliográfica que o método nomeia, não pôde ser consultada.

### Concordância

Ela mede a estabilidade de um procedimento a partir de uma pesquisa comum, não a concordância de
juízes independentes. Além disso:

- a amostra do corpus não tem nenhuma obra do núcleo;
- 32 códigos eram raros demais para testar;
- *ciência organizada* e *alienação* chegam só a kappa 0,55 e 0,58;
- a relevância só foi pontuada duas vezes no piloto.

### Um livro de códigos congelado

As lacunas encontradas depois foram codificadas com o código mais próximo e esperam uma versão
posterior. Entre elas:

- nanotecnologia;
- novas fontes de energia;
- doença mental;
- drogas;
- paranoia;
- escravidão;
- imperialismo cultural.

### A codificação reduz

Uma obra se torna poucos códigos, cerca de 2,3 códigos de novum e 4 questões nos romances desde
1953, o que estreita a ressonância e torna raros, por construção, os pares de códigos de novum.

### Dados escassos no início

- As 21 precursoras ficam fora das janelas.
- Cada era de 20 anos antes de 1890 tem 28 obras ou menos.
- As décadas de 1810, 1820, 1840 e 1850 têm menos de cinco obras cada uma.

### O presente

- Nove obras têm relevância provisória.
- As janelas cortadas no presente têm 21 e 50 obras.
- As K últimas obras não têm ressonância.

### Finais desconhecidos

34 obras do corpus e 31 finalistas, de forma desigual:

- 11% dos finalistas e dos romances não anglófonos desde 1953;
- menos de 2% dos anglófonos.

### Spoilers

O seletor oculta o que conta um final:

- o horizonte;
- a nota da postura;
- um texto de por que importa marcado como spoiler;
- os passos e os resumos marcados das linhagens.

O novum e os textos que o descrevem ficam à vista, de modo que uma obra cuja ideia é a sua
revelação, como *A invenção de Morel*, a mostra em seu próprio painel; as linhagens, onde ela aparece
dentro das histórias de outras obras, a ocultam.

### A amostra de controle

Ela é anglófona, começa em 1953 e tem codificação leve.

### Grupos

- Os grupos misturam período e lugar.
- Os grupos com menos de 40 obras têm margens largas.
- Sete tradições com menos de 10 obras ficam fora das comparações por tradição.
- Há uma mulher entre os autores de 17% das obras, e de metade das obras desde 2010.

### Descendência

Ela se concentra nos clássicos mais antigos: eles tiveram mais tempo para receber respostas, e as
histórias os põem no centro.

### Causa

A antecipação e a reação põem obras diferentes lado a lado, incluem as tendências longas e não podem
mostrar causa.

### Robustez

Ela foi testada só para os códigos frequentes e os resultados mais fortes.

### Fichas e pesos parciais

- Sete fichas continuam com confiança baixa.
- Quinze livros que reimprimem obras do corpus contam só em parte.

## Fontes
<!-- section: sources · from: 18869883 -->

- **O campo**
  - Darko Suvin, para o novum.
- **Obras de referência**
  - The Encyclopedia of Science Fiction, para a crítica, a história e os subgêneros.
  - A ISFDB, nomeada para a bibliografia.
  - A Locus Science Fiction Awards Database, para os prêmios.
  - A Science Fiction Awards Database, para os prêmios.
  - Os sites dos próprios prêmios.
  - Catálogos de bibliotecas nacionais e editoras, para as edições brasileiras.
  - A Wikipédia, como indicação das fontes acima.
  - *Billion Year Spree*, de Aldiss, uma história do gênero.
  - A história do gênero de Roberts.
  - A história do gênero de Luckhurst.
  - Histórias de cada tradição, citadas pelo nome.
- **Listas de referência canônicas**
  - *Science Fiction: The 100 Best Novels*, de Pringle.
  - Sua continuação, de Broderick e Di Filippo.
  - Os SF Masterworks.
  - As enquetes de todos os tempos da Locus.
  - As enquetes de todos os tempos da Astounding/Analog.
  - As coleções da Library of America.
  - *Anatomy of Wonder*.
  - *100 Must-Read Science Fiction Novels*, de Andrews e Rennison.
  - *Essential SF*, de Cowie e Chester.
  - A biblioteca básica de Gunn.
  - A biblioteca básica de Del Rey.
  - O *Science Fiction Hall of Fame* da SFWA.
  - Enquetes nacionais, como as enquetes de todos os tempos da S-F Magazine.
- **Imagens**
  - O Wikimedia Commons.
  - A Open Library.
  - O Internet Archive.
  - A Wikipédia na língua original.
  - Catálogos de bibliotecas e de editoras.
  - Natural Earth, para o mapa-múndi.
- **Método**
  - Os limiares de extensão da SFWA.
  - ISO 639 para as línguas e ISO 3166 para os países.
  - O kappa de Cohen.
  - O alfa de Krippendorff.
  - O intervalo de Wilson.
  - O tamanho efetivo de amostra de Kish.
  - O lift e a informação mútua pontual.
  - A divergência de Jensen–Shannon.
  - Barron, Huang, Spang e DeDeo (PNAS, 2018), para a ressonância.

## Como citar
<!-- section: how-to-cite · from: d3ff959b -->

Cite o mapa pelo autor, pelo título e pelo ano. Se ele foi consultado on-line, acrescente o endereço
e o dia da consulta, já que as fichas podem ser revistas. A APA dá os prenomes do autor pelas
iniciais; a ABNT e o BibTeX, por extenso.

- **ABNT:** MORAIS, Lucas Nogueira. **Mapa da Ficção Científica**. 2026.
- **APA:** Morais, L. N. (2026). *Mapa da Ficção Científica* [Mapa interativo].
- **Uma ficha:** o título da obra, como parte do mapa, com o endereço da ficha, o endereço do mapa
  seguido de `#/pt/work/` e do id da obra:
  - MORAIS, Lucas Nogueira. Frankenstein, ou o Prometeu moderno. In: MORAIS, Lucas Nogueira.
    **Mapa da Ficção Científica**. 2026. `#/pt/work/frankenstein`.

Em BibTeX:

```
@misc{morais2026mapafc,
  author = {Morais, Lucas Nogueira},
  title = {Mapa da Ficção Científica},
  year = {2026}
}
```
