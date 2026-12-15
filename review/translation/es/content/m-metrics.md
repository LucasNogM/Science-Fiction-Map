## Métricas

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
| Lagunas | Pares que el azar pondría en muchas obras y que rara vez se encuentran | 1 |
| Lagunas de postura | Un signo de postura (negativo, cero, positivo) que un tema rara vez adopta, frente a la proporción de ese signo en el corpus | 1 |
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
| Una laguna | Esperada en 3 obras o más, hallada en un tercio de eso o menos |
| Una laguna de postura | Esperada en 3 obras o más, hallada en 1 o en ninguna |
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

<!-- notes: "Turning points" is "puntos de inflexión" and "Descent" "Descendencia", as m1 chose in the Introduction. "Defaults" is "Criterios por defecto", and "by default" "por defecto", the form current in Spain and Latin America. "share" is "proporción" and "gap" "laguna", per the glossary; the glossary's "intervalo del 95 %" gives "un intervalo de Wilson del 95 %". "headline finding" is "hallazgo principal", as in m1; "holds" is "se sostiene", as in the UI strings ("el signo se sostiene en la comprobación de robustez"); "lead time" is "antelación", the UI's word; "hatched" is "rayado", here as a noun ("lleva un rayado") so that it fits a window, a share and a count alike. "standard error" is "error estándar", understood everywhere ("error típico" is mostly Peninsular). "departure" is "alejamiento". "Lift" and "PMI" are kept, as the Portuguese keeps them. "a significance that reveals the ending" is "el texto de por qué importa, cuando revela el final", naming the record section by its glossary label, as the Portuguese does. "the ranking of themes" is "la clasificación de los temas", which avoids the split between "ordenación" and "ordenamiento". "too few works" is "demasiado pocas obras"; the screens' own key says "menos de 3 obras". -->
