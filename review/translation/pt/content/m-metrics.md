## Métricas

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

<!-- notes: "Lift" kept as the technical term (as in Portuguese data-mining usage), with "PMI" as the acronym; the page's screens say "além do acaso" instead. "Defaults" rendered "Padrões". "cut at the present" rendered "cortada no presente", the page's own label (web/src/i18n.ts); "hatched" rendered "hachurada", as on the page. "the mix" rendered "a mistura", as on the page. "Answers" (the column of the research question each metric answers) rendered "Responde a". "Descent" rendered "Descendência" and "Canon and acclaim" "Cânone e reconhecimento", as in m-introduction. "a significance that reveals the ending" rendered "o texto de por que importa, quando revela o final", naming the text by its glossary label. "the ranking of themes" rendered "a ordenação dos temas", avoiding the anglicism. "too few works" rendered "obras de menos". -->
