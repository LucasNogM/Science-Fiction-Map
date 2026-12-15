# Robustness of the candidate findings (phase 6)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Trends of prevalence](#trends-of-prevalence)
- [Peaks of prevalence](#peaks-of-prevalence)
- [Stance by theme](#stance-by-theme)
- [Most resonant works](#most-resonant-works)
- [Strongest associations](#strongest-associations)
<!-- /toc -->

## Introduction

Each candidate headline finding is recomputed under the variants of the protocol (section 13): 10-year windows; 30-year windows; K = 10; K = 40; weighted by level; each series as one work. A finding is robust only if it holds in every variant that bears on it; "–" marks a variant that does not (a window width does not change a stance mean, for one). 158 of the 217 candidates are robust.

- **Trend:** the slope of the share over the windows that are not thin, for codes in 30 works or more, at half a percentage point a decade or more; it holds if the slope keeps its sign.
- **Peak:** the window, with 20 works or more, where the share is highest; it holds if the peak moves 15 years or less.
- **Stance:** a mean at least two standard errors from 0, over 10 works or more; it holds if the sign stays.
- **Resonance:** the 20 most resonant works; one holds if it stays among the 50 most resonant.
- **Association:** the 15 strongest pairs in 5 works or more with a lift of 1.5 or more; one holds if the lift stays at 1.5 or more.

Written by `web/scripts/export-metrics.ts` from `data/`, with the metrics the page reads (`web/src/generated/metrics.json`). The corpus: 935 works; books that reprint works of the corpus count for their other pieces.

## Trends of prevalence

28 of 29 robust.

| Subject | Finding | 10-year windows | 30-year windows | K = 10 | K = 40 | weighted by level | each series as one work | Robust |
|---|---|---|---|---|---|---|---|---|
| Alien contact | rises over time, by 1.0 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Alternative society | falls over time, by 1.4 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Art and culture | rises over time, by 0.6 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Artifacts and megastructures | rises over time, by 0.5 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Artificial intelligence | rises over time, by 0.8 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Childhood and youth | rises over time, by 0.7 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Corporate power | rises over time, by 0.6 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Discovery and wonder | falls over time, by 1.5 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Ecology and nature | rises over time, by 0.7 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Family and reproduction | rises over time, by 0.8 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Freedom and control | rises over time, by 1.0 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| The good society | falls over time, by 1.7 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| History and civilization | falls over time, by 0.6 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Identity | rises over time, by 1.3 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Interstellar civilization | rises over time, by 0.6 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Language and communication | rises over time, by 0.7 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Love and desire | falls over time, by 0.7 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Memory | rises over time, by 0.8 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Nation and nationalism | falls over time, by 1.2 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Otherness | rises over time, by 0.7 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Personhood | rises over time, by 0.9 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| After the collapse | rises over time, by 0.6 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Social engineering | rises over time, by 0.5 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Space colonization | rises over time, by 0.5 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Space travel | falls over time, by 0.6 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| State power | rises over time, by 0.9 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Technology and progress | falls over time, by 2.9 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| Unexplored Earth | falls over time, by 1.2 percentage points a decade | yes | yes | – | – | yes | yes | **yes** |
| War and violence | rises over time, by 0.6 percentage points a decade | **no** | yes | – | – | yes | yes | no |

## Peaks of prevalence

33 of 66 robust.

| Subject | Finding | 10-year windows | 30-year windows | K = 10 | K = 40 | weighted by level | each series as one work | Robust |
|---|---|---|---|---|---|---|---|---|
| Alien contact | peaks in 1955–1974 | yes | yes | – | – | yes | yes | **yes** |
| Alien invasion | peaks in 1945–1964 | yes | yes | – | – | yes | yes | **yes** |
| Alien worlds | peaks in 1910–1929 | yes | yes | – | – | yes | yes | **yes** |
| Alienation | peaks in 1945–1964 | yes | yes | – | – | yes | **no** | no |
| Alternative society | peaks in 1890–1909 | yes | **no** | – | – | yes | **no** | no |
| Art and culture | peaks in 1975–1994 | yes | yes | – | – | yes | yes | **yes** |
| Artifacts and megastructures | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | **no** | no |
| Artificial intelligence | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Biological alteration | peaks in 1915–1934 | yes | yes | – | – | **no** | yes | no |
| Childhood and youth | peaks in 2000–2019 | yes | yes | – | – | yes | yes | **yes** |
| Collective response | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Colonialism and empire | peaks in 1880–1899 | yes | **no** | – | – | yes | yes | no |
| Corporate power | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Cosmic meaning | peaks in 1895–1914 | yes | yes | – | – | yes | yes | **yes** |
| Cyborgs and body modification | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Deep time and the far future | peaks in 1905–1924 | yes | yes | – | – | yes | yes | **yes** |
| Determinism and free will | peaks in 1940–1959 | yes | yes | – | – | yes | yes | **yes** |
| Discovery and wonder | peaks in 1860–1879 | **no** | yes | – | – | yes | yes | no |
| Displacement and exile | peaks in 2015–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Ecology and nature | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Embodiment | peaks in 1985–2004 | yes | yes | – | – | yes | yes | **yes** |
| Evolution and transcendence | peaks in 1895–1914 | yes | yes | – | – | **no** | yes | no |
| Family and reproduction | peaks in 2015–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Freedom and control | peaks in 1970–1989 | **no** | **no** | – | – | yes | yes | no |
| Future war | peaks in 1890–1909 | **no** | yes | – | – | **no** | yes | no |
| Gender and sexuality | peaks in 1865–1884 | **no** | yes | – | – | yes | **no** | no |
| Genetic and reproductive engineering | peaks in 1985–2004 | yes | yes | – | – | yes | yes | **yes** |
| The good society | peaks in 1860–1879 | **no** | yes | – | – | **no** | yes | no |
| Heroism and leadership | peaks in 1930–1949 | yes | yes | – | – | **no** | **no** | no |
| History and civilization | peaks in 1860–1879 | **no** | yes | – | – | yes | yes | no |
| Human nature | peaks in 1885–1904 | yes | yes | – | – | yes | yes | **yes** |
| Identity | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | **no** | no |
| Inequality and class | peaks in 1880–1899 | **no** | yes | – | – | yes | yes | no |
| Interstellar civilization | peaks in 1980–1999 | yes | yes | – | – | yes | yes | **yes** |
| Justice and vengeance | peaks in 2000–2019 | yes | yes | – | – | yes | yes | **yes** |
| Language and communication | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Limits of knowledge | peaks in 1890–1909 | **no** | yes | – | – | **no** | yes | no |
| Love and desire | peaks in 1870–1889 | **no** | yes | – | – | **no** | yes | no |
| Media and consumerism | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | **no** | no |
| Memory | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Mind uploading and transfer | peaks in 2015–2025 (the latest window, cut at the present) | **no** | yes | – | – | yes | yes | no |
| Mortality | peaks in 1990–2009 | yes | yes | – | – | yes | yes | **yes** |
| Nation and nationalism | peaks in 1860–1879 | **no** | yes | – | – | yes | yes | no |
| Natural and cosmic catastrophe | peaks in 1895–1914 | yes | yes | – | – | **no** | **no** | no |
| New physics and cosmic phenomena | peaks in 1995–2014 | yes | yes | – | – | yes | yes | **yes** |
| Nuclear catastrophe | peaks in 1945–1964 | yes | yes | – | – | yes | yes | **yes** |
| Otherness | peaks in 1945–1964 | yes | yes | – | – | **no** | yes | no |
| Parallel worlds and dimensions | peaks in 1930–1949 | yes | **no** | – | – | **no** | yes | no |
| Personhood | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| After the collapse | peaks in 2015–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Psychic powers | peaks in 1940–1959 | yes | yes | – | – | yes | yes | **yes** |
| Race and racism | peaks in 2015–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Reality and illusion | peaks in 1865–1884 | **no** | **no** | – | – | yes | yes | no |
| Religion and faith | peaks in 1980–1999 | **no** | yes | – | – | **no** | **no** | no |
| Resistance and revolution | peaks in 1915–1934 | yes | yes | – | – | yes | yes | **yes** |
| Robots and androids | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Scientific responsibility | peaks in 1880–1899 | **no** | yes | – | – | yes | yes | no |
| Social engineering | peaks in 2005–2024 | yes | yes | – | – | yes | yes | **yes** |
| Space colonization | peaks in 2015–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | yes | **yes** |
| Space travel | peaks in 1890–1909 | yes | **no** | – | – | **no** | yes | no |
| State power | peaks in 2015–2025 (the latest window, cut at the present) | **no** | yes | – | – | yes | **no** | no |
| Survival | peaks in 1945–1964 | **no** | **no** | – | – | **no** | **no** | no |
| Technology and progress | peaks in 1860–1879 | **no** | yes | – | – | yes | yes | no |
| Time travel | peaks in 1925–1944 | yes | yes | – | – | **no** | yes | no |
| Unexplored Earth | peaks in 1860–1879 | **no** | yes | – | – | yes | yes | no |
| War and violence | peaks in 2020–2025 (the latest window, cut at the present) | yes | yes | – | – | yes | **no** | no |

## Stance by theme

76 of 87 robust.

| Subject | Finding | 10-year windows | 30-year windows | K = 10 | K = 40 | weighted by level | each series as one work | Robust |
|---|---|---|---|---|---|---|---|---|
| Alien contact | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Alien contact | horizon stance is positive | – | – | – | – | yes | **no** | no |
| Alien invasion | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Alien worlds | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Alien worlds | horizon stance is positive | – | – | – | – | yes | **no** | no |
| Alienation | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Alienation | horizon stance is negative | – | – | – | – | yes | yes | **yes** |
| Alternative society | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Alternative society | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Art and culture | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Artifacts and megastructures | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Artificial intelligence | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Biological alteration | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Childhood and youth | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Childhood and youth | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Collective response | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Colonialism and empire | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Colonialism and empire | horizon stance is positive | – | – | – | – | **no** | **no** | no |
| Corporate power | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Cosmic meaning | society stance is negative | – | – | – | – | yes | **no** | no |
| Cyborgs and body modification | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Deep time and the far future | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Determinism and free will | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Discovery and wonder | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Displacement and exile | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Ecology and nature | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Embodiment | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Evolution and transcendence | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Evolution and transcendence | horizon stance is positive | – | – | – | – | yes | **no** | no |
| Family and reproduction | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Family and reproduction | horizon stance is positive | – | – | – | – | **no** | **no** | no |
| Freedom and control | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Future war | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Future war | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Gender and sexuality | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Gender and sexuality | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Genetic and reproductive engineering | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Genetic and reproductive engineering | horizon stance is positive | – | – | – | – | **no** | yes | no |
| The good society | society stance is positive | – | – | – | – | yes | yes | **yes** |
| The good society | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Heroism and leadership | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Heroism and leadership | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| History and civilization | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Human nature | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Identity | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Identity | horizon stance is positive | – | – | – | – | yes | **no** | no |
| Inequality and class | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Interstellar civilization | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Interstellar civilization | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Justice and vengeance | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Language and communication | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Limits of knowledge | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Love and desire | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Media and consumerism | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Memory | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Mind uploading and transfer | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Mind uploading and transfer | horizon stance is positive | – | – | – | – | yes | **no** | no |
| Mortality | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Nation and nationalism | society stance is negative | – | – | – | – | yes | yes | **yes** |
| New physics and cosmic phenomena | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Nuclear catastrophe | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Otherness | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Otherness | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Personhood | society stance is negative | – | – | – | – | yes | yes | **yes** |
| After the collapse | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Psychic powers | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Psychic powers | horizon stance is positive | – | – | – | – | yes | **no** | no |
| Race and racism | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Reality and illusion | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Religion and faith | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Resistance and revolution | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Resistance and revolution | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Robots and androids | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Scientific responsibility | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Social engineering | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Space colonization | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Space colonization | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Space travel | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| State power | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Survival | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Survival | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Technology and progress | society stance is negative | – | – | – | – | **no** | yes | no |
| Technology and progress | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| Time travel | society stance is negative | – | – | – | – | yes | yes | **yes** |
| Time travel | horizon stance is positive | – | – | – | – | yes | yes | **yes** |
| War and violence | society stance is negative | – | – | – | – | yes | yes | **yes** |
| War and violence | horizon stance is positive | – | – | – | – | yes | yes | **yes** |

## Most resonant works

6 of 20 robust.

| Subject | Finding | 10-year windows | 30-year windows | K = 10 | K = 40 | weighted by level | each series as one work | Robust |
|---|---|---|---|---|---|---|---|---|
| The Bedbug | ranks 1 in resonance | – | – | **no** | yes | – | yes | no |
| Antologia Brasileira de Ficção Científica | ranks 2 in resonance | – | – | yes | **no** | – | yes | no |
| Five Weeks in a Balloon | ranks 3 in resonance | – | – | yes | yes | – | yes | **yes** |
| Harmony | ranks 4 in resonance | – | – | **no** | yes | – | yes | no |
| The Ones Who Walk Away from Omelas | ranks 5 in resonance | – | – | yes | yes | – | yes | **yes** |
| Genocidal Organ | ranks 6 in resonance | – | – | **no** | yes | – | yes | no |
| Utopia | ranks 7 in resonance | – | – | yes | yes | – | yes | **yes** |
| Little Brother | ranks 8 in resonance | – | – | **no** | yes | – | yes | no |
| A Record of Nonchalant | ranks 9 in resonance | – | – | yes | yes | – | yes | **yes** |
| হেশোরাম হুশিয়ারের ডায়েরি | ranks 10 in resonance | – | – | yes | **no** | – | **no** | no |
| The Marching Morons | ranks 11 in resonance | – | – | yes | yes | – | yes | **yes** |
| Quest for Fire | ranks 12 in resonance | – | – | yes | **no** | – | yes | no |
| Solaris | ranks 13 in resonance | – | – | **no** | yes | – | yes | no |
| Distraction | ranks 14 in resonance | – | – | yes | **no** | – | yes | no |
| Omega: The Last Days of the World | ranks 15 in resonance | – | – | **no** | yes | – | yes | no |
| All Systems Red | ranks 16 in resonance | – | – | yes | **no** | – | yes | no |
| At the End of the Endless Stream | ranks 17 in resonance | – | – | yes | yes | – | yes | **yes** |
| From the New World | ranks 18 in resonance | – | – | yes | **no** | – | yes | no |
| The Fountains of Paradise | ranks 19 in resonance | – | – | yes | yes | – | **no** | no |
| The Lord from the Spinach Field | ranks 20 in resonance | – | – | **no** | **no** | – | yes | no |

## Strongest associations

15 of 15 robust.

| Subject | Finding | 10-year windows | 30-year windows | K = 10 | K = 40 | weighted by level | each series as one work | Robust |
|---|---|---|---|---|---|---|---|---|
| Reality and illusion + Simulated reality | occur together 11.5 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Ecological crisis + Ecology and nature | occur together 10.1 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Cyborgs and body modification + Embodiment | occur together 8.8 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Collective response + Natural and cosmic catastrophe | occur together 7.7 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Pandemic + After the collapse | occur together 7.4 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Media and consumerism + Networks and cyberspace | occur together 6.9 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Cosmic meaning + Deep time and the far future | occur together 6.3 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Non-human intelligence of Earth + Unexplored Earth | occur together 6.2 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Labour and automation + Robots and androids | occur together 5.8 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Collective response + Pandemic | occur together 5.6 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Personhood + Robots and androids | occur together 5.5 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Alternate history + Race and racism | occur together 5.4 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Corporate power + Networks and cyberspace | occur together 5.3 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Natural and cosmic catastrophe + Survival | occur together 5.3 times as often as chance | – | – | – | – | yes | yes | **yes** |
| Future war + War and violence | occur together 5.2 times as often as chance | – | – | – | – | yes | yes | **yes** |
