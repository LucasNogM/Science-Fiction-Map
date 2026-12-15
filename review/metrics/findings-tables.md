# Tables behind the findings (phase 6)

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [The corpus](#the-corpus)
- [1. Themes](#1-themes)
- [2. Stance](#2-stance)
- [3. Turning points](#3-turning-points)
- [4. Descent](#4-descent)
- [5. Anticipation and reaction](#5-anticipation-and-reaction)
- [6. Traditions](#6-traditions)
- [7. Canon and acclaim](#7-canon-and-acclaim)
- [Robustness and limits](#robustness-and-limits)
- [Addendum: the traditions over time](#addendum-the-traditions-over-time)
<!-- /toc -->

## Introduction

The numbers that [the findings](../../docs/findings.md) cite, as numbered tables. Written by `web/scripts/findings-tables.ts` from `data/`, with the functions of the page's metrics (`web/scripts/lib/metrics.ts`); the robustness marks come from [the robustness check](robustness.md).

- **The corpus:** 935 works. Each work counts once; a collection, anthology or fix-up that reprints works of the corpus counts for its other pieces, so shares are weighted. Counts (n, k) are works.
- **Codes:** a question counts at weight 2 or more; a novum code whenever it is listed.
- **Stance:** means from −2 to +2, as mean ± standard error (works). Horizon means leave out the 34 works whose ending no accessible source tells.
- **Eras:** to keep the tables short they use 20-year eras that do not overlap, from 1810; the metrics and the robustness check use windows advancing by 5 years. An era marked * is cut at the present. A share over fewer than 10 works is shown as ·. The 21 works before 1810 fall outside the windows.
- **Robust:** the finding holds in every variant that bears on it (protocol, section 13); "–" means it was not a candidate.

## The corpus

**Table 1. Works per era**

Weighted: the works as the shares count them. Anglophone: primary tradition. Women: a woman among the authors or editors.

| Era | Works | Weighted | Core | Relevant | Context | Anglophone | Traditions | Women | Horizon unknown |
|---|---|---|---|---|---|---|---|---|---|
| before 1810 | 21 | 21.0 | 8 | 5 | 8 | 28.6% | 8 | 4.8% | 1 |
| 1810–1829 | 4 | 4.0 | 1 | 1 | 2 | 75.0% | 2 | 50.0% | 0 |
| 1830–1849 | 10 | 10.0 | 0 | 5 | 5 | 50.0% | 5 | 0.0% | 0 |
| 1850–1869 | 14 | 14.0 | 3 | 5 | 6 | 28.6% | 6 | 7.1% | 0 |
| 1870–1889 | 28 | 28.0 | 6 | 7 | 15 | 35.7% | 9 | 3.6% | 1 |
| 1890–1909 | 45 | 45.0 | 3 | 15 | 27 | 48.9% | 13 | 6.7% | 2 |
| 1910–1929 | 59 | 59.0 | 4 | 15 | 40 | 40.7% | 12 | 6.8% | 1 |
| 1930–1949 | 85 | 84.9 | 9 | 22 | 54 | 67.1% | 13 | 8.2% | 3 |
| 1950–1969 | 187 | 186.9 | 21 | 70 | 96 | 73.8% | 16 | 4.8% | 4 |
| 1970–1989 | 229 | 227.7 | 10 | 78 | 141 | 73.4% | 18 | 22.7% | 11 |
| 1990–2009 | 177 | 176.7 | 6 | 51 | 120 | 68.4% | 18 | 23.7% | 8 |
| 2010–2025* | 76 | 76.0 | 1 | 11 | 64 | 69.7% | 10 | 50.0% | 3 |
| all | 935 | 933.1 | 72 | 285 | 578 | 65.3% | 20 | 17.1% | 34 |

**Table 2. Works per primary tradition**

| Tradition | Works | Share | Core | First | Median year | Since 1950 | Women |
|---|---|---|---|---|---|---|---|
| Anglophone | 611 | 65.3% | 57 | 1626 | 1974 | 480 | 133 |
| Francophone | 41 | 4.4% | 5 | 1657 | 1889 | 10 | 0 |
| Central and Eastern European | 38 | 4.1% | 3 | 1776 | 1934 | 17 | 0 |
| Russian and Soviet | 34 | 3.6% | 2 | 1784 | 1952 | 17 | 0 |
| Japanese | 33 | 3.5% | 0 | 1890 | 1980 | 30 | 2 |
| Chinese | 27 | 2.9% | 1 | 1902 | 1995 | 22 | 1 |
| German-language | 23 | 2.5% | 0 | 1744 | 1981 | 14 | 4 |
| Latin American | 19 | 2.0% | 1 | 1843 | 1959 | 10 | 3 |
| South Asian | 16 | 1.7% | 0 | 1835 | 1938 | 7 | 2 |
| Iberian | 15 | 1.6% | 0 | 1887 | 1984 | 10 | 1 |
| Brazilian | 11 | 1.2% | 0 | 1868 | 1930 | 5 | 1 |
| Korean | 11 | 1.2% | 0 | 1921 | 2003 | 9 | 3 |
| Arabic | 10 | 1.1% | 0 | 1965 | 1981 | 10 | 1 |
| Italian | 9 | 1.0% | 0 | 1623 | 1965 | 6 | 0 |
| Nordic | 9 | 1.0% | 0 | 1781 | 1972 | 6 | 3 |
| African | 8 | 0.9% | 0 | 1931 | 2008 | 7 | 2 |
| Other Middle Eastern | 7 | 0.7% | 0 | 1888 | 1934 | 3 | 2 |
| Other | 6 | 0.6% | 0 | 1813 | 1944 | 3 | 1 |
| Classical and learned | 4 | 0.4% | 3 | 160 | 1575 | 0 | 0 |
| Southeast Asian | 3 | 0.3% | 0 | 1980 | 1985 | 3 | 1 |

**Table 3. Works per format**

| Format | Works | Share |
|---|---|---|
| novel | 654 | 69.9% |
| short-story | 108 | 11.6% |
| novella | 70 | 7.5% |
| collection | 41 | 4.4% |
| fix-up | 37 | 4.0% |
| anthology | 14 | 1.5% |
| play | 8 | 0.9% |
| poem | 3 | 0.3% |

## 1. Themes

Question 1: when each idea and question appears, how widespread it becomes, and when it fades.

**Table 4. Each code: how many works carry it, its first work, its peak and its trend**

Share: of the whole corpus, weighted. Peak: the 20-year window (advancing by 5, with 20 works or more) where the share is highest. Trend: the slope of the share over the windows, in percentage points a decade. Peak and trend are computed for codes in 30 works or more.

| Code | Family | Group | Works | Share | First work | Peak | Trend (pp a decade) |
|---|---|---|---|---|---|---|---|
| Artificial intelligence | novum | Minds and machines | 65 | 7.0% | *Erewhon* (Samuel Butler, 1872) | 2020–2025* (robust) | +0.8 (robust) |
| Robots and androids | novum | Minds and machines | 57 | 6.0% | *Storia filosofica dei secoli futuri* (Ippolito Nievo, 1860) | 2020–2025* (robust) | – |
| Networks and cyberspace | novum | Minds and machines | 29 | 3.1% | *The Twentieth Century* (Albert Robida, 1882) | – | – |
| Simulated reality | novum | Minds and machines | 25 | 2.7% | *Elza pilóta vagy a tökéletes társadalom* (Mihály Babits, 1933) | – | – |
| Mind uploading and transfer | novum | Minds and machines | 40 | 4.3% | *Doctor Lerne, Sub-God* (Maurice Renard, 1908) | 2015–2025* (not robust) | – |
| Collective minds | novum | Minds and machines | 20 | 2.1% | *Star Maker* (Olaf Stapledon, 1937) | – | – |
| Artificial life | novum | Life and the body | 23 | 2.5% | *Frankenstein; or, The Modern Prometheus* (Mary Shelley, 1818) | – | – |
| Genetic and reproductive engineering | novum | Life and the body | 69 | 7.4% | *The City of the Sun* (Tommaso Campanella, 1623) | 1985–2004 (robust) | – |
| Biological alteration | novum | Life and the body | 94 | 10.0% | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 1915–1934 (not robust) | – |
| Cyborgs and body modification | novum | Life and the body | 33 | 3.5% | *Scanners Live in Vain* (Cordwainer Smith, 1950) | 2020–2025* (robust) | – |
| Longevity and immortality | novum | Life and the body | 24 | 2.6% | *She* (H. Rider Haggard, 1886) | – | – |
| Non-human intelligence of Earth | novum | Life and the body | 25 | 2.7% | *Gulliver's Travels* (Jonathan Swift, 1726) | – | – |
| Space travel | novum | Space and contact | 67 | 7.2% | *A True Story* (Lucian of Samosata, 160) | 1890–1909 (not robust) | −0.6 (robust) |
| Space colonization | novum | Space and contact | 62 | 6.6% | *The Brick Moon* (Edward Everett Hale, 1869) | 2015–2025* (robust) | +0.5 (robust) |
| Alien contact | novum | Space and contact | 141 | 15.0% | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 1955–1974 (robust) | +1.0 (robust) |
| Alien invasion | novum | Space and contact | 35 | 3.8% | *The War of the Worlds* (H. G. Wells, 1897) | 1945–1964 (robust) | – |
| Interstellar civilization | novum | Space and contact | 67 | 7.2% | *Galactic Patrol* (E. E. Smith, 1937) | 1980–1999 (robust) | +0.6 (robust) |
| Artifacts and megastructures | novum | Space and contact | 52 | 5.6% | *The Universal Library* (Kurd Lasswitz, 1904) | 2020–2025* (not robust) | +0.5 (robust) |
| Alien worlds | novum | Space and contact | 65 | 7.0% | *A True Story* (Lucian of Samosata, 160) | 1910–1929 (robust) | – |
| Time travel | novum | Time, reality and physics | 93 | 9.9% | *The Year 2440* (Louis-Sébastien Mercier, 1771) | 1925–1944 (not robust) | – |
| Alternate history | novum | Time, reality and physics | 29 | 3.1% | *Napoleon and the Conquest of the World* (Louis Geoffroy, 1836) | – | – |
| Parallel worlds and dimensions | novum | Time, reality and physics | 34 | 3.6% | *The Blazing World* (Margaret Cavendish, 1666) | 1930–1949 (not robust) | – |
| Deep time and the far future | novum | Time, reality and physics | 47 | 5.0% | *The Last Man* (Jean-Baptiste Cousin de Grainville, 1805) | 1905–1924 (robust) | – |
| New physics and cosmic phenomena | novum | Time, reality and physics | 39 | 4.2% | *In the Days of the Comet* (H. G. Wells, 1906) | 1995–2014 (robust) | – |
| Alternative society | novum | Social orders and conflict | 267 | 28.6% | *Utopia* (Thomas More, 1516) | 1890–1909 (not robust) | −1.4 (robust) |
| Social engineering | novum | Social orders and conflict | 89 | 9.5% | *The World as It Shall Be* (Émile Souvestre, 1846) | 2005–2024 (robust) | +0.5 (robust) |
| Future war | novum | Social orders and conflict | 59 | 6.3% | *A True Story* (Lucian of Samosata, 160) | 1890–1909 (not robust) | – |
| Natural and cosmic catastrophe | novum | Catastrophe and collapse | 31 | 3.3% | *The Year 4338* (Vladimir Odoevsky, 1835) | 1895–1914 (not robust) | – |
| Nuclear catastrophe | novum | Catastrophe and collapse | 39 | 4.2% | *The World Set Free* (H. G. Wells, 1913) | 1945–1964 (robust) | – |
| Climate change | novum | Catastrophe and collapse | 5 | 0.5% | *The Sea and Summer* (George Turner, 1987) | – | – |
| Ecological crisis | novum | Catastrophe and collapse | 26 | 2.8% | *After London; or, Wild England* (Richard Jefferies, 1885) | – | – |
| Pandemic | novum | Catastrophe and collapse | 26 | 2.8% | *The Last Man* (Mary Shelley, 1826) | – | – |
| After the collapse | novum | Catastrophe and collapse | 78 | 8.4% | *The Last Man* (Mary Shelley, 1826) | 2015–2025* (robust) | +0.6 (robust) |
| Psychic powers | novum | Other speculative elements | 69 | 7.4% | *The Lifted Veil* (George Eliot, 1859) | 1940–1959 (robust) | – |
| Unexplored Earth | novum | Other speculative elements | 30 | 3.2% | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 1860–1879 (not robust) | −1.2 (robust) |
| Environmental engineering | novum | Other speculative elements | 21 | 2.3% | *The Year 4338* (Vladimir Odoevsky, 1835) | – | – |
| Extraordinary invention | novum | Other speculative elements | 29 | 3.1% | *The Discovery of the Austral Continent by a Flying Man* (Restif de la Bretonne, 1781) | – | – |
| Organized science | novum | Other speculative elements | 29 | 3.1% | *The City of the Sun* (Tommaso Campanella, 1623) | – | – |
| Identity | question | Self and mind | 122 | 13.1% | *Strange Case of Dr Jekyll and Mr Hyde* (Robert Louis Stevenson, 1886) | 2020–2025* (not robust) | +1.3 (robust) |
| Consciousness | question | Self and mind | 19 | 2.0% | *The Invention of Morel* (Adolfo Bioy Casares, 1940) | – | – |
| Memory | question | Self and mind | 47 | 5.0% | *The Scarlet Plague* (Jack London, 1912) | 2020–2025* (robust) | +0.8 (robust) |
| Mortality | question | Self and mind | 85 | 9.1% | *The Last Man* (Jean-Baptiste Cousin de Grainville, 1805) | 1990–2009 (robust) | – |
| Embodiment | question | Self and mind | 64 | 6.8% | *Rappaccini's Daughter* (Nathaniel Hawthorne, 1844) | 1985–2004 (robust) | – |
| Personhood | question | Self and mind | 71 | 7.5% | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 2020–2025* (robust) | +0.9 (robust) |
| Human nature | question | Self and mind | 91 | 9.8% | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 1885–1904 (robust) | – |
| Otherness | question | Encounter and otherness | 119 | 12.6% | *The Life and Adventures of Peter Wilkins, a Cornish Man* (Robert Paltock, 1750) | 1945–1964 (not robust) | +0.7 (robust) |
| Language and communication | question | Encounter and otherness | 50 | 5.3% | *The Man in the Moone* (Francis Godwin, 1638) | 2020–2025* (robust) | +0.7 (robust) |
| Empathy | question | Encounter and otherness | 28 | 3.0% | *Vintage Season* (C. L. Moore et al., 1946) | – | – |
| State power | question | Power and society | 131 | 14.0% | *Gulliver's Travels* (Jonathan Swift, 1726) | 2015–2025* (not robust) | +0.9 (robust) |
| Freedom and control | question | Power and society | 107 | 11.4% | *A Modern Utopia* (H. G. Wells, 1904) | 1970–1989 (not robust) | +1.0 (robust) |
| Resistance and revolution | question | Power and society | 79 | 8.5% | *A Journal of Forty-Eight Hours of the Year 1945* (Kylas Chunder Dutt, 1835) | 1915–1934 (robust) | – |
| Inequality and class | question | Power and society | 67 | 7.2% | *Utopia* (Thomas More, 1516) | 1880–1899 (not robust) | – |
| Corporate power | question | Power and society | 66 | 7.1% | *The World as It Shall Be* (Émile Souvestre, 1846) | 2020–2025* (robust) | +0.6 (robust) |
| Colonialism and empire | question | Power and society | 85 | 9.1% | *Niels Klim's Underground Travels* (Ludvig Holberg, 1741) | 1880–1899 (not robust) | – |
| War and violence | question | Power and society | 152 | 16.3% | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 2020–2025* (not robust) | +0.6 (not robust) |
| Justice and vengeance | question | Power and society | 47 | 5.0% | *Utopia* (Thomas More, 1516) | 2000–2019 (robust) | – |
| Media and consumerism | question | Power and society | 33 | 3.5% | *The Twentieth Century* (Albert Robida, 1882) | 2020–2025* (not robust) | – |
| The good society | question | Power and society | 131 | 14.0% | *Utopia* (Thomas More, 1516) | 1860–1879 (not robust) | −1.7 (robust) |
| Collective response | question | Power and society | 39 | 4.2% | *The Last Man* (Mary Shelley, 1826) | 2020–2025* (robust) | – |
| Alienation | question | Power and society | 63 | 6.7% | *The Lifted Veil* (George Eliot, 1859) | 1945–1964 (not robust) | – |
| Labour and automation | question | Power and society | 23 | 2.5% | *Storia filosofica dei secoli futuri* (Ippolito Nievo, 1860) | – | – |
| Heroism and leadership | question | Power and society | 73 | 7.8% | *The Reign of George VI, 1900-1925* (Anonymous, 1763) | 1930–1949 (not robust) | – |
| Gender and sexuality | question | Identity and belonging | 112 | 12.0% | *The Blazing World* (Margaret Cavendish, 1666) | 1865–1884 (not robust) | – |
| Race and racism | question | Identity and belonging | 42 | 4.5% | *The Narrative of Arthur Gordon Pym of Nantucket* (Edgar Allan Poe, 1837) | 2015–2025* (robust) | – |
| Religion and faith | question | Identity and belonging | 139 | 14.9% | *Utopia* (Thomas More, 1516) | 1980–1999 (not robust) | – |
| Family and reproduction | question | Identity and belonging | 89 | 9.5% | *The City of the Sun* (Tommaso Campanella, 1623) | 2015–2025* (robust) | +0.8 (robust) |
| Love and desire | question | Identity and belonging | 94 | 10.1% | *The Life and Adventures of Peter Wilkins, a Cornish Man* (Robert Paltock, 1750) | 1870–1889 (not robust) | −0.7 (robust) |
| Displacement and exile | question | Identity and belonging | 31 | 3.3% | *Journey to the Land of Israel in the Year 5800* (Elhanan Leib Lewinsky, 1892) | 2015–2025* (robust) | – |
| Nation and nationalism | question | Identity and belonging | 70 | 7.5% | *The Reign of George VI, 1900-1925* (Anonymous, 1763) | 1860–1879 (not robust) | −1.2 (robust) |
| Childhood and youth | question | Identity and belonging | 61 | 6.5% | *The Adventures of Mr. Nicholas Wisdom* (Ignacy Krasicki, 1776) | 2000–2019 (robust) | +0.7 (robust) |
| Scientific responsibility | question | Knowledge, culture and progress | 82 | 8.8% | *Frankenstein; or, The Modern Prometheus* (Mary Shelley, 1818) | 1880–1899 (not robust) | – |
| Limits of knowledge | question | Knowledge, culture and progress | 42 | 4.5% | *The Blazing World* (Margaret Cavendish, 1666) | 1890–1909 (not robust) | – |
| Reality and illusion | question | Knowledge, culture and progress | 65 | 7.0% | *A True Story* (Lucian of Samosata, 160) | 1865–1884 (not robust) | – |
| Technology and progress | question | Knowledge, culture and progress | 163 | 17.4% | *New Atlantis* (Francis Bacon, 1626) | 1860–1879 (not robust) | −2.9 (robust) |
| Determinism and free will | question | Knowledge, culture and progress | 62 | 6.6% | *Uchronie (l'utopie dans l'histoire)* (Charles Renouvier, 1857) | 1940–1959 (robust) | – |
| Cosmic meaning | question | Knowledge, culture and progress | 72 | 7.7% | *The Dream* (Johannes Kepler, 1634) | 1895–1914 (robust) | – |
| Discovery and wonder | question | Knowledge, culture and progress | 104 | 11.0% | *New Atlantis* (Francis Bacon, 1626) | 1860–1879 (not robust) | −1.5 (robust) |
| Art and culture | question | Knowledge, culture and progress | 75 | 8.0% | *A True Story* (Lucian of Samosata, 160) | 1975–1994 (robust) | +0.6 (robust) |
| Ecology and nature | question | World, survival and the long view | 50 | 5.3% | *After London; or, Wild England* (Richard Jefferies, 1885) | 2020–2025* (robust) | +0.7 (robust) |
| Survival | question | World, survival and the long view | 91 | 9.8% | *A Short Account of a Remarkable Aerial Voyage and Discovery of a New Planet* (Willem Bilderdijk, 1813) | 1945–1964 (not robust) | – |
| Evolution and transcendence | question | World, survival and the long view | 103 | 11.0% | *The Discovery of the Austral Continent by a Flying Man* (Restif de la Bretonne, 1781) | 1895–1914 (not robust) | – |
| History and civilization | question | World, survival and the long view | 110 | 11.8% | *The Last Man* (Jean-Baptiste Cousin de Grainville, 1805) | 1860–1879 (not robust) | −0.6 (robust) |

**Table 5. Share of each code per era**

Works per era: 1810–1829 4, 1830–1849 10, 1850–1869 14, 1870–1889 28, 1890–1909 45, 1910–1929 59, 1930–1949 85, 1950–1969 187, 1970–1989 229, 1990–2009 177, 2010–2025 76.

| Code | 1810–1829 | 1830–1849 | 1850–1869 | 1870–1889 | 1890–1909 | 1910–1929 | 1930–1949 | 1950–1969 | 1970–1989 | 1990–2009 | 2010–2025* |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Artificial intelligence | · | 0.0% | 0.0% | 3.6% | 0.0% | 0.0% | 3.5% | 4.8% | 7.5% | 12.5% | 17.1% |
| Robots and androids | · | 0.0% | 14.3% | 3.6% | 0.0% | 6.8% | 4.6% | 8.0% | 5.3% | 2.8% | 17.1% |
| Networks and cyberspace | · | 0.0% | 0.0% | 3.6% | 2.2% | 0.0% | 1.2% | 0.0% | 4.3% | 6.8% | 5.3% |
| Simulated reality | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 3.5% | 2.7% | 3.9% | 2.8% | 3.9% |
| Mind uploading and transfer | · | 0.0% | 0.0% | 0.0% | 2.2% | 1.7% | 4.7% | 3.2% | 3.9% | 7.9% | 6.6% |
| Collective minds | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 1.2% | 2.7% | 3.5% | 2.3% | 2.6% |
| Artificial life | · | 0.0% | 7.1% | 0.0% | 0.0% | 6.8% | 8.2% | 1.6% | 0.9% | 1.7% | 2.6% |
| Genetic and reproductive engineering | · | 10.0% | 0.0% | 3.6% | 0.0% | 1.7% | 7.1% | 4.3% | 10.1% | 13.6% | 5.3% |
| Biological alteration | · | 10.0% | 0.0% | 14.3% | 8.9% | 15.3% | 10.6% | 11.8% | 7.0% | 10.7% | 9.2% |
| Cyborgs and body modification | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 2.7% | 6.5% | 4.5% | 6.6% |
| Longevity and immortality | · | 0.0% | 0.0% | 7.1% | 0.0% | 3.4% | 1.2% | 3.7% | 2.6% | 2.8% | 1.3% |
| Non-human intelligence of Earth | · | 0.0% | 0.0% | 3.6% | 4.4% | 8.5% | 1.2% | 0.5% | 1.8% | 2.8% | 2.6% |
| Space travel | · | 10.0% | 21.4% | 3.6% | 20.0% | 5.1% | 4.7% | 8.6% | 4.8% | 3.4% | 5.3% |
| Space colonization | · | 0.0% | 7.1% | 0.0% | 2.2% | 1.7% | 2.4% | 6.9% | 8.7% | 9.6% | 9.2% |
| Alien contact | · | 0.0% | 0.0% | 0.0% | 11.1% | 5.1% | 14.0% | 19.8% | 19.8% | 14.6% | 11.8% |
| Alien invasion | · | 0.0% | 0.0% | 0.0% | 2.2% | 0.0% | 2.4% | 8.0% | 3.5% | 3.4% | 3.9% |
| Interstellar civilization | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 2.4% | 7.0% | 12.7% | 9.0% | 9.2% |
| Artifacts and megastructures | · | 0.0% | 0.0% | 0.0% | 2.2% | 6.8% | 4.7% | 4.3% | 8.3% | 5.7% | 7.9% |
| Alien worlds | · | 10.0% | 7.1% | 3.6% | 6.7% | 17.0% | 9.4% | 5.4% | 7.5% | 4.0% | 2.6% |
| Time travel | · | 20.0% | 7.1% | 14.3% | 6.7% | 8.4% | 11.6% | 12.3% | 11.4% | 6.2% | 7.9% |
| Alternate history | · | 10.0% | 7.1% | 0.0% | 0.0% | 0.0% | 2.4% | 1.6% | 2.6% | 6.8% | 5.3% |
| Parallel worlds and dimensions | · | 0.0% | 0.0% | 3.6% | 4.4% | 0.0% | 5.9% | 2.7% | 4.0% | 5.7% | 1.3% |
| Deep time and the far future | · | 0.0% | 7.1% | 3.6% | 8.9% | 8.5% | 5.9% | 7.0% | 4.4% | 3.4% | 1.3% |
| New physics and cosmic phenomena | · | 0.0% | 0.0% | 0.0% | 4.4% | 1.7% | 2.4% | 4.3% | 3.5% | 7.4% | 6.6% |
| Alternative society | · | 60.0% | 35.7% | 32.1% | 48.9% | 28.8% | 28.3% | 22.9% | 25.0% | 26.0% | 28.9% |
| Social engineering | · | 10.0% | 0.0% | 0.0% | 2.2% | 6.8% | 9.4% | 12.8% | 9.7% | 11.9% | 10.5% |
| Future war | · | 0.0% | 0.0% | 10.7% | 15.6% | 3.4% | 14.1% | 3.2% | 4.8% | 5.7% | 7.9% |
| Natural and cosmic catastrophe | · | 10.0% | 0.0% | 0.0% | 6.7% | 10.1% | 5.9% | 3.2% | 1.3% | 1.7% | 5.3% |
| Nuclear catastrophe | · | 0.0% | 0.0% | 0.0% | 0.0% | 3.4% | 2.4% | 9.6% | 6.1% | 1.7% | 0.0% |
| Climate change | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.4% | 1.7% | 1.3% |
| Ecological crisis | · | 0.0% | 0.0% | 3.6% | 0.0% | 1.7% | 0.0% | 2.7% | 4.4% | 2.3% | 6.6% |
| Pandemic | · | 0.0% | 0.0% | 0.0% | 0.0% | 3.4% | 2.4% | 2.1% | 2.6% | 5.0% | 2.6% |
| After the collapse | · | 0.0% | 0.0% | 3.6% | 4.4% | 5.1% | 9.4% | 10.2% | 8.3% | 7.9% | 14.5% |
| Psychic powers | · | 0.0% | 7.1% | 0.0% | 2.2% | 3.4% | 9.4% | 12.3% | 8.3% | 5.1% | 7.9% |
| Unexplored Earth | · | 10.0% | 21.4% | 21.4% | 8.9% | 15.2% | 2.4% | 0.5% | 0.0% | 0.6% | 0.0% |
| Environmental engineering | · | 10.0% | 0.0% | 7.1% | 6.7% | 8.5% | 3.5% | 0.5% | 0.9% | 1.1% | 2.6% |
| Extraordinary invention | · | 10.0% | 21.4% | 14.3% | 6.7% | 5.1% | 5.9% | 1.6% | 0.4% | 2.3% | 1.3% |
| Organized science | · | 10.0% | 0.0% | 10.7% | 11.1% | 1.7% | 1.2% | 4.3% | 0.4% | 2.3% | 0.0% |
| Identity | · | 0.0% | 0.0% | 3.6% | 4.4% | 3.4% | 8.2% | 11.2% | 18.8% | 17.5% | 19.7% |
| Consciousness | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 1.2% | 0.5% | 1.3% | 5.7% | 5.3% |
| Memory | · | 0.0% | 0.0% | 0.0% | 0.0% | 1.7% | 4.7% | 3.2% | 4.8% | 6.8% | 17.1% |
| Mortality | · | 0.0% | 7.1% | 7.1% | 4.4% | 8.5% | 4.7% | 11.2% | 8.8% | 13.5% | 5.3% |
| Embodiment | · | 10.0% | 0.0% | 0.0% | 2.2% | 5.1% | 5.9% | 5.9% | 10.0% | 9.6% | 3.9% |
| Personhood | · | 0.0% | 0.0% | 7.1% | 2.2% | 5.1% | 3.5% | 5.9% | 6.2% | 10.7% | 19.7% |
| Human nature | · | 10.0% | 7.1% | 10.7% | 13.3% | 13.6% | 11.8% | 13.4% | 5.7% | 7.9% | 3.9% |
| Otherness | · | 10.0% | 0.0% | 3.6% | 6.7% | 10.1% | 15.2% | 16.1% | 11.0% | 13.4% | 17.1% |
| Language and communication | · | 0.0% | 0.0% | 0.0% | 0.0% | 3.4% | 8.2% | 3.7% | 5.2% | 6.2% | 13.2% |
| Empathy | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 1.2% | 2.7% | 4.4% | 3.4% | 7.9% |
| State power | · | 10.0% | 7.1% | 0.0% | 4.4% | 8.5% | 13.0% | 12.8% | 18.0% | 17.5% | 17.1% |
| Freedom and control | · | 0.0% | 0.0% | 0.0% | 4.4% | 5.1% | 13.0% | 12.2% | 16.7% | 11.3% | 13.2% |
| Resistance and revolution | · | 10.0% | 7.1% | 0.0% | 17.8% | 13.6% | 10.6% | 7.5% | 7.0% | 7.9% | 10.5% |
| Inequality and class | · | 0.0% | 0.0% | 10.7% | 13.3% | 5.1% | 3.5% | 4.3% | 4.4% | 13.6% | 10.5% |
| Corporate power | · | 10.0% | 0.0% | 3.6% | 6.7% | 6.8% | 2.4% | 2.7% | 6.1% | 13.0% | 17.1% |
| Colonialism and empire | · | 20.0% | 21.4% | 7.1% | 15.6% | 1.7% | 4.7% | 4.8% | 9.2% | 12.5% | 14.5% |
| War and violence | · | 0.0% | 7.1% | 25.0% | 15.6% | 11.9% | 20.0% | 16.6% | 14.9% | 17.0% | 19.7% |
| Justice and vengeance | · | 0.0% | 0.0% | 3.6% | 0.0% | 3.4% | 1.2% | 6.4% | 3.1% | 9.1% | 9.2% |
| Media and consumerism | · | 0.0% | 0.0% | 3.6% | 2.2% | 1.7% | 2.4% | 5.4% | 3.1% | 3.4% | 6.6% |
| The good society | · | 40.0% | 35.7% | 17.9% | 31.1% | 18.7% | 16.5% | 7.0% | 13.6% | 9.0% | 6.6% |
| Collective response | · | 0.0% | 0.0% | 3.6% | 4.4% | 1.7% | 1.2% | 4.8% | 4.4% | 5.1% | 6.6% |
| Alienation | · | 0.0% | 7.1% | 0.0% | 8.9% | 3.4% | 4.7% | 10.2% | 10.5% | 4.0% | 2.6% |
| Labour and automation | · | 0.0% | 14.3% | 3.6% | 6.7% | 6.8% | 2.4% | 3.2% | 0.0% | 1.1% | 3.9% |
| Heroism and leadership | · | 10.0% | 0.0% | 3.6% | 4.4% | 6.8% | 11.8% | 10.7% | 7.0% | 8.5% | 3.9% |
| Gender and sexuality | · | 0.0% | 7.1% | 21.4% | 6.7% | 8.5% | 4.7% | 7.0% | 19.6% | 11.8% | 13.2% |
| Race and racism | · | 10.0% | 0.0% | 7.1% | 4.4% | 6.8% | 2.4% | 1.6% | 4.0% | 6.7% | 9.2% |
| Religion and faith | · | 0.0% | 14.3% | 14.3% | 8.9% | 6.8% | 14.1% | 18.2% | 16.2% | 15.3% | 9.2% |
| Family and reproduction | · | 0.0% | 0.0% | 7.1% | 4.4% | 3.4% | 5.9% | 4.8% | 13.1% | 13.0% | 17.1% |
| Love and desire | · | 20.0% | 21.4% | 25.0% | 4.4% | 23.7% | 13.0% | 8.0% | 7.9% | 7.2% | 9.2% |
| Displacement and exile | · | 0.0% | 0.0% | 0.0% | 4.4% | 0.0% | 0.0% | 3.7% | 3.1% | 4.5% | 9.2% |
| Nation and nationalism | · | 40.0% | 7.1% | 17.9% | 20.0% | 3.4% | 10.6% | 2.7% | 4.8% | 9.1% | 7.9% |
| Childhood and youth | · | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 4.7% | 8.6% | 7.5% | 9.6% | 7.9% |
| Scientific responsibility | · | 10.0% | 7.1% | 17.9% | 11.1% | 11.9% | 10.6% | 13.9% | 6.1% | 6.2% | 2.6% |
| Limits of knowledge | · | 10.0% | 0.0% | 3.6% | 8.9% | 1.7% | 7.1% | 3.2% | 4.8% | 4.5% | 2.6% |
| Reality and illusion | · | 30.0% | 0.0% | 10.7% | 0.0% | 6.8% | 8.2% | 5.9% | 7.9% | 8.5% | 3.9% |
| Technology and progress | · | 50.0% | 57.1% | 53.6% | 33.3% | 23.7% | 25.8% | 14.9% | 12.7% | 10.2% | 5.3% |
| Determinism and free will | · | 0.0% | 14.3% | 0.0% | 0.0% | 0.0% | 5.9% | 12.3% | 7.0% | 7.4% | 3.9% |
| Cosmic meaning | · | 0.0% | 7.1% | 0.0% | 13.3% | 13.5% | 8.2% | 10.2% | 6.1% | 6.2% | 3.9% |
| Discovery and wonder | · | 20.0% | 50.0% | 14.3% | 13.3% | 20.4% | 11.6% | 10.2% | 10.2% | 5.7% | 3.9% |
| Art and culture | · | 0.0% | 0.0% | 3.6% | 2.2% | 0.0% | 7.1% | 5.4% | 13.1% | 11.3% | 6.6% |
| Ecology and nature | · | 0.0% | 0.0% | 3.6% | 0.0% | 1.7% | 1.2% | 4.8% | 8.3% | 5.0% | 13.2% |
| Survival | · | 10.0% | 7.1% | 7.1% | 8.9% | 6.8% | 8.2% | 11.8% | 10.5% | 9.1% | 11.8% |
| Evolution and transcendence | · | 0.0% | 7.1% | 17.9% | 20.0% | 20.3% | 11.6% | 14.4% | 7.0% | 9.6% | 6.6% |
| History and civilization | · | 20.0% | 28.6% | 14.3% | 8.9% | 5.1% | 13.0% | 10.6% | 15.4% | 11.9% | 6.6% |

**Table 6. Life cycle of each novum: its modes over time**

The modes of the works that carry the code as a novum, in all and per period. Per period: originates or develops / conventional / subverts or satirizes. Conventional from: the first era in which conventional uses are half or more of the code's works (5 works or more).

| Novum | First work | originates | develops | conventional | subverts | satirizes | Before 1900 | 1900–1949 | 1950–1989 | 1990 on | Conventional from |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Artificial intelligence | *Erewhon* (Samuel Butler, 1872) | 1 | 43 | 15 | 1 | 5 | 1 / 0 / 0 | 2 / 1 / 0 | 19 / 3 / 4 | 22 / 11 / 2 | – |
| Robots and androids | *Storia filosofica dei secoli futuri* (Ippolito Nievo, 1860) | 3 | 38 | 8 | 5 | 3 | 3 / 0 / 0 | 7 / 0 / 1 | 19 / 4 / 5 | 12 / 4 / 2 | – |
| Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 6 | 16 | 6 | 0 | 1 | 1 / 0 / 0 | 2 / 0 / 0 | 7 / 2 / 1 | 12 / 4 / 0 | – |
| Simulated reality | *Elza pilóta vagy a tökéletes társadalom* (Mihály Babits, 1933) | 1 | 21 | 1 | 0 | 2 | – | 3 / 0 / 0 | 14 / 0 / 0 | 5 / 1 / 2 | – |
| Mind uploading and transfer | *Doctor Lerne, Sub-God* (Maurice Renard, 1908) | 1 | 33 | 6 | 0 | 0 | – | 5 / 1 / 0 | 12 / 3 / 0 | 17 / 2 / 0 | – |
| Collective minds | *Star Maker* (Olaf Stapledon, 1937) | 0 | 14 | 5 | 0 | 1 | – | 1 / 0 / 0 | 8 / 4 / 1 | 5 / 1 / 0 | – |
| Artificial life | *Frankenstein; or, The Modern Prometheus* (Mary Shelley, 1818) | 1 | 13 | 6 | 0 | 3 | 1 / 1 / 0 | 8 / 2 / 1 | 2 / 2 / 1 | 3 / 1 / 1 | – |
| Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 1 | 50 | 16 | 0 | 2 | 3 / 0 / 0 | 4 / 2 / 1 | 23 / 8 / 0 | 21 / 6 / 1 | – |
| Biological alteration | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 2 | 66 | 19 | 2 | 5 | 6 / 3 / 0 | 16 / 3 / 1 | 28 / 7 / 4 | 18 / 6 / 2 | – |
| Cyborgs and body modification | *Scanners Live in Vain* (Cordwainer Smith, 1950) | 0 | 25 | 6 | 0 | 2 | – | – | 17 / 1 / 2 | 8 / 5 / 0 | 1990–2009 |
| Longevity and immortality | *She* (H. Rider Haggard, 1886) | 0 | 18 | 4 | 0 | 2 | 1 / 0 / 1 | 3 / 0 / 0 | 9 / 3 / 1 | 5 / 1 / 0 | – |
| Non-human intelligence of Earth | *Gulliver's Travels* (Jonathan Swift, 1726) | 1 | 17 | 4 | 0 | 3 | 3 / 1 / 1 | 4 / 3 / 1 | 4 / 0 / 1 | 7 / 0 / 0 | – |
| Space travel | *A True Story* (Lucian of Samosata, 160) | 1 | 22 | 38 | 1 | 5 | 10 / 6 / 1 | 3 / 9 / 1 | 8 / 16 / 3 | 2 / 7 / 1 | 1890–1909 |
| Space colonization | *The Brick Moon* (Edward Everett Hale, 1869) | 2 | 31 | 29 | 0 | 0 | 1 / 0 / 0 | 4 / 0 / 0 | 18 / 15 / 0 | 10 / 14 / 0 | 1970–1989 |
| Alien contact | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 3 | 76 | 39 | 19 | 4 | 3 / 3 / 0 | 10 / 5 / 2 | 47 / 21 / 15 | 19 / 10 / 6 | – |
| Alien invasion | *The War of the Worlds* (H. G. Wells, 1897) | 1 | 17 | 10 | 5 | 2 | 1 / 0 / 0 | 2 / 0 / 0 | 10 / 8 / 5 | 5 / 2 / 2 | 1970–1989 |
| Interstellar civilization | *Galactic Patrol* (E. E. Smith, 1937) | 0 | 22 | 33 | 5 | 7 | – | 1 / 1 / 0 | 13 / 21 / 8 | 8 / 11 / 4 | 1950–1969 |
| Artifacts and megastructures | *The Universal Library* (Kurd Lasswitz, 1904) | 4 | 25 | 21 | 1 | 1 | – | 7 / 2 / 0 | 16 / 10 / 1 | 6 / 9 / 1 | 1950–1969 |
| Alien worlds | *A True Story* (Lucian of Samosata, 160) | 2 | 36 | 24 | 0 | 3 | 5 / 2 / 2 | 8 / 12 / 0 | 18 / 8 / 1 | 7 / 2 / 0 | 1910–1929 |
| Time travel | *The Year 2440* (Louis-Sébastien Mercier, 1771) | 6 | 50 | 32 | 1 | 4 | 6 / 5 / 0 | 9 / 7 / 0 | 28 / 17 / 4 | 13 / 3 / 1 | 1910–1929 |
| Alternate history | *Napoleon and the Conquest of the World* (Louis Geoffroy, 1836) | 2 | 19 | 7 | 0 | 1 | 2 / 0 / 0 | 2 / 0 / 0 | 7 / 2 / 0 | 10 / 5 / 1 | – |
| Parallel worlds and dimensions | *The Blazing World* (Margaret Cavendish, 1666) | 1 | 23 | 6 | 2 | 2 | 2 / 0 / 0 | 7 / 0 / 0 | 8 / 4 / 2 | 7 / 2 / 2 | 1950–1969 |
| Deep time and the far future | *The Last Man* (Jean-Baptiste Cousin de Grainville, 1805) | 3 | 35 | 4 | 1 | 4 | 5 / 0 / 0 | 10 / 2 / 0 | 17 / 1 / 5 | 6 / 1 / 0 | – |
| New physics and cosmic phenomena | *In the Days of the Comet* (H. G. Wells, 1906) | 2 | 26 | 4 | 1 | 6 | – | 5 / 0 / 0 | 8 / 2 / 6 | 15 / 2 / 1 | – |
| Alternative society | *Utopia* (Thomas More, 1516) | 4 | 170 | 51 | 8 | 34 | 20 / 11 / 13 | 38 / 11 / 6 | 70 / 14 / 16 | 46 / 15 / 7 | – |
| Social engineering | *The World as It Shall Be* (Émile Souvestre, 1846) | 2 | 69 | 13 | 0 | 5 | 0 / 0 / 1 | 10 / 3 / 0 | 40 / 3 / 3 | 21 / 7 / 1 | – |
| Future war | *A True Story* (Lucian of Samosata, 160) | 4 | 20 | 30 | 2 | 3 | 6 / 2 / 1 | 8 / 8 / 1 | 6 / 9 / 2 | 4 / 11 / 1 | 1930–1949 |
| Natural and cosmic catastrophe | *The Year 4338* (Vladimir Odoevsky, 1835) | 1 | 16 | 12 | 2 | 0 | 2 / 1 / 0 | 6 / 5 / 1 | 5 / 3 / 1 | 4 / 3 / 0 | 1910–1929 |
| Nuclear catastrophe | *The World Set Free* (H. G. Wells, 1913) | 1 | 13 | 25 | 0 | 0 | – | 3 / 1 / 0 | 10 / 22 / 0 | 1 / 2 / 0 | 1950–1969 |
| Climate change | *The Sea and Summer* (George Turner, 1987) | 0 | 4 | 1 | 0 | 0 | – | – | 1 / 0 / 0 | 3 / 1 / 0 | – |
| Ecological crisis | *After London; or, Wild England* (Richard Jefferies, 1885) | 0 | 13 | 13 | 0 | 0 | 1 / 0 / 0 | 0 / 1 / 0 | 7 / 8 / 0 | 5 / 4 / 0 | 1970–1989 |
| Pandemic | *The Last Man* (Mary Shelley, 1826) | 2 | 12 | 10 | 2 | 0 | 1 / 0 / 0 | 2 / 2 / 0 | 7 / 2 / 1 | 4 / 6 / 1 | – |
| After the collapse | *The Last Man* (Mary Shelley, 1826) | 1 | 41 | 30 | 3 | 3 | 2 / 0 / 0 | 9 / 3 / 1 | 18 / 15 / 5 | 13 / 12 / 0 | 1990–2009 |
| Psychic powers | *The Lifted Veil* (George Eliot, 1859) | 0 | 40 | 26 | 0 | 3 | 1 / 0 / 0 | 7 / 4 / 0 | 24 / 17 / 1 | 8 / 5 / 2 | 1950–1969 |
| Unexplored Earth | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 1 | 6 | 20 | 1 | 2 | 5 / 9 / 0 | 2 / 9 / 3 | 0 / 1 / 0 | 0 / 1 / 0 | 1870–1889 |
| Environmental engineering | *The Year 4338* (Vladimir Odoevsky, 1835) | 1 | 10 | 7 | 0 | 3 | 2 / 0 / 2 | 6 / 3 / 1 | 1 / 2 / 0 | 2 / 2 / 0 | – |
| Extraordinary invention | *The Discovery of the Austral Continent by a Flying Man* (Restif de la Bretonne, 1781) | 4 | 13 | 9 | 0 | 3 | 7 / 1 / 2 | 4 / 5 / 1 | 2 / 2 / 0 | 4 / 1 / 0 | 1930–1949 |
| Organized science | *The City of the Sun* (Tommaso Campanella, 1623) | 2 | 8 | 7 | 4 | 8 | 4 / 2 / 4 | 2 / 3 / 1 | 1 / 2 / 6 | 3 / 0 / 1 | – |

**Table 7. Strongest associations between codes**

Pairs in 5 works or more with a lift of 1.5 or more: how many times more often they occur together than chance would give. The first 15 were tested for robustness.

| Code | Code | Together | Expected | Lift | Robust |
|---|---|---|---|---|---|
| Reality and illusion | Simulated reality | 20 | 1.7 | 11.49 | robust |
| Ecological crisis | Ecology and nature | 14 | 1.4 | 10.09 | robust |
| Cyborgs and body modification | Embodiment | 20 | 2.2 | 8.85 | robust |
| Collective response | Natural and cosmic catastrophe | 10 | 1.3 | 7.74 | robust |
| Pandemic | After the collapse | 16 | 2.2 | 7.43 | robust |
| Media and consumerism | Networks and cyberspace | 7 | 1.0 | 6.86 | robust |
| Cosmic meaning | Deep time and the far future | 23 | 3.6 | 6.35 | robust |
| Non-human intelligence of Earth | Unexplored Earth | 5 | 0.8 | 6.23 | robust |
| Labour and automation | Robots and androids | 8 | 1.4 | 5.79 | robust |
| Collective response | Pandemic | 6 | 1.1 | 5.57 | robust |
| Personhood | Robots and androids | 24 | 4.2 | 5.50 | robust |
| Alternate history | Race and racism | 7 | 1.3 | 5.37 | robust |
| Corporate power | Networks and cyberspace | 11 | 2.0 | 5.34 | robust |
| Natural and cosmic catastrophe | Survival | 16 | 3.0 | 5.31 | robust |
| Future war | War and violence | 50 | 9.6 | 5.21 | robust |
| Limits of knowledge | New physics and cosmic phenomena | 9 | 1.8 | 5.13 | – |
| Longevity and immortality | Mortality | 11 | 2.2 | 5.07 | – |
| Freedom and control | Social engineering | 50 | 10.2 | 4.91 | – |
| Mind uploading and transfer | Networks and cyberspace | 6 | 1.2 | 4.86 | – |
| Inequality and class | Labour and automation | 8 | 1.7 | 4.84 | – |
| Deep time and the far future | Evolution and transcendence | 25 | 5.2 | 4.83 | – |
| Cyborgs and body modification | Networks and cyberspace | 5 | 1.0 | 4.82 | – |
| Identity | Mind uploading and transfer | 25 | 5.2 | 4.78 | – |
| Determinism and free will | Time travel | 29 | 6.2 | 4.70 | – |
| Artifacts and megastructures | Limits of knowledge | 11 | 2.3 | 4.70 | – |
| Nuclear catastrophe | After the collapse | 15 | 3.3 | 4.61 | – |
| Collective response | Ecological crisis | 5 | 1.1 | 4.60 | – |
| Collective minds | Evolution and transcendence | 10 | 2.2 | 4.54 | – |
| Discovery and wonder | Unexplored Earth | 15 | 3.3 | 4.53 | – |
| Artificial intelligence | Consciousness | 6 | 1.3 | 4.53 | – |
| Alien invasion | Survival | 15 | 3.4 | 4.39 | – |
| Pandemic | Survival | 11 | 2.5 | 4.38 | – |
| Environmental engineering | Technology and progress | 16 | 3.7 | 4.37 | – |
| Corporate power | Ecological crisis | 8 | 1.8 | 4.36 | – |
| Cosmic meaning | New physics and cosmic phenomena | 13 | 3.0 | 4.32 | – |
| Collective response | Survival | 16 | 3.8 | 4.21 | – |
| Ecology and nature | Pandemic | 6 | 1.4 | 4.20 | – |
| Alternate history | Nation and nationalism | 9 | 2.2 | 4.14 | – |
| Labour and automation | Resistance and revolution | 8 | 1.9 | 4.11 | – |
| Alternate history | History and civilization | 14 | 3.4 | 4.10 | – |

**Table 8. Most frequent pairs of codes**

The pairs that occur together most often, whatever the lift.

| Code | Code | Together | Expected | Lift |
|---|---|---|---|---|
| Alternative society | The good society | 112 | 37.4 | 2.99 |
| Alternative society | State power | 75 | 37.4 | 2.00 |
| Alternative society | Technology and progress | 63 | 46.5 | 1.35 |
| Alien contact | Otherness | 62 | 17.6 | 3.45 |
| Alternative society | Freedom and control | 60 | 30.5 | 1.96 |
| Alternative society | Gender and sexuality | 59 | 31.9 | 1.85 |
| Alternative society | Resistance and revolution | 53 | 22.6 | 2.35 |
| Future war | War and violence | 50 | 9.6 | 5.21 |
| Freedom and control | Social engineering | 50 | 10.2 | 4.91 |
| Alternative society | Social engineering | 47 | 25.4 | 1.85 |
| Alternative society | Inequality and class | 41 | 19.1 | 2.14 |
| Alternative society | Religion and faith | 41 | 39.7 | 1.03 |
| The good society | Technology and progress | 38 | 22.8 | 1.67 |
| Alternative society | War and violence | 37 | 43.4 | 0.85 |
| Resistance and revolution | State power | 35 | 11.1 | 3.16 |
| Freedom and control | State power | 35 | 15.0 | 2.33 |
| Alternative society | Nation and nationalism | 35 | 20.0 | 1.75 |
| Social engineering | State power | 33 | 12.5 | 2.64 |
| Alien contact | Discovery and wonder | 32 | 15.4 | 2.01 |
| After the collapse | Survival | 31 | 7.6 | 4.08 |

**Table 9. Gaps: pairs of codes that seldom meet**

Pairs expected in 3 works or more that occur in no more than a third of that: 347 pairs in all, 52 of them two novum codes (a work has at most three, so such pairs are rare by construction). 125 are expected in 6 works or more; shown, the 40 expected in most.

| Code | Code | Families | Together | Expected |
|---|---|---|---|---|
| Alternative society | Discovery and wonder | novum + question | 9 | 29.7 |
| Alternative society | Survival | novum + question | 4 | 26.0 |
| Alternative society | Mortality | novum + question | 8 | 24.3 |
| Alternative society | Scientific responsibility | novum + question | 7 | 23.4 |
| Identity | Technology and progress | question + question | 5 | 21.3 |
| Otherness | Technology and progress | question + question | 3 | 20.7 |
| Alternative society | Determinism and free will | novum + question | 5 | 17.7 |
| Family and reproduction | Technology and progress | question + question | 5 | 15.5 |
| Alternative society | Artifacts and megastructures | novum + novum | 4 | 14.8 |
| Discovery and wonder | State power | question + question | 1 | 14.6 |
| Alien contact | Time travel | novum + novum | 4 | 14.0 |
| Discovery and wonder | Identity | question + question | 2 | 13.6 |
| Alternative society | Deep time and the far future | novum + novum | 4 | 13.4 |
| Gender and sexuality | History and civilization | question + question | 1 | 13.2 |
| Discovery and wonder | Gender and sexuality | question + question | 1 | 12.5 |
| Personhood | Technology and progress | question + question | 4 | 12.4 |
| Evolution and transcendence | Gender and sexuality | question + question | 4 | 12.3 |
| The good society | Mortality | question + question | 1 | 11.9 |
| Discovery and wonder | Freedom and control | question + question | 1 | 11.9 |
| Evolution and transcendence | Freedom and control | question + question | 1 | 11.8 |
| Alien contact | After the collapse | novum + novum | 1 | 11.8 |
| The good society | Scientific responsibility | question + question | 3 | 11.5 |
| Alternative society | Mind uploading and transfer | novum + novum | 3 | 11.4 |
| Reality and illusion | Technology and progress | question + question | 3 | 11.3 |
| Otherness | Social engineering | question + novum | 3 | 11.3 |
| Alternative society | Collective response | novum + question | 3 | 11.1 |
| Biological alteration | Freedom and control | novum + question | 3 | 10.8 |
| Art and culture | The good society | question + question | 3 | 10.5 |
| Identity | Resistance and revolution | question + question | 2 | 10.3 |
| Alien contact | Inequality and class | novum + question | 1 | 10.1 |
| Otherness | Resistance and revolution | question + question | 1 | 10.1 |
| Alien invasion | Alternative society | novum + novum | 2 | 10.0 |
| Alien contact | Corporate power | novum + question | 0 | 10.0 |
| The good society | Personhood | question + question | 2 | 9.9 |
| Discovery and wonder | Family and reproduction | question + question | 2 | 9.9 |
| Discovery and wonder | Social engineering | question + novum | 0 | 9.9 |
| Gender and sexuality | Scientific responsibility | question + question | 3 | 9.8 |
| Evolution and transcendence | Social engineering | question + novum | 3 | 9.8 |
| Colonialism and empire | Freedom and control | question + question | 2 | 9.7 |
| Embodiment | Religion and faith | question + question | 3 | 9.5 |

**Table 10. Gaps of stance: a code that seldom takes a sign**

Combinations of code and stance sign expected in 3 works or more that occur in 1 or none.

| Code | Axis | Sign | Observed | Expected |
|---|---|---|---|---|
| Ecological crisis | society | zero | 1 | 10.7 |
| Survival | society | positive | 0 | 9.8 |
| Ecological crisis | novum | zero | 0 | 8.2 |
| Corporate power | society | positive | 1 | 7.1 |
| Reality and illusion | society | positive | 1 | 7.0 |
| Embodiment | society | positive | 1 | 6.9 |
| Environmental engineering | novum | zero | 0 | 6.6 |
| Longevity and immortality | horizon | negative | 1 | 6.1 |
| Environmental engineering | horizon | negative | 1 | 5.1 |
| Nuclear catastrophe | society | positive | 1 | 4.2 |
| Alien invasion | society | positive | 0 | 3.8 |
| Cyborgs and body modification | society | positive | 0 | 3.6 |
| Media and consumerism | society | positive | 1 | 3.6 |
| Networks and cyberspace | society | positive | 0 | 3.1 |
| Empathy | society | positive | 1 | 3.0 |

## 2. Stance

Question 2: where science fiction expressed fear and where hope, by theme and by period.

**Table 11. Stance of the corpus per era**

Society: how the work judges the society it shows. Novum: how it judges its speculative element. Horizon: where its ending points.

| Era | Works | Society | Novum | Horizon |
|---|---|---|---|---|
| before 1810 | 21 | +0.71 ± 0.22 (21) | +0.71 ± 0.23 (21) | +0.55 ± 0.25 (20) |
| 1810–1829 | 4 | – | – | – |
| 1830–1849 | 10 | −0.10 ± 0.41 (10) | −0.20 ± 0.44 (10) | +0.10 ± 0.23 (10) |
| 1850–1869 | 14 | +0.29 ± 0.19 (14) | +0.86 ± 0.31 (14) | +0.64 ± 0.32 (14) |
| 1870–1889 | 28 | −0.07 ± 0.18 (28) | −0.11 ± 0.21 (28) | 0.00 ± 0.23 (27) |
| 1890–1909 | 45 | +0.07 ± 0.18 (45) | +0.20 ± 0.23 (45) | +0.44 ± 0.17 (43) |
| 1910–1929 | 59 | −0.24 ± 0.12 (59) | −0.12 ± 0.16 (59) | +0.26 ± 0.12 (58) |
| 1930–1949 | 85 | −0.33 ± 0.11 (85) | −0.37 ± 0.14 (85) | +0.04 ± 0.11 (82) |
| 1950–1969 | 187 | −0.51 ± 0.06 (187) | −0.35 ± 0.08 (187) | +0.15 ± 0.07 (183) |
| 1970–1989 | 229 | −0.60 ± 0.06 (229) | −0.33 ± 0.07 (229) | +0.10 ± 0.06 (218) |
| 1990–2009 | 177 | −0.75 ± 0.06 (177) | −0.49 ± 0.08 (177) | +0.14 ± 0.07 (169) |
| 2010–2025* | 76 | −0.86 ± 0.10 (76) | −0.49 ± 0.13 (76) | +0.34 ± 0.10 (73) |
| all | 935 | −0.48 ± 0.03 (935) | −0.29 ± 0.04 (935) | +0.17 ± 0.03 (901) |

**Table 12. Society and horizon per era, under the variants**

The era means of the table above recomputed with works weighted by level (core 3, relevant 2, context 1) and with each series counted as its first volume. Means only; eras with fewer than 5 works are shown as ·.

| Era | Society, base | Horizon, base | Society, weighted by level | Horizon, weighted by level | Society, each series as one work | Horizon, each series as one work |
|---|---|---|---|---|---|---|
| 1810–1829 | · | · | · | · | · | · |
| 1830–1849 | −0.10 | +0.10 | +0.13 | +0.13 | −0.10 | +0.10 |
| 1850–1869 | +0.29 | +0.64 | +0.28 | +0.72 | +0.31 | +0.54 |
| 1870–1889 | −0.07 | 0.00 | −0.21 | −0.17 | −0.07 | 0.00 |
| 1890–1909 | +0.07 | +0.44 | +0.05 | +0.44 | +0.07 | +0.44 |
| 1910–1929 | −0.24 | +0.26 | −0.26 | +0.21 | −0.21 | +0.20 |
| 1930–1949 | −0.33 | +0.04 | −0.38 | −0.08 | −0.37 | −0.04 |
| 1950–1969 | −0.51 | +0.15 | −0.52 | +0.14 | −0.51 | +0.15 |
| 1970–1989 | −0.60 | +0.10 | −0.61 | +0.11 | −0.60 | +0.03 |
| 1990–2009 | −0.75 | +0.14 | −0.76 | +0.13 | −0.77 | +0.06 |
| 2010–2025* | −0.86 | +0.34 | −0.88 | +0.34 | −0.81 | +0.32 |

**Table 13. Stance per level of relevance**

Core works are those the histories treat as landmarks; context works represent their time and place (protocol, section 4).

| Level | Works | Society | Novum | Horizon |
|---|---|---|---|---|
| core | 72 | −0.57 ± 0.12 (72) | −0.31 ± 0.15 (72) | −0.07 ± 0.11 (72) |
| relevant | 285 | −0.41 ± 0.06 (285) | −0.18 ± 0.07 (285) | +0.19 ± 0.06 (280) |
| context | 578 | −0.51 ± 0.04 (578) | −0.35 ± 0.05 (578) | +0.19 ± 0.04 (549) |

**Table 14. Stance by code over the whole corpus**

Codes in 5 works or more, sorted by the horizon mean. Robust: tested for codes in 30 works or more whose mean is at least two standard errors from 0; "–" for the others.

| Code | Works | Society | Novum | Horizon | Society robust | Horizon robust |
|---|---|---|---|---|---|---|
| Environmental engineering | 21 | +0.29 ± 0.32 (21) | +0.38 ± 0.35 (21) | +0.95 ± 0.21 (20) | – | – |
| The good society | 131 | +0.40 ± 0.11 (131) | +0.45 ± 0.11 (131) | +0.70 ± 0.08 (125) | robust | robust |
| Longevity and immortality | 24 | −0.63 ± 0.16 (24) | −0.09 ± 0.22 (24) | +0.58 ± 0.13 (24) | – | – |
| Future war | 59 | −0.56 ± 0.12 (59) | −0.44 ± 0.16 (59) | +0.55 ± 0.13 (58) | robust | robust |
| Discovery and wonder | 104 | +0.05 ± 0.06 (104) | +0.68 ± 0.09 (104) | +0.54 ± 0.08 (99) | – | robust |
| Heroism and leadership | 73 | −0.62 ± 0.09 (73) | −0.15 ± 0.13 (73) | +0.50 ± 0.10 (70) | robust | robust |
| Organized science | 29 | +0.38 ± 0.21 (29) | +0.38 ± 0.23 (29) | +0.46 ± 0.24 (28) | – | – |
| Space colonization | 62 | −0.55 ± 0.09 (62) | +0.01 ± 0.12 (62) | +0.46 ± 0.10 (59) | robust | robust |
| Space travel | 67 | −0.12 ± 0.09 (67) | +0.49 ± 0.14 (67) | +0.42 ± 0.12 (64) | – | robust |
| Extraordinary invention | 29 | −0.03 ± 0.13 (29) | +0.31 ± 0.19 (29) | +0.41 ± 0.16 (29) | – | – |
| Interstellar civilization | 67 | −0.55 ± 0.09 (67) | +0.03 ± 0.10 (67) | +0.41 ± 0.09 (66) | robust | robust |
| Collective minds | 20 | −0.15 ± 0.13 (20) | +0.25 ± 0.20 (20) | +0.40 ± 0.15 (20) | – | – |
| Climate change | 5 | −1.40 ± 0.40 (5) | −1.20 ± 0.37 (5) | +0.40 ± 0.51 (5) | – | – |
| Empathy | 28 | −0.57 ± 0.14 (28) | −0.47 ± 0.21 (28) | +0.39 ± 0.16 (28) | – | – |
| Labour and automation | 23 | −0.61 ± 0.28 (23) | −0.13 ± 0.30 (23) | +0.39 ± 0.22 (23) | – | – |
| Resistance and revolution | 79 | −1.08 ± 0.13 (79) | −0.54 ± 0.15 (79) | +0.39 ± 0.11 (77) | robust | robust |
| Non-human intelligence of Earth | 25 | −0.20 ± 0.14 (25) | −0.04 ± 0.19 (25) | +0.38 ± 0.17 (24) | – | – |
| Technology and progress | 163 | −0.20 ± 0.09 (163) | +0.01 ± 0.11 (163) | +0.37 ± 0.08 (158) | not robust | robust |
| Childhood and youth | 61 | −0.82 ± 0.12 (61) | −0.54 ± 0.15 (61) | +0.34 ± 0.12 (59) | robust | robust |
| Alien worlds | 65 | −0.22 ± 0.08 (65) | +0.29 ± 0.11 (65) | +0.34 ± 0.10 (62) | robust | not robust |
| Mind uploading and transfer | 40 | −0.48 ± 0.12 (40) | −0.25 ± 0.15 (40) | +0.33 ± 0.11 (39) | robust | not robust |
| Survival | 91 | −0.49 ± 0.07 (91) | −1.00 ± 0.12 (91) | +0.31 ± 0.10 (89) | robust | robust |
| Collective response | 39 | −0.36 ± 0.12 (39) | −0.95 ± 0.22 (39) | +0.31 ± 0.19 (39) | robust | – |
| Gender and sexuality | 112 | −0.41 ± 0.10 (112) | −0.12 ± 0.10 (112) | +0.28 ± 0.09 (106) | robust | robust |
| Ecology and nature | 50 | −0.50 ± 0.15 (50) | −0.44 ± 0.17 (50) | +0.28 ± 0.15 (48) | robust | – |
| War and violence | 152 | −0.52 ± 0.08 (152) | −0.37 ± 0.09 (152) | +0.28 ± 0.08 (149) | robust | robust |
| Psychic powers | 69 | −0.70 ± 0.09 (69) | −0.16 ± 0.13 (69) | +0.28 ± 0.11 (69) | robust | not robust |
| Genetic and reproductive engineering | 69 | −0.52 ± 0.12 (69) | −0.36 ± 0.14 (69) | +0.26 ± 0.11 (69) | robust | not robust |
| Parallel worlds and dimensions | 34 | −0.26 ± 0.16 (34) | 0.00 ± 0.16 (34) | +0.24 ± 0.17 (33) | – | – |
| Time travel | 93 | −0.34 ± 0.09 (93) | −0.10 ± 0.09 (93) | +0.24 ± 0.10 (92) | robust | robust |
| Alternative society | 267 | −0.49 ± 0.09 (267) | −0.25 ± 0.08 (267) | +0.23 ± 0.06 (256) | robust | robust |
| Family and reproduction | 89 | −0.56 ± 0.11 (89) | −0.46 ± 0.12 (89) | +0.23 ± 0.10 (87) | robust | not robust |
| After the collapse | 78 | −0.92 ± 0.10 (78) | −1.29 ± 0.11 (78) | +0.22 ± 0.12 (74) | robust | – |
| Alien invasion | 35 | −0.54 ± 0.13 (35) | −1.26 ± 0.16 (35) | +0.21 ± 0.15 (33) | robust | – |
| Nation and nationalism | 70 | −0.30 ± 0.14 (70) | −0.07 ± 0.16 (70) | +0.21 ± 0.14 (66) | robust | – |
| Colonialism and empire | 85 | −0.60 ± 0.10 (85) | −0.07 ± 0.13 (85) | +0.21 ± 0.10 (81) | robust | not robust |
| Artificial intelligence | 65 | −0.52 ± 0.10 (65) | −0.23 ± 0.11 (65) | +0.21 ± 0.11 (63) | robust | – |
| Identity | 122 | −0.50 ± 0.07 (122) | −0.20 ± 0.08 (122) | +0.20 ± 0.08 (118) | robust | not robust |
| Otherness | 119 | −0.35 ± 0.06 (119) | −0.16 ± 0.09 (119) | +0.20 ± 0.08 (114) | robust | robust |
| Alien contact | 141 | −0.36 ± 0.06 (141) | +0.07 ± 0.08 (141) | +0.19 ± 0.07 (136) | robust | not robust |
| Alternate history | 29 | −0.76 ± 0.17 (29) | −0.07 ± 0.17 (29) | +0.19 ± 0.17 (26) | – | – |
| New physics and cosmic phenomena | 39 | −0.26 ± 0.10 (39) | −0.13 ± 0.18 (39) | +0.19 ± 0.14 (37) | robust | – |
| Robots and androids | 57 | −0.45 ± 0.12 (57) | −0.07 ± 0.15 (57) | +0.19 ± 0.14 (54) | robust | – |
| Networks and cyberspace | 29 | −0.83 ± 0.12 (29) | −0.42 ± 0.15 (29) | +0.18 ± 0.15 (28) | – | – |
| Evolution and transcendence | 103 | −0.28 ± 0.08 (103) | +0.09 ± 0.11 (103) | +0.17 ± 0.08 (102) | robust | not robust |
| Unexplored Earth | 30 | +0.10 ± 0.14 (30) | +0.24 ± 0.19 (30) | +0.15 ± 0.14 (27) | – | – |
| Determinism and free will | 62 | −0.52 ± 0.08 (62) | −0.16 ± 0.10 (62) | +0.15 ± 0.12 (61) | robust | – |
| Religion and faith | 139 | −0.56 ± 0.08 (139) | −0.22 ± 0.09 (139) | +0.14 ± 0.08 (134) | robust | – |
| Consciousness | 19 | −0.16 ± 0.19 (19) | −0.11 ± 0.25 (19) | +0.11 ± 0.23 (18) | – | – |
| Love and desire | 94 | −0.40 ± 0.08 (94) | −0.38 ± 0.11 (94) | +0.10 ± 0.10 (92) | robust | – |
| Artifacts and megastructures | 52 | −0.37 ± 0.09 (52) | +0.02 ± 0.13 (52) | +0.10 ± 0.10 (51) | robust | – |
| Media and consumerism | 33 | −1.18 ± 0.14 (33) | −1.00 ± 0.18 (33) | +0.09 ± 0.16 (32) | robust | – |
| Inequality and class | 67 | −1.01 ± 0.15 (67) | −0.52 ± 0.16 (67) | +0.09 ± 0.12 (66) | robust | – |
| Personhood | 71 | −0.71 ± 0.08 (71) | −0.13 ± 0.12 (71) | +0.09 ± 0.11 (68) | robust | – |
| History and civilization | 110 | −0.55 ± 0.08 (110) | −0.32 ± 0.10 (110) | +0.07 ± 0.09 (103) | robust | – |
| Justice and vengeance | 47 | −0.60 ± 0.12 (47) | −0.51 ± 0.13 (47) | +0.07 ± 0.14 (45) | robust | – |
| Corporate power | 66 | −1.11 ± 0.09 (66) | −0.73 ± 0.14 (66) | +0.07 ± 0.12 (63) | robust | – |
| Natural and cosmic catastrophe | 31 | −0.22 ± 0.13 (31) | −0.78 ± 0.23 (31) | +0.06 ± 0.17 (31) | – | – |
| Memory | 47 | −0.77 ± 0.13 (47) | −0.64 ± 0.16 (47) | +0.04 ± 0.13 (45) | robust | – |
| Art and culture | 75 | −0.57 ± 0.09 (75) | −0.41 ± 0.10 (75) | +0.04 ± 0.09 (72) | robust | – |
| Race and racism | 42 | −0.98 ± 0.14 (42) | −0.38 ± 0.16 (42) | +0.02 ± 0.14 (42) | robust | – |
| Social engineering | 89 | −1.19 ± 0.11 (89) | −0.87 ± 0.13 (89) | +0.02 ± 0.10 (88) | robust | – |
| Cyborgs and body modification | 33 | −0.67 ± 0.11 (33) | −0.49 ± 0.15 (33) | +0.00 ± 0.16 (33) | robust | – |
| Embodiment | 64 | −0.70 ± 0.10 (64) | −0.49 ± 0.12 (64) | +0.00 ± 0.12 (64) | robust | – |
| Language and communication | 50 | −0.54 ± 0.12 (50) | −0.26 ± 0.16 (50) | 0.00 ± 0.13 (47) | robust | – |
| Biological alteration | 94 | −0.65 ± 0.09 (94) | −0.36 ± 0.11 (94) | −0.02 ± 0.09 (92) | robust | – |
| Pandemic | 26 | −0.69 ± 0.13 (26) | −1.16 ± 0.21 (26) | −0.03 ± 0.20 (25) | – | – |
| Freedom and control | 107 | −1.19 ± 0.09 (107) | −0.87 ± 0.10 (107) | −0.04 ± 0.10 (103) | robust | – |
| State power | 131 | −1.30 ± 0.08 (131) | −0.83 ± 0.09 (131) | −0.04 ± 0.08 (127) | robust | – |
| Scientific responsibility | 82 | −0.45 ± 0.08 (82) | −0.76 ± 0.11 (82) | −0.07 ± 0.10 (80) | robust | – |
| Reality and illusion | 65 | −0.60 ± 0.09 (65) | −0.60 ± 0.10 (65) | −0.08 ± 0.10 (63) | robust | – |
| Mortality | 85 | −0.45 ± 0.08 (85) | −0.52 ± 0.10 (85) | −0.08 ± 0.11 (85) | robust | – |
| Ecological crisis | 26 | −1.46 ± 0.11 (26) | −1.35 ± 0.19 (26) | −0.08 ± 0.21 (25) | – | – |
| Artificial life | 23 | −0.35 ± 0.19 (23) | −0.48 ± 0.22 (23) | −0.09 ± 0.24 (23) | – | – |
| Human nature | 91 | −0.45 ± 0.11 (91) | −0.56 ± 0.13 (91) | −0.10 ± 0.10 (90) | robust | – |
| Displacement and exile | 31 | −0.65 ± 0.19 (31) | −0.35 ± 0.21 (31) | −0.10 ± 0.21 (30) | robust | – |
| Cosmic meaning | 72 | −0.17 ± 0.08 (72) | −0.25 ± 0.12 (72) | −0.11 ± 0.11 (72) | not robust | – |
| Deep time and the far future | 47 | −0.34 ± 0.10 (47) | −0.09 ± 0.14 (47) | −0.13 ± 0.13 (46) | robust | – |
| Limits of knowledge | 42 | −0.24 ± 0.10 (42) | −0.36 ± 0.15 (42) | −0.21 ± 0.13 (42) | robust | – |
| Nuclear catastrophe | 39 | −0.85 ± 0.11 (39) | −1.23 ± 0.14 (39) | −0.30 ± 0.20 (37) | robust | – |
| Simulated reality | 25 | −0.88 ± 0.15 (25) | −0.80 ± 0.15 (25) | −0.32 ± 0.15 (25) | – | – |
| Alienation | 63 | −0.87 ± 0.10 (63) | −0.84 ± 0.12 (63) | −0.34 ± 0.12 (61) | robust | robust |

**Table 15. Horizon by code per era**

The 30 most frequent codes; the mean over the era's works with the code, when they are 5 or more.

| Code | 1810–1829 | 1830–1849 | 1850–1869 | 1870–1889 | 1890–1909 | 1910–1929 | 1930–1949 | 1950–1969 | 1970–1989 | 1990–2009 | 2010–2025* |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Alternative society | · | +0.33 (6) | +1.00 (5) | +0.67 (9) | +0.81 (21) | +0.47 (17) | −0.36 (22) | +0.35 (42) | +0.04 (54) | −0.05 (44) | +0.10 (20) |
| Technology and progress | · | +0.60 (5) | +0.75 (8) | +0.27 (15) | +0.57 (14) | +0.43 (14) | +0.40 (20) | +0.57 (28) | +0.08 (28) | +0.22 (18) | · |
| War and violence | · | · | · | +0.14 (7) | +0.57 (7) | +0.71 (7) | +0.56 (16) | +0.19 (31) | +0.03 (33) | +0.31 (29) | +0.20 (15) |
| Alien contact | · | · | · | · | · | · | +0.08 (12) | +0.30 (37) | +0.02 (44) | +0.13 (25) | +1.00 (9) |
| Religion and faith | · | · | · | · | · | · | −0.09 (11) | −0.03 (34) | +0.31 (36) | +0.35 (26) | +0.17 (6) |
| State power | · | · | · | · | · | +0.20 (5) | −0.09 (11) | +0.13 (23) | −0.31 (39) | 0.00 (31) | 0.00 (12) |
| The good society | · | · | +1.40 (5) | +1.20 (5) | +1.31 (13) | +0.55 (11) | +0.17 (12) | +1.00 (12) | +0.53 (30) | +0.20 (15) | +1.20 (5) |
| Identity | · | · | · | · | · | · | +0.43 (7) | −0.25 (20) | +0.16 (43) | +0.50 (28) | +0.20 (15) |
| Otherness | · | · | · | · | · | −0.34 (6) | +0.16 (13) | +0.21 (29) | +0.09 (23) | +0.09 (24) | +0.83 (12) |
| Gender and sexuality | · | · | · | −0.17 (6) | · | +1.00 (5) | · | +0.17 (12) | +0.10 (41) | +0.25 (21) | +0.70 (10) |
| History and civilization | · | · | · | · | · | · | 0.00 (10) | +0.15 (19) | +0.19 (32) | +0.11 (19) | 0.00 (5) |
| Freedom and control | · | · | · | · | · | · | −0.82 (11) | +0.27 (22) | +0.03 (37) | −0.16 (19) | +0.33 (9) |
| Discovery and wonder | · | · | +0.71 (7) | · | −0.20 (5) | +0.27 (11) | +0.40 (10) | +0.94 (18) | +0.52 (24) | +0.50 (10) | · |
| Evolution and transcendence | · | · | · | −0.20 (5) | −0.11 (9) | −0.08 (12) | −0.40 (10) | +0.22 (27) | +0.50 (16) | +0.41 (17) | · |
| Biological alteration | · | · | · | · | · | 0.00 (9) | −0.44 (9) | 0.00 (22) | +0.19 (17) | +0.11 (18) | +0.50 (6) |
| Love and desire | · | · | · | −0.57 (7) | · | +0.43 (14) | −0.36 (11) | +0.07 (15) | +0.31 (16) | +0.17 (13) | 0.00 (7) |
| Time travel | · | · | · | · | · | +0.40 (5) | −0.10 (10) | +0.09 (22) | +0.27 (26) | +0.27 (11) | +0.67 (6) |
| Human nature | · | · | · | · | +0.33 (6) | +0.13 (8) | −0.22 (9) | −0.08 (25) | −0.15 (13) | −0.21 (14) | · |
| Survival | · | · | · | · | · | · | +0.71 (7) | +0.24 (21) | +0.26 (23) | +0.31 (16) | +0.33 (9) |
| Social engineering | · | · | · | · | · | · | −0.88 (8) | +0.21 (24) | −0.04 (22) | +0.10 (21) | 0.00 (7) |
| Family and reproduction | · | · | · | · | · | · | −0.20 (5) | −0.11 (9) | +0.29 (28) | +0.43 (23) | 0.00 (13) |
| Mortality | · | · | · | · | · | +0.40 (5) | · | −0.38 (21) | +0.20 (20) | +0.26 (24) | · |
| Colonialism and empire | · | · | · | · | +0.86 (7) | · | · | +0.78 (9) | −0.05 (20) | −0.10 (20) | +0.27 (11) |
| Scientific responsibility | · | · | · | −0.20 (5) | −0.20 (5) | +0.29 (7) | −0.11 (9) | −0.32 (25) | +0.36 (14) | 0.00 (10) | · |
| Resistance and revolution | · | · | · | · | +1.00 (8) | +0.50 (8) | −0.56 (9) | +0.50 (14) | 0.00 (14) | +0.57 (14) | +0.88 (8) |
| After the collapse | · | · | · | · | · | · | +1.14 (7) | +0.11 (18) | +0.59 (17) | −0.29 (14) | +0.27 (11) |
| Art and culture | · | · | · | · | · | · | −0.17 (6) | +0.13 (8) | +0.03 (29) | −0.10 (20) | +0.60 (5) |
| Heroism and leadership | · | · | · | · | · | · | +0.90 (10) | +0.44 (18) | +0.38 (16) | +0.36 (14) | · |
| Cosmic meaning | · | · | · | · | −0.50 (6) | −0.38 (8) | −0.57 (7) | −0.37 (19) | +0.29 (14) | +0.27 (11) | · |
| Personhood | · | · | · | · | · | · | · | −0.30 (10) | +0.35 (15) | +0.17 (18) | +0.57 (14) |

**Table 16. Society by code per era**

The 30 most frequent codes; the mean over the era's works with the code, when they are 5 or more.

| Code | 1810–1829 | 1830–1849 | 1850–1869 | 1870–1889 | 1890–1909 | 1910–1929 | 1930–1949 | 1950–1969 | 1970–1989 | 1990–2009 | 2010–2025* |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Alternative society | · | −0.17 (6) | +0.60 (5) | +0.44 (9) | +0.41 (22) | −0.12 (17) | −0.50 (24) | −0.75 (43) | −0.54 (57) | −1.20 (46) | −1.32 (22) |
| Technology and progress | · | +0.20 (5) | 0.00 (8) | 0.00 (15) | +0.20 (15) | +0.14 (14) | 0.00 (22) | −0.39 (28) | −0.58 (29) | −0.61 (18) | · |
| War and violence | · | · | · | −0.14 (7) | −0.57 (7) | 0.00 (7) | −0.18 (17) | −0.42 (31) | −0.59 (34) | −0.60 (30) | −1.40 (15) |
| Alien contact | · | · | · | · | +0.20 (5) | · | −0.08 (12) | −0.38 (37) | −0.44 (46) | −0.42 (26) | −0.44 (9) |
| Religion and faith | · | · | · | · | · | · | 0.00 (12) | −0.65 (34) | −0.76 (37) | −0.82 (27) | −1.14 (7) |
| State power | · | · | · | · | · | −1.00 (5) | −1.45 (11) | −1.22 (24) | −1.22 (41) | −1.42 (31) | −1.77 (13) |
| The good society | · | · | +0.80 (5) | +1.40 (5) | +1.14 (14) | +0.45 (11) | +0.29 (14) | +0.23 (13) | +0.19 (31) | −0.75 (16) | +0.80 (5) |
| Identity | · | · | · | · | · | · | −0.14 (7) | −0.14 (21) | −0.65 (43) | −0.39 (31) | −1.00 (15) |
| Otherness | · | · | · | · | · | −0.17 (6) | −0.16 (13) | −0.37 (30) | −0.28 (26) | −0.49 (24) | −0.54 (13) |
| Gender and sexuality | · | · | · | 0.00 (6) | · | +0.80 (5) | · | −0.46 (13) | −0.53 (45) | −0.76 (21) | −0.90 (10) |
| History and civilization | · | · | · | · | · | · | −0.27 (11) | −0.50 (20) | −0.69 (35) | −0.52 (21) | −0.80 (5) |
| Freedom and control | · | · | · | · | · | · | −1.73 (11) | −1.14 (23) | −0.97 (38) | −1.25 (20) | −1.40 (10) |
| Discovery and wonder | · | · | +0.14 (7) | · | −0.33 (6) | +0.08 (12) | −0.10 (10) | +0.21 (19) | −0.04 (24) | 0.00 (10) | · |
| Evolution and transcendence | · | · | · | 0.00 (5) | −0.33 (9) | −0.08 (12) | −0.40 (10) | −0.26 (27) | −0.31 (16) | −0.47 (17) | −0.60 (5) |
| Biological alteration | · | · | · | · | · | −0.22 (9) | −0.78 (9) | −0.41 (22) | −0.62 (17) | −1.16 (19) | −0.86 (7) |
| Love and desire | · | · | · | −0.29 (7) | · | −0.43 (14) | −0.45 (11) | −0.40 (15) | −0.56 (18) | −0.53 (13) | −0.86 (7) |
| Time travel | · | · | · | · | · | 0.00 (5) | −0.10 (10) | −0.48 (23) | −0.54 (26) | −0.18 (11) | −0.17 (6) |
| Human nature | · | · | · | · | 0.00 (6) | −0.13 (8) | −0.30 (10) | −0.56 (25) | −0.38 (13) | −1.14 (14) | · |
| Survival | · | · | · | · | · | · | −0.43 (7) | −0.32 (22) | −0.58 (24) | −1.00 (16) | −0.33 (9) |
| Social engineering | · | · | · | · | · | · | −1.38 (8) | −1.13 (24) | −1.27 (22) | −1.19 (21) | −1.75 (8) |
| Family and reproduction | · | · | · | · | · | · | −0.60 (5) | −1.00 (9) | −0.50 (30) | −0.78 (23) | −0.85 (13) |
| Mortality | · | · | · | · | · | 0.00 (5) | · | −0.62 (21) | −0.45 (20) | −0.50 (24) | · |
| Colonialism and empire | · | · | · | · | +0.29 (7) | · | · | −0.67 (9) | −0.86 (21) | −0.77 (22) | −1.18 (11) |
| Scientific responsibility | · | · | · | 0.00 (5) | −0.40 (5) | −0.71 (7) | −0.44 (9) | −0.54 (26) | −0.29 (14) | −0.64 (11) | · |
| Resistance and revolution | · | · | · | · | −0.13 (8) | −1.25 (8) | −1.33 (9) | −1.43 (14) | −0.69 (16) | −1.29 (14) | −1.63 (8) |
| After the collapse | · | · | · | · | · | · | −0.50 (8) | −0.89 (19) | −0.63 (19) | −1.64 (14) | −1.09 (11) |
| Art and culture | · | · | · | · | · | · | +0.17 (6) | −0.80 (10) | −0.64 (30) | −0.90 (20) | 0.00 (5) |
| Heroism and leadership | · | · | · | · | · | · | −0.50 (10) | −0.60 (20) | −0.81 (16) | −0.60 (15) | · |
| Cosmic meaning | · | · | · | · | 0.00 (6) | 0.00 (8) | 0.00 (7) | −0.37 (19) | −0.36 (14) | 0.00 (11) | · |
| Personhood | · | · | · | · | · | · | · | −0.55 (11) | −0.63 (15) | −1.00 (19) | −0.73 (15) |

**Table 17. The alternative society: how its works judge their society, per era, under the variants**

The works with an alternative society as a novum. Base: mean ± standard error (works); the variants weight works by level and count each series as one work. Eras with fewer than 5 such works are shown as ·.

| Era | Base | Weighted by level | Each series as one work |
|---|---|---|---|
| 1810–1829 | – | · | · |
| 1830–1849 | −0.17 ± 0.70 (6) | +0.25 | −0.17 |
| 1850–1869 | +0.60 ± 0.51 (5) | +0.86 | +0.60 |
| 1870–1889 | +0.44 ± 0.44 (9) | +0.33 | +0.44 |
| 1890–1909 | +0.41 ± 0.33 (22) | +0.45 | +0.41 |
| 1910–1929 | −0.12 ± 0.35 (17) | −0.26 | −0.12 |
| 1930–1949 | −0.50 ± 0.32 (24) | −0.73 | −0.50 |
| 1950–1969 | −0.75 ± 0.18 (43) | −0.69 | −0.74 |
| 1970–1989 | −0.54 ± 0.17 (57) | −0.58 | −0.59 |
| 1990–2009 | −1.20 ± 0.14 (46) | −1.15 | −1.22 |
| 2010–2025* | −1.32 ± 0.26 (22) | −1.32 | −1.35 |

## 3. Turning points

Question 3: which works changed what came after them. Novelty: how far a work departs from the 20 works before it; transience: from the 20 after it; resonance: novelty minus transience (protocol, section 13).

**Table 18. The most resonant works**

Of 935 works, 894 can be measured; the first 20 have no novelty and the last 20 (from 2020) no transience. Ranks under K = 10, K = 40 and with each series as one work; "–" where the variant leaves the work out. The first 20 were tested for robustness (they hold if they stay among the first 50).

| Rank | Work | Novelty | Transience | Resonance | K = 10 | K = 40 | Series as one | Robust |
|---|---|---|---|---|---|---|---|---|
| 1 | *The Bedbug* (Vladimir Mayakovsky, 1929) | 0.874 | 0.728 | 0.145 | 81 | 23 | 3 | not robust |
| 2 | *Antologia Brasileira de Ficção Científica* (Gumercindo Rocha Dorea, 1961) | 0.962 | 0.834 | 0.128 | 5 | 172 | 2 | not robust |
| 3 | *Five Weeks in a Balloon* (Jules Verne, 1863) | 0.823 | 0.696 | 0.127 | 1 | 2 | 4 | robust |
| 4 | *Harmony* (Project Itoh, 2008) | 0.913 | 0.788 | 0.124 | 58 | 17 | 10 | not robust |
| 5 | *The Ones Who Walk Away from Omelas* (Ursula K. Le Guin, 1973) | 0.925 | 0.805 | 0.120 | 27 | 1 | 1 | robust |
| 6 | *Genocidal Organ* (Project Itoh, 2007) | 0.886 | 0.772 | 0.114 | 52 | 15 | 7 | not robust |
| 7 | *Utopia* (Ahmed Khaled Towfik, 2008) | 0.894 | 0.781 | 0.113 | 31 | 16 | 28 | robust |
| 8 | *Little Brother* (Cory Doctorow, 2008) | 0.879 | 0.767 | 0.112 | 141 | 30 | 14 | not robust |
| 9 | *A Record of Nonchalant* (Haruo Satō, 1929) | 0.913 | 0.803 | 0.110 | 37 | 37 | 9 | robust |
| 10 | *হেশোরাম হুশিয়ারের ডায়েরি* (Sukumar Ray, 1922) | 0.929 | 0.823 | 0.107 | 7 | 153 | 60 | not robust |
| 11 | *The Marching Morons* (C. M. Kornbluth, 1951) | 0.890 | 0.784 | 0.106 | 14 | 40 | 17 | robust |
| 12 | *Quest for Fire* (J.-H. Rosny aîné, 1909) | 0.912 | 0.808 | 0.103 | 22 | 106 | 34 | not robust |
| 13 | *Solaris* (Stanisław Lem, 1961) | 0.926 | 0.825 | 0.101 | 154 | 31 | 11 | not robust |
| 14 | *Distraction* (Bruce Sterling, 1998) | 0.936 | 0.836 | 0.100 | 15 | 87 | 47 | not robust |
| 15 | *Omega: The Last Days of the World* (Camille Flammarion, 1893) | 0.900 | 0.801 | 0.099 | 127 | 33 | 12 | not robust |
| 16 | *All Systems Red* (Martha Wells, 2017) | 0.903 | 0.804 | 0.099 | 19 | – | 20 | not robust |
| 17 | *At the End of the Endless Stream* (Sakyō Komatsu, 1965) | 0.929 | 0.832 | 0.097 | 20 | 4 | 13 | robust |
| 18 | *From the New World* (Yusuke Kishi, 2008) | 0.900 | 0.803 | 0.096 | 12 | 60 | 5 | not robust |
| 19 | *The Fountains of Paradise* (Arthur C. Clarke, 1979) | 0.886 | 0.792 | 0.094 | 29 | 19 | 104 | not robust |
| 20 | *The Lord from the Spinach Field* (Sabri Moussa, 1987) | 0.896 | 0.803 | 0.094 | 144 | 97 | 16 | not robust |
| 21 | *Caesar's Column: A Story of the Twentieth Century* (Ignatius Donnelly, 1890) | 0.850 | 0.759 | 0.092 | 43 | 57 | 18 | – |
| 22 | *The Solar Machine* (Volodymyr Vynnychenko, 1928) | 0.823 | 0.735 | 0.088 | 180 | 530 | 84 | – |
| 23 | *Quinzinzinzili* (Régis Messac, 1935) | 0.889 | 0.801 | 0.088 | 112 | 25 | 46 | – |
| 24 | *Tales of the Floating Castle* (Ryūkei Yano, 1890) | 0.894 | 0.806 | 0.088 | 403 | 413 | 32 | – |
| 25 | *The Dispossessed* (Ursula K. Le Guin, 1974) | 0.852 | 0.765 | 0.086 | 695 | 8 | 25 | – |
| 26 | *The Hunger Games* (Suzanne Collins, 2008) | 0.846 | 0.760 | 0.086 | 55 | 36 | 8 | – |
| 27 | *The Death of the Earth* (J.-H. Rosny aîné, 1910) | 0.924 | 0.838 | 0.085 | 199 | 142 | 63 | – |
| 28 | *The Sea and Summer* (George Turner, 1987) | 0.975 | 0.890 | 0.085 | 148 | 111 | 40 | – |
| 29 | *Old Man's War* (John Scalzi, 2002) | 0.878 | 0.794 | 0.085 | 39 | 73 | 15 | – |
| 30 | *The Spider* (Mustafa Mahmud, 1965) | 0.864 | 0.781 | 0.084 | 218 | 26 | 23 | – |

**Table 19. The most novel works**

Novelty alone: the works that departed most from the works just before them, whether or not later works followed.

| Rank | Work | Novelty | Resonance |
|---|---|---|---|
| 1 | *The Universal Library* (Kurd Lasswitz, 1904) | 0.992 | 0.018 |
| 2 | *The Colour Out of Space* (H. P. Lovecraft, 1927) | 0.985 | 0.033 |
| 3 | *The Sea and Summer* (George Turner, 1987) | 0.975 | 0.085 |
| 4 | *Nightfall* (Isaac Asimov, 1941) | 0.967 | 0.071 |
| 5 | *The Swarm* (Frank Schätzing, 2004) | 0.962 | 0.078 |
| 6 | *Antologia Brasileira de Ficção Científica* (Gumercindo Rocha Dorea, 1961) | 0.962 | 0.128 |
| 7 | *The Man with the Compound Eyes* (Wu Ming-yi, 2011) | 0.960 | 0.078 |
| 8 | *Seveneves* (Neal Stephenson, 2015) | 0.957 | 0.042 |
| 9 | *The Empire of Corpses* (Project Itoh et al., 2012) | 0.956 | 0.055 |
| 10 | *XYZ* (Clemente Palma, 1934) | 0.956 | 0.082 |
| 11 | *The Man in the High Castle* (Philip K. Dick, 1962) | 0.955 | 0.044 |
| 12 | *Darkness* (André Carneiro, 1963) | 0.953 | 0.018 |
| 13 | *Redshirts* (John Scalzi, 2012) | 0.952 | 0.073 |
| 14 | *Robot Dreams* (Isaac Asimov, 1986) | 0.951 | 0.041 |
| 15 | *The Drowned World* (J. G. Ballard, 1962) | 0.951 | 0.071 |
| 16 | *When Worlds Collide* (Edwin Balmer et al., 1932) | 0.950 | -0.002 |
| 17 | *The Hands of Orlac* (Maurice Renard, 1920) | 0.950 | 0.047 |
| 18 | *Red Mars* (Kim Stanley Robinson, 1992) | 0.949 | 0.059 |
| 19 | *Quando le radici* (Lino Aldani, 1977) | 0.949 | -0.024 |
| 20 | *Neutron Star* (Larry Niven, 1966) | 0.948 | 0.013 |

Over all 915 works with a novelty, it ranges from 0.642 to 0.992, with a median of 0.874 (10th percentile 0.802). Over the 894 works with a resonance, it ranges from -0.141 to 0.145, with a median of −0.001; 656 lie within 0.05 of zero.

**Table 20. Resonance per era**

Measured works, their mean resonance, and how many are among the 50 most resonant.

| Era | Measured | Mean resonance | In the first 50 |
|---|---|---|---|
| 1810–1829 | 4 | −0.023 | 0 |
| 1830–1849 | 10 | +0.011 | 0 |
| 1850–1869 | 14 | +0.018 | 1 |
| 1870–1889 | 28 | −0.033 | 0 |
| 1890–1909 | 45 | −0.003 | 8 |
| 1910–1929 | 59 | +0.004 | 6 |
| 1930–1949 | 85 | −0.005 | 5 |
| 1950–1969 | 187 | −0.000 | 6 |
| 1970–1989 | 229 | +0.001 | 10 |
| 1990–2009 | 177 | +0.001 | 10 |
| 2010–2025* | 55 | −0.006 | 4 |

## 4. Descent

Question 4: which works demonstrably shaped, answered or rewrote which others. Answered by the relations and the lineages; the counts below only describe them.

**Table 21. Relations by type and evidence**

| Type | documented | contested | inferred | All |
|---|---|---|---|---|
| continuation | 16 | 0 | 0 | 16 |
| homage | 28 | 0 | 1 | 29 |
| influence | 154 | 13 | 7 | 174 |
| response | 41 | 4 | 5 | 50 |
| rewriting | 5 | 0 | 0 | 5 |
| subversion | 5 | 0 | 1 | 6 |
| all | 249 | 17 | 14 | 280 |

**Table 22. Works with the most later works related to them**

Out: relations to later works, documented or contested; inferred ones apart. The 25 with most.

| Work | Out | In | Inferred out | Inferred in |
|---|---|---|---|---|
| *Gulliver's Travels* (Jonathan Swift, 1726) | 10 | 5 | 1 | 1 |
| *The Time Machine* (H. G. Wells, 1895) | 10 | 1 | 0 | 0 |
| *Brave New World* (Aldous Huxley, 1932) | 8 | 4 | 0 | 0 |
| *Frankenstein; or, The Modern Prometheus* (Mary Shelley, 1818) | 7 | 0 | 0 | 0 |
| *The War of the Worlds* (H. G. Wells, 1897) | 6 | 2 | 1 | 0 |
| *A True Story* (Lucian of Samosata, 160) | 6 | 0 | 0 | 0 |
| *We* (Yevgeny Zamyatin, 1924) | 6 | 2 | 0 | 0 |
| *Nineteen Eighty-Four* (George Orwell, 1949) | 6 | 5 | 0 | 0 |
| *Utopia* (Thomas More, 1516) | 5 | 1 | 0 | 0 |
| *The Man in the Moone* (Francis Godwin, 1638) | 5 | 1 | 0 | 0 |
| *When the Sleeper Wakes* (H. G. Wells, 1899) | 5 | 1 | 0 | 0 |
| *Looking Backward: 2000–1887* (Edward Bellamy, 1888) | 4 | 0 | 2 | 0 |
| *The Island of Doctor Moreau* (H. G. Wells, 1896) | 4 | 2 | 1 | 0 |
| *A Connecticut Yankee in King Arthur's Court* (Mark Twain, 1889) | 4 | 0 | 0 | 0 |
| *The First Men in the Moon* (H. G. Wells, 1900) | 4 | 1 | 0 | 0 |
| *Foundation* (Isaac Asimov, 1951) | 4 | 1 | 0 | 0 |
| *New Atlantis* (Francis Bacon, 1626) | 3 | 1 | 1 | 0 |
| *The Dispossessed* (Ursula K. Le Guin, 1974) | 3 | 0 | 1 | 0 |
| *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 3 | 2 | 0 | 0 |
| *From the Earth to the Moon* (Jules Verne, 1865) | 3 | 3 | 0 | 0 |
| *Twenty Thousand Leagues Under the Seas* (Jules Verne, 1869) | 3 | 0 | 0 | 0 |
| *A Modern Utopia* (H. G. Wells, 1904) | 3 | 1 | 0 | 0 |
| *A Princess of Mars* (Edgar Rice Burroughs, 1912) | 3 | 0 | 0 | 0 |
| *A Voyage to Arcturus* (David Lindsay, 1920) | 3 | 0 | 0 | 0 |
| *Starship Troopers* (Robert A. Heinlein, 1959) | 3 | 0 | 0 | 0 |

**Table 23. Works with the most earlier works related to them**

In: relations from earlier works, documented or contested. The 15 with most.

| Work | In | Out | Inferred in | Inferred out |
|---|---|---|---|---|
| *Gulliver's Travels* (Jonathan Swift, 1726) | 5 | 10 | 1 | 1 |
| *Nineteen Eighty-Four* (George Orwell, 1949) | 5 | 6 | 0 | 0 |
| *Syzygies and Lunar Quadratures* (Manuel Antonio de Rivas, 1994) | 5 | 0 | 0 | 0 |
| *Brave New World* (Aldous Huxley, 1932) | 4 | 8 | 0 | 0 |
| *Out of the Silent Planet* (C. S. Lewis, 1938) | 4 | 0 | 0 | 0 |
| *Neuromancer* (William Gibson, 1984) | 4 | 1 | 0 | 1 |
| *The Time Ships* (Stephen Baxter, 1995) | 4 | 0 | 0 | 0 |
| *Central Station* (Lavie Tidhar, 2016) | 4 | 0 | 0 | 0 |
| *There Is No Antimemetics Division* (qntm, 2020) | 4 | 0 | 0 | 0 |
| *From the Earth to the Moon* (Jules Verne, 1865) | 3 | 3 | 0 | 0 |
| *Solar Lottery* (Philip K. Dick, 1955) | 3 | 0 | 0 | 0 |
| *Ender's Game* (Orson Scott Card, 1985) | 3 | 0 | 0 | 0 |
| *A Door into Ocean* (Joan Slonczewski, 1986) | 3 | 0 | 0 | 0 |
| *Red Mars* (Kim Stanley Robinson, 1992) | 3 | 0 | 0 | 0 |
| *Perdido Street Station* (China Miéville, 2000) | 3 | 2 | 0 | 0 |

**Table 24. Lineages**

| Lineage | Steps | From | To | Traditions |
|---|---|---|---|---|
| The altered body | 12 | *Rappaccini's Daughter* (Nathaniel Hawthorne, 1844) | *Annihilation* (Jeff VanderMeer, 2014) | 3 (1844–2014) |
| The creature and its creator | 12 | *Frankenstein; or, The Modern Prometheus* (Mary Shelley, 1818) | *A Psalm for the Wild-Built* (Becky Chambers, 2021) | 5 (1818–2021) |
| Deep time | 13 | *The Last Man* (Jean-Baptiste Cousin de Grainville, 1805) | *Death's End* (Liu Cixin, 2010) | 5 (1805–2010) |
| Empire and colonization | 12 | *Niels Klim's Underground Travels* (Ludvig Holberg, 1741) | *Rosewater* (Tade Thompson, 2016) | 7 (1741–2016) |
| The end of the world and after | 12 | *The Last Man* (Mary Shelley, 1826) | *The Fifth Season* (N. K. Jemisin, 2015) | 4 (1826–2015) |
| First contact | 12 | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | *Project Hail Mary* (Andy Weir, 2021) | 6 (1657–2021) |
| Gender and society | 12 | *The Blazing World* (Margaret Cavendish, 1666) | *Ancillary Justice* (Ann Leckie, 2013) | 4 (1666–2013) |
| Networks and simulations | 12 | *The Machine Stops* (E. M. Forster, 1909) | *The Anomaly* (Hervé Le Tellier, 2020) | 4 (1909–2020) |
| Machines that think | 12 | *Erewhon* (Samuel Butler, 1872) | *Death of the Author* (Nnedi Okorafor, 2025) | 4 (1872–2025) |
| The total state | 11 | *The Iron Heel* (Jack London, 1908) | *2084: The End of the World* (Boualem Sansal, 2015) | 5 (1908–2015) |
| Utopias and their shadows | 13 | *Utopia* (Thomas More, 1516) | *The Ministry for the Future* (Kim Stanley Robinson, 2020) | 5 (1516–2020) |
| Journeys into space | 13 | *A True Story* (Lucian of Samosata, 160) | *If We Cannot Go at the Speed of Light* (Kim Choyeop, 2019) | 6 (160–2019) |

288 of the 935 works take part in at least one relation.

## 5. Anticipation and reaction

Question 5: what the genre imagined before it happened, and what it took up only afterwards.

**Table 25. Events and the novum they realised**

Earliest: the first work, up to the event's year, with one of the event's codes as a novum. Before and after: the share of works with one of the codes (as novum or question) in the 20 years before the event and the 20 years from it, as share (works with it / works). Imagined by: works the event's record names as having imagined it.

| Year | Event | Codes | Earliest work | Lead (years) | Before | After | Change (points) | Imagined by |
|---|---|---|---|---|---|---|---|---|
| 1815 | Tambora eruption brings the Year Without a Summer | Natural and cosmic catastrophe | none | – | 0.0% (0/2) | 0.0% (0/3) | 0.0 | – |
| 1825 | Owen founds the utopian community of New Harmony | Alternative society | *Utopia* (Thomas More, 1516) | 309 | 0.0% (0/3) | 50.0% (5/10) | +50.0 | – |
| 1856 | Neanderthal fossil found in Germany's Neander Valley | Non-human intelligence of Earth, Deep time and the far future | *Gulliver's Travels* (Jonathan Swift, 1726) | 130 | 0.0% (0/6) | 4.8% (1/21) | +4.8 | – |
| 1857 | The Indian Rebellion against East India Company rule | Alternative society, Future war | *A True Story* (Lucian of Samosata, 160) | 1697 | 60.0% (3/5) | 47.6% (10/21) | −12.4 | – |
| 1858 | First transatlantic telegraph cable links Europe and America | Networks and cyberspace | none | – | 0.0% (0/5) | 0.0% (0/21) | 0.0 | – |
| 1859 | Darwin publishes On the Origin of Species | Biological alteration, Deep time and the far future | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 183 | 16.7% (1/6) | 9.5% (2/21) | −7.1 | – |
| 1870 | Prussia defeats France in the Franco-Prussian War | Future war | *A True Story* (Lucian of Samosata, 160) | 1710 | 0.0% (0/14) | 10.7% (3/28) | +10.7 | – |
| 1877 | Schiaparelli maps "canali" on Mars | Alien worlds, Alien contact, Alien invasion | *A True Story* (Lucian of Samosata, 160) | 1717 | 9.5% (2/21) | 3.2% (1/31) | −6.3 | – |
| 1883 | Galton names eugenics, the selective breeding of humans | Genetic and reproductive engineering, Social engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 260 | 4.2% (1/24) | 0.0% (0/39) | −4.2 | *The City of the Sun* |
| 1888 | France launches Gymnote, an early all-electric submarine | Extraordinary invention | *The Discovery of the Austral Continent by a Flying Man* (Restif de la Bretonne, 1781) | 107 | 17.9% (5/28) | 7.0% (3/43) | −10.9 | *Twenty Thousand Leagues Under the Seas* |
| 1893 | New Zealand gives women the vote | Alternative society | *Utopia* (Thomas More, 1516) | 377 | 32.1% (9/28) | 38.5% (20/52) | +6.3 | – |
| 1896 | Arrhenius calculates warming from carbon dioxide | Climate change | none | – | 0.0% (0/29) | 0.0% (0/57) | 0.0 | – |
| 1896 | Becquerel discovers radioactivity; the Curies follow | New physics and cosmic phenomena, Nuclear catastrophe | none | – | 0.0% (0/29) | 7.0% (4/57) | +7.0 | – |
| 1903 | Wright brothers make the first powered airplane flight | Extraordinary invention | *The Discovery of the Austral Continent by a Flying Man* (Restif de la Bretonne, 1781) | 122 | 5.1% (2/39) | 5.4% (3/56) | +0.2 | – |
| 1905 | Japan defeats Russia in the Russo-Japanese War | Future war | *A True Story* (Lucian of Samosata, 160) | 1745 | 14.3% (6/42) | 3.8% (2/53) | −10.5 | *The Undersea Warship* |
| 1905 | Einstein's special relativity | New physics and cosmic phenomena, Space travel, Time travel | *A True Story* (Lucian of Samosata, 160) | 1745 | 28.6% (12/42) | 13.2% (7/53) | −15.4 | – |
| 1908 | Tunguska air burst flattens Siberian forest | Natural and cosmic catastrophe, Alien contact | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 251 | 16.3% (7/43) | 18.1% (10/55) | +1.8 | – |
| 1913 | Ford's moving assembly line launches mass production | Social engineering, Alternative society | *Utopia* (Thomas More, 1516) | 397 | 38.5% (20/52) | 41.3% (26/63) | +2.8 | – |
| 1914 | The First World War breaks out in Europe | Future war | *A True Story* (Lucian of Samosata, 160) | 1754 | 7.0% (4/57) | 8.5% (5/59) | +1.5 | – |
| 1916 | First tanks go into battle on the Somme | Future war | *A True Story* (Lucian of Samosata, 160) | 1756 | 7.0% (4/57) | 9.0% (6/67) | +1.9 | *The Land Ironclads* |
| 1917 | Bolsheviks seize power in the October Revolution | Alternative society, Social engineering | *Utopia* (Thomas More, 1516) | 401 | 40.4% (23/57) | 38.8% (26/67) | −1.5 | – |
| 1918 | The 1918 influenza pandemic | Pandemic | *The Last Man* (Mary Shelley, 1826) | 92 | 1.9% (1/53) | 1.4% (1/72) | −0.5 | *The Scarlet Plague* |
| 1920 | Voronoff's monkey-gland rejuvenation grafts | Longevity and immortality, Biological alteration | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 244 | 7.7% (4/52) | 15.4% (12/78) | +7.7 | – |
| 1926 | Baird gives the first public demonstration of television | Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 44 | 1.8% (1/54) | 0.0% (0/89) | −1.8 | *The Twentieth Century* |
| 1933 | Hitler takes power and builds the Nazi dictatorship | Alternative society, Social engineering | *Utopia* (Thomas More, 1516) | 417 | 41.3% (26/63) | 28.9% (28/97) | −12.4 | *The Iron Heel* |
| 1937 | Stalin's Great Terror and the Moscow show trials | Social engineering, Alternative society | *Utopia* (Thomas More, 1516) | 421 | 38.8% (26/67) | 28.7% (33/115) | −10.1 | – |
| 1938 | Hahn and Strassmann discover nuclear fission | Nuclear catastrophe, New physics and cosmic phenomena | *In the Days of the Comet* (H. G. Wells, 1906) | 32 | 1.4% (1/72) | 9.4% (11/117) | +8.0 | *The World Set Free* |
| 1938 | Welles's War of the Worlds radio broadcast | Alien invasion | *The War of the Worlds* (H. G. Wells, 1897) | 41 | 0.0% (0/72) | 7.7% (9/117) | +7.7 | – |
| 1939 | Second World War begins with Germany invading Poland | Future war | *A True Story* (Lucian of Samosata, 160) | 1779 | 11.7% (9/77) | 6.0% (7/117) | −5.7 | *The Shape of Things to Come*, *The War in the Air* |
| 1942 | Chicago Pile-1 achieves the first nuclear chain reaction | Nuclear catastrophe, Environmental engineering | *The Year 4338* (Vladimir Odoevsky, 1835) | 107 | 3.5% (3/87) | 10.9% (13/119) | +7.5 | *The World Set Free* |
| 1942 | The Holocaust: Nazi Germany's industrial genocide | Social engineering | *The World as It Shall Be* (Émile Souvestre, 1846) | 96 | 8.1% (7/87) | 12.6% (15/119) | +4.6 | *Swastika Night* |
| 1945 | Atomic bombings of Hiroshima and Nagasaki | Nuclear catastrophe | *The World Set Free* (H. G. Wells, 1913) | 32 | 0.0% (0/90) | 10.8% (15/139) | +10.8 | *The World Set Free*, *O tragedie cerească* |
| 1946 | ENIAC, the first general-purpose electronic computer, unveiled | Artificial intelligence | *Erewhon* (Samuel Butler, 1872) | 74 | 2.3% (2/89) | 5.3% (8/150) | +3.1 | – |
| 1946 | First cloud seeding makes snow fall | Environmental engineering | *The Year 4338* (Vladimir Odoevsky, 1835) | 111 | 4.5% (4/89) | 0.7% (1/150) | −3.8 | – |
| 1947 | Kenneth Arnold's sighting starts the flying-saucer craze | Alien contact, Alien invasion | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 290 | 16.2% (15/92) | 26.8% (42/157) | +10.5 | – |
| 1948 | Proclamation of the State of Israel | Alternative society | *Utopia* (Thomas More, 1516) | 432 | 29.7% (27/91) | 22.0% (37/168) | −7.7 | *Journey to the Land of Israel in the Year 5800*, *Old-New Land* |
| 1950 | McCarthy launches the Second Red Scare | Alien invasion, Social engineering | *The World as It Shall Be* (Émile Souvestre, 1846) | 104 | 11.8% (10/85) | 19.3% (36/187) | +7.5 | – |
| 1952 | Christine Jorgensen's sex reassignment makes world news | Biological alteration | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 276 | 11.0% (10/91) | 11.0% (21/185) | −0.0 | – |
| 1953 | Structure of DNA revealed as a double helix | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 330 | 5.2% (5/97) | 5.2% (10/193) | +0.1 | – |
| 1954 | Castle Bravo hydrogen-bomb test spreads deadly fallout | Nuclear catastrophe | *The World Set Free* (H. G. Wells, 1913) | 41 | 5.7% (6/105) | 7.7% (15/195) | +2.0 | – |
| 1956 | Minamata disease reveals industrial mercury poisoning in Japan | Ecological crisis | *After London; or, Wild England* (Richard Jefferies, 1885) | 71 | 0.9% (1/107) | 4.3% (9/212) | +3.3 | – |
| 1957 | Sputnik 1, the first artificial satellite | Space travel | *A True Story* (Lucian of Samosata, 160) | 1797 | 7.0% (8/115) | 8.0% (17/214) | +1.0 | *The Brick Moon* |
| 1957 | Everett proposes the many-worlds interpretation | Parallel worlds and dimensions | *The Blazing World* (Margaret Cavendish, 1666) | 291 | 4.3% (5/115) | 3.3% (7/214) | −1.1 | *The Garden of Forking Paths* |
| 1960 | The first contraceptive pill reaches the market | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 337 | 4.8% (6/124) | 6.8% (15/221) | +2.0 | – |
| 1960 | Maiman builds the first working laser | Extraordinary invention | *The Discovery of the Austral Continent by a Flying Man* (Restif de la Bretonne, 1781) | 179 | 4.0% (5/124) | 0.9% (2/221) | −3.1 | *The Garin Death Ray* |
| 1960 | Project Ozma, the first radio search for aliens | Alien contact | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 303 | 14.4% (18/124) | 22.8% (51/221) | +8.3 | – |
| 1961 | Yuri Gagarin becomes the first human in space | Space travel | *A True Story* (Lucian of Samosata, 160) | 1801 | 8.3% (10/121) | 6.6% (15/229) | −1.7 | – |
| 1961 | Unimate, first industrial robot, joins a GM line | Robots and androids | *Storia filosofica dei secoli futuri* (Ippolito Nievo, 1860) | 101 | 9.8% (12/121) | 4.5% (11/229) | −5.3 | *I, Robot* |
| 1962 | The Cuban Missile Crisis brings nuclear brinkmanship | Nuclear catastrophe | *The World Set Free* (H. G. Wells, 1913) | 49 | 9.3% (11/119) | 7.8% (18/231) | −1.4 | – |
| 1962 | Rachel Carson's Silent Spring warns against pesticides | Ecological crisis | *After London; or, Wild England* (Richard Jefferies, 1885) | 77 | 0.8% (1/119) | 5.7% (13/231) | +4.8 | – |
| 1963 | Valium launched, height of the tranquilizer age | Social engineering | *The World as It Shall Be* (Émile Souvestre, 1846) | 117 | 12.7% (16/126) | 10.4% (24/233) | −2.3 | *Brave New World* |
| 1965 | Mariner 4 reveals a cratered, barren Mars | Alien worlds, Space colonization | *A True Story* (Lucian of Samosata, 160) | 1805 | 12.2% (17/139) | 13.6% (32/234) | +1.4 | – |
| 1965 | The United States escalates the Vietnam War | Future war | *A True Story* (Lucian of Samosata, 160) | 1805 | 4.3% (6/139) | 3.4% (8/234) | −0.9 | – |
| 1966 | Mao launches China's Cultural Revolution | Social engineering, Alternative society | *Utopia* (Thomas More, 1516) | 450 | 29.4% (44/150) | 31.7% (74/234) | +2.3 | – |
| 1967 | James Bedford, the first person cryopreserved | Longevity and immortality, Time travel | *The Year 2440* (Louis-Sébastien Mercier, 1771) | 196 | 13.4% (21/157) | 14.6% (34/233) | +1.2 | – |
| 1967 | First human heart transplant, in Cape Town | Biological alteration | *The Southern Land, Known* (Gabriel de Foigny, 1676) | 291 | 10.8% (17/157) | 8.6% (21/233) | −2.2 | – |
| 1968 | Sutherland's Sword of Damocles, the first VR headset | Simulated reality, Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 86 | 2.4% (4/168) | 6.8% (16/235) | +4.4 | *The City and the Stars* |
| 1968 | Ehrlich's The Population Bomb predicts mass famine | Ecological crisis | *After London; or, Wild England* (Richard Jefferies, 1885) | 83 | 1.8% (3/168) | 5.1% (12/235) | +3.3 | – |
| 1969 | ARPANET sends its first message, the Internet's beginning | Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 87 | 0.0% (0/180) | 3.9% (9/230) | +3.9 | *The Machine Stops*, *A Logic Named Joe* |
| 1969 | Apollo 11 lands humans on the Moon | Space travel | *A True Story* (Lucian of Samosata, 160) | 1809 | 8.9% (16/180) | 4.8% (11/230) | −4.1 | *From the Earth to the Moon* |
| 1971 | Salyut 1, the first space station, reaches orbit | Space colonization | *The Brick Moon* (Edward Everett Hale, 1869) | 102 | 7.1% (13/183) | 8.0% (19/236) | +1.0 | *The Brick Moon* |
| 1973 | Recombinant DNA creates the first transgenic organism | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 350 | 5.2% (10/193) | 10.3% (24/232) | +5.1 | – |
| 1978 | Louise Brown, the first baby conceived by IVF | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 355 | 6.6% (14/214) | 11.0% (24/218) | +4.5 | *Brave New World* |
| 1979 | The Iranian Revolution founds an Islamic Republic | Alternative society, Social engineering | *Utopia* (Thomas More, 1516) | 463 | 32.0% (70/219) | 28.2% (60/213) | −3.8 | – |
| 1980 | Alvarez team links dinosaur extinction to asteroid impact | Natural and cosmic catastrophe, Deep time and the far future | *The Last Man* (Jean-Baptiste Cousin de Grainville, 1805) | 175 | 7.7% (17/221) | 5.8% (12/207) | −1.9 | – |
| 1980 | China imposes the one-child policy | Social engineering, Ecological crisis | *The World as It Shall Be* (Émile Souvestre, 1846) | 134 | 13.2% (29/221) | 13.1% (27/207) | −0.1 | – |
| 1981 | First AIDS cases reported, opening the HIV pandemic | Pandemic | *The Last Man* (Mary Shelley, 1826) | 155 | 1.8% (4/229) | 4.3% (9/206) | +2.5 | – |
| 1983 | Reagan proposes the "Star Wars" missile shield | Future war, Nuclear catastrophe | *A True Story* (Lucian of Samosata, 160) | 1823 | 10.3% (24/233) | 9.9% (20/202) | −0.4 | – |
| 1984 | Bhopal gas leak, the worst industrial disaster | Ecological crisis | *After London; or, Wild England* (Richard Jefferies, 1885) | 99 | 5.5% (13/236) | 1.0% (2/198) | −4.5 | – |
| 1986 | Chernobyl reactor explosion spreads fallout across Europe | Nuclear catastrophe | *The World Set Free* (H. G. Wells, 1913) | 73 | 6.9% (16/234) | 2.6% (5/189) | −4.2 | – |
| 1988 | Hansen tells Senate that global warming has begun | Climate change | *The Sea and Summer* (George Turner, 1987) | 1 | 0.4% (1/235) | 1.1% (2/177) | +0.7 | – |
| 1988 | Morris worm, the first to cripple the Internet | Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 106 | 2.9% (7/235) | 7.9% (14/177) | +5.0 | *The Shockwave Rider* |
| 1988 | Morris and Thorne show wormholes could be traversable | Space travel, New physics and cosmic phenomena, Time travel | *A True Story* (Lucian of Samosata, 160) | 1828 | 19.7% (46/235) | 17.0% (30/177) | −2.7 | *Contact* |
| 1989 | Berlin Wall falls, ending the Cold War | Alternative society, Nuclear catastrophe | *Utopia* (Thomas More, 1516) | 473 | 31.0% (71/230) | 25.4% (45/177) | −5.5 | – |
| 1991 | Berners-Lee releases the World Wide Web publicly | Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 109 | 4.6% (11/236) | 6.5% (11/169) | +1.9 | *Neuromancer* |
| 1995 | First exoplanet found around a Sun-like star | Alien worlds | *A True Story* (Lucian of Samosata, 160) | 1835 | 7.1% (16/226) | 4.8% (7/147) | −2.3 | – |
| 1996 | Dolly, first mammal cloned from an adult cell | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 373 | 11.8% (26/220) | 11.8% (17/144) | −0.0 | – |
| 1997 | IBM's Deep Blue defeats world chess champion Kasparov | Artificial intelligence | *Erewhon* (Samuel Butler, 1872) | 125 | 12.5% (27/216) | 9.0% (13/144) | −3.5 | – |
| 1999 | Big Brother launches round-the-clock reality television | Social engineering | *The World as It Shall Be* (Émile Souvestre, 1846) | 153 | 10.3% (22/213) | 14.9% (20/134) | +4.6 | *The Continuous Katherine Mortenhoe* |
| 2003 | Cloned bucardo, first animal revived from extinction | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 380 | 12.4% (25/202) | 11.3% (14/124) | −1.1 | *Jurassic Park* |
| 2003 | Second Life opens a user-built virtual world | Networks and cyberspace | *The Twentieth Century* (Albert Robida, 1882) | 121 | 8.4% (17/202) | 4.8% (6/124) | −3.5 | *Snow Crash* |
| 2004 | BrainGate implant lets paralysed man act by thought | Cyborgs and body modification | *Scanners Live in Vain* (Cordwainer Smith, 1950) | 54 | 6.5% (13/198) | 4.2% (5/120) | −2.4 | – |
| 2011 | Egypt's Tahrir uprising topples Mubarak | Alternative society | *Utopia* (Thomas More, 1516) | 495 | 27.2% (46/169) | 28.2% (20/71) | +1.0 | – |
| 2011 | Fukushima Daiichi meltdowns after the Tōhoku tsunami | Nuclear catastrophe | *The World Set Free* (H. G. Wells, 1913) | 98 | 1.8% (3/169) | 0.0% (0/71) | −1.8 | – |
| 2013 | Snowden reveals NSA mass surveillance | Social engineering, Networks and cyberspace | *The World as It Shall Be* (Émile Souvestre, 1846) | 167 | 18.7% (29/155) | 9.7% (6/62) | −9.0 | *Nineteen Eighty-Four* |
| 2014 | China plans a national Social Credit System | Social engineering, Networks and cyberspace | *The World as It Shall Be* (Émile Souvestre, 1846) | 168 | 16.8% (25/149) | 10.5% (6/57) | −6.3 | – |
| 2016 | AlphaGo defeats Go master Lee Sedol in Seoul | Artificial intelligence | *Erewhon* (Samuel Butler, 1872) | 144 | 9.7% (14/144) | 18.6% (8/43) | +8.9 | – |
| 2017 | ʻOumuamua, the first known interstellar visitor | Alien contact, Artifacts and megastructures | *The Other World: Comical History of the States and Empires of the Moon* (Cyrano de Bergerac, 1657) | 360 | 18.0% (26/144) | 17.1% (6/35) | −0.9 | *Rendezvous with Rama* |
| 2018 | He Jiankui announces the first gene-edited babies | Genetic and reproductive engineering | *The City of the Sun* (Tommaso Campanella, 1623) | 395 | 12.3% (17/138) | 6.3% (2/32) | −6.1 | – |
| 2018 | Greta Thunberg's school strike sparks youth climate movement | Climate change | *The Sea and Summer* (George Turner, 1987) | 31 | 1.5% (2/138) | 3.1% (1/32) | +1.7 | – |
| 2020 | The COVID-19 pandemic | Pandemic | *The Last Man* (Mary Shelley, 1826) | 194 | 4.4% (6/137) | 0.0% (0/21) | −4.4 | – |
| 2022 | ChatGPT brings large language models to the public | Artificial intelligence | *Erewhon* (Samuel Butler, 1872) | 150 | 10.4% (14/135) | 33.3% (3/9) | +23.0 | – |

92 of the 92 events carry novum codes; 88 have an earlier work with one of them (median lead 195 years); the share rises after 44 of them and falls after 45. It rises by 7 points or more after 13 events (7 of them in 1938–1960) and falls by 7 points or more after 9 (1 in 1938–1960).

## 6. Traditions

Question 6: how different literary traditions treated the same ideas. Groups of 10 works or more.

**Table 26. Stance per tradition**

| Tradition | Works | Since 1950 | Society | Novum | Horizon |
|---|---|---|---|---|---|
| Anglophone | 611 | 480 | −0.55 ± 0.04 (611) | −0.29 ± 0.05 (611) | +0.25 ± 0.04 (605) |
| Francophone | 41 | 10 | −0.12 ± 0.14 (41) | −0.10 ± 0.20 (41) | +0.33 ± 0.17 (39) |
| Central and Eastern European | 38 | 17 | −0.61 ± 0.15 (38) | −0.74 ± 0.16 (38) | −0.26 ± 0.16 (35) |
| Russian and Soviet | 34 | 17 | −0.26 ± 0.23 (34) | +0.18 ± 0.21 (34) | +0.24 ± 0.18 (34) |
| Japanese | 33 | 30 | −0.52 ± 0.13 (33) | −0.36 ± 0.18 (33) | −0.19 ± 0.15 (32) |
| Chinese | 27 | 22 | −0.52 ± 0.22 (27) | −0.48 ± 0.24 (27) | −0.04 ± 0.22 (24) |
| German-language | 23 | 14 | −0.22 ± 0.27 (23) | −0.17 ± 0.30 (23) | +0.23 ± 0.20 (22) |
| Latin American | 19 | 10 | −0.26 ± 0.21 (19) | −0.21 ± 0.20 (19) | −0.53 ± 0.22 (15) |
| South Asian | 16 | 7 | −0.13 ± 0.27 (16) | +0.06 ± 0.34 (16) | +0.31 ± 0.24 (13) |
| Iberian | 15 | 10 | −0.53 ± 0.26 (15) | −0.60 ± 0.31 (15) | +0.08 ± 0.24 (13) |
| Brazilian | 11 | 5 | 0.00 ± 0.27 (11) | −0.18 ± 0.40 (11) | +0.20 ± 0.36 (10) |
| Korean | 11 | 9 | −0.45 ± 0.31 (11) | −0.45 ± 0.41 (11) | +0.10 ± 0.23 (10) |
| Arabic | 10 | 10 | −1.00 ± 0.30 (10) | −0.70 ± 0.30 (10) | – |

**Table 27. The most distinctive codes per tradition**

For each group, the codes it carries most out of proportion: the share in the group over the share in the rest of the corpus, for codes in 5 works or more of the group. As code: share in the group vs the rest (works).

| Tradition | Over-represented | Under-represented |
|---|---|---|
| Anglophone | Psychic powers: 10.0% vs 2.5% (61); Interstellar civilization: 9.5% vs 2.8% (58); Parallel worlds and dimensions: 4.8% vs 1.5% (29); Collective minds: 2.8% vs 0.9% (17) | Nation and nationalism: 3.9% vs 14.2% (24); Space travel: 5.1% vs 11.1% (31); Technology and progress: 13.9% vs 24.1% (85) |
| Francophone | Extraordinary invention: 12.2% vs 2.7% (5); Survival: 24.4% vs 9.1% (10); Deep time and the far future: 12.2% vs 4.7% (5); Technology and progress: 36.6% vs 16.6% (15) | Alien contact: 4.9% vs 15.4% (2); Freedom and control: 4.9% vs 11.7% (2); Love and desire: 4.9% vs 10.3% (2) |
| Central and Eastern European | Simulated reality: 15.8% vs 2.1% (6); Human nature: 28.9% vs 8.9% (11); Robots and androids: 15.8% vs 5.6% (6); Space travel: 15.8% vs 6.8% (6) | Gender and sexuality: 0.0% vs 12.5% (0); Identity: 5.3% vs 13.4% (2); Discovery and wonder: 5.3% vs 11.3% (2) |
| Russian and Soviet | Limits of knowledge: 14.7% vs 4.1% (5); Resistance and revolution: 23.5% vs 7.9% (8); State power: 35.3% vs 13.2% (12); The good society: 35.3% vs 13.2% (12) | Religion and faith: 0.0% vs 15.5% (0); Gender and sexuality: 5.9% vs 12.2% (2); Evolution and transcendence: 5.9% vs 11.2% (2) |
| Japanese | Consciousness: 15.2% vs 1.6% (5); Artificial intelligence: 18.2% vs 6.6% (6); Nation and nationalism: 18.2% vs 7.1% (6); Future war: 15.2% vs 6.0% (5) | Technology and progress: 3.0% vs 18.0% (1); Discovery and wonder: 3.0% vs 11.3% (1); Alien contact: 6.1% vs 15.3% (2) |
| Chinese | Nation and nationalism: 25.9% vs 7.0% (7); History and civilization: 29.6% vs 11.2% (8); Resistance and revolution: 18.5% vs 8.2% (5); Colonialism and empire: 18.5% vs 8.8% (5) | Identity: 0.0% vs 13.4% (0); Religion and faith: 0.0% vs 15.3% (0); Otherness: 3.7% vs 12.9% (1) |
| German-language | Technology and progress: 34.8% vs 17.0% (8); The good society: 26.1% vs 13.7% (6); Alternative society: 47.8% vs 28.1% (11) | Biological alteration: 0.0% vs 10.2% (0); Identity: 0.0% vs 13.4% (0); Love and desire: 0.0% vs 10.3% (0) |
| Latin American | Reality and illusion: 31.6% vs 6.5% (6); Art and culture: 26.3% vs 7.6% (5); Religion and faith: 26.3% vs 14.7% (5); Alternative society: 36.8% vs 28.4% (7) | History and civilization: 0.0% vs 12.0% (0); Otherness: 5.3% vs 12.8% (1); Biological alteration: 5.3% vs 10.1% (1) |
| South Asian |  | Freedom and control: 0.0% vs 11.6% (0); Love and desire: 0.0% vs 10.2% (0); War and violence: 6.3% vs 16.5% (1) |
| Iberian |  | Biological alteration: 0.0% vs 10.1% (0); Freedom and control: 0.0% vs 11.6% (0); The good society: 6.7% vs 14.2% (1) |
| Brazilian | Alternative society: 45.5% vs 28.4% (5) | Alien contact: 0.0% vs 15.1% (0); Identity: 0.0% vs 13.2% (0); Otherness: 0.0% vs 12.8% (0) |
| Korean |  | Biological alteration: 0.0% vs 10.1% (0); Religion and faith: 0.0% vs 15.1% (0); Love and desire: 0.0% vs 10.2% (0) |
| Arabic | Technology and progress: 50.0% vs 17.1% (5); Alternative society: 50.0% vs 28.3% (5) | Biological alteration: 0.0% vs 10.1% (0); Otherness: 0.0% vs 12.7% (0); Love and desire: 0.0% vs 10.2% (0) |

**Table 28. Stance per authorship**

| Authorship | Works | Since 1950 | Society | Novum | Horizon |
|---|---|---|---|---|---|
| No woman among the authors | 775 | 528 | −0.45 ± 0.03 (775) | −0.29 ± 0.04 (775) | +0.13 ± 0.04 (748) |
| A woman among the authors | 160 | 141 | −0.66 ± 0.08 (160) | −0.32 ± 0.09 (160) | +0.39 ± 0.07 (153) |

**Table 29. The most distinctive codes per authorship**

For each group, the codes it carries most out of proportion: the share in the group over the share in the rest of the corpus, for codes in 5 works or more of the group. As code: share in the group vs the rest (works).

| Authorship | Over-represented | Under-represented |
|---|---|---|
| No woman among the authors | Simulated reality: 3.2% vs 0.0% (25); Deep time and the far future: 5.9% vs 0.6% (46); Discovery and wonder: 12.9% vs 1.9% (101); Artifacts and megastructures: 6.5% vs 1.3% (50) | Gender and sexuality: 7.1% vs 35.5% (55); Family and reproduction: 5.7% vs 28.2% (44); Childhood and youth: 4.8% vs 15.0% (37) |
| A woman among the authors | Gender and sexuality: 35.5% vs 7.1% (57); Family and reproduction: 28.2% vs 5.7% (45); Empathy: 8.1% vs 1.9% (13); Childhood and youth: 15.0% vs 4.8% (24) | Discovery and wonder: 1.9% vs 12.9% (3); Evolution and transcendence: 2.5% vs 12.8% (4); History and civilization: 5.6% vs 13.0% (9) |

**Table 30. Stance per movement**

| Movement | Works | Since 1950 | Society | Novum | Horizon |
|---|---|---|---|---|---|
| Feminist science fiction | 32 | 32 | −0.72 ± 0.20 (32) | −0.28 ± 0.19 (32) | +0.14 ± 0.16 (31) |
| The New Wave | 23 | 23 | −0.70 ± 0.19 (23) | −0.48 ± 0.20 (23) | +0.13 ± 0.19 (23) |
| Scientific romance | 18 | 0 | −0.39 ± 0.23 (18) | −0.39 ± 0.31 (18) | −0.11 ± 0.24 (18) |
| Cyberpunk | 15 | 15 | −0.66 ± 0.13 (15) | −0.13 ± 0.17 (15) | +0.14 ± 0.19 (15) |
| The Golden Age | 12 | 2 | −0.18 ± 0.18 (12) | +0.45 ± 0.36 (12) | +0.54 ± 0.20 (12) |
| Afrofuturism and Africanfuturism | 11 | 11 | −1.18 ± 0.18 (11) | −0.18 ± 0.23 (11) | +0.18 ± 0.23 (11) |

**Table 31. The most distinctive codes per movement**

For each group, the codes it carries most out of proportion: the share in the group over the share in the rest of the corpus, for codes in 5 works or more of the group. As code: share in the group vs the rest (works).

| Movement | Over-represented | Under-represented |
|---|---|---|
| Feminist science fiction | Gender and sexuality: 65.4% vs 10.1% (21); Family and reproduction: 44.0% vs 8.3% (14); Race and racism: 18.8% vs 4.0% (6); After the collapse: 25.3% vs 7.8% (8) | Technology and progress: 0.0% vs 18.0% (0); Discovery and wonder: 0.0% vs 11.4% (0); Evolution and transcendence: 0.0% vs 11.4% (0) |
| The New Wave | Gender and sexuality: 34.8% vs 11.4% (8); Social engineering: 26.1% vs 9.1% (6); Mortality: 21.7% vs 8.8% (5); Identity: 26.1% vs 12.7% (6) | Technology and progress: 0.0% vs 17.9% (0); Discovery and wonder: 0.0% vs 11.3% (0); Evolution and transcendence: 0.0% vs 11.3% (0) |
| Scientific romance | Evolution and transcendence: 44.4% vs 10.4% (8); Cosmic meaning: 27.8% vs 7.3% (5); Human nature: 33.3% vs 9.3% (6); Religion and faith: 33.3% vs 14.5% (6) | Identity: 0.0% vs 13.3% (0); Gender and sexuality: 5.6% vs 12.1% (1); Freedom and control: 5.6% vs 11.6% (1) |
| Cyberpunk | Networks and cyberspace: 66.4% vs 2.1% (10); Cyborgs and body modification: 46.3% vs 2.8% (7); Mind uploading and transfer: 33.6% vs 3.8% (5); Corporate power: 53.0% vs 6.3% (8) | Alien contact: 0.0% vs 15.2% (0); Time travel: 0.0% vs 10.1% (0); Otherness: 0.0% vs 12.8% (0) |
| The Golden Age | Otherness: 36.8% vs 12.3% (5) | Alternative society: 0.0% vs 28.9% (0); Gender and sexuality: 0.0% vs 12.1% (0); The good society: 9.0% vs 14.1% (1) |
| Afrofuturism and Africanfuturism | Race and racism: 54.3% vs 3.9% (6); Family and reproduction: 45.7% vs 9.1% (5) | Love and desire: 0.0% vs 10.2% (0); Technology and progress: 0.0% vs 17.6% (0); Discovery and wonder: 0.0% vs 11.2% (0) |

## 7. Canon and acclaim

Question 7: how the canon as seen today differs from what was celebrated at the time. The corpus novels and fix-ups against the Hugo and Nebula best-novel finalists outside the corpus (the control sample, coded lightly), from 1953.

**Table 32. The two sets**

The awards considered books in English, so the anglophone part of the corpus is the fairer comparison. Nova and questions per work: the mean number of novum codes, and of question codes at weight 2 or more, that a work carries; the finalists outside the corpus are coded lightly, from fewer sources.

| Set | Works | Nova per work | Questions per work | Horizon unknown | Society | Novum | Horizon |
|---|---|---|---|---|---|---|---|
| Corpus novels and fix-ups since 1953 | 510 | 2.32 | 3.94 | 21 | −0.68 ± 0.04 (510) | −0.40 ± 0.05 (510) | +0.22 ± 0.04 (489) |
| … anglophone | 370 | 2.40 | 4.02 | 6 | −0.67 ± 0.04 (370) | −0.29 ± 0.05 (370) | +0.37 ± 0.04 (364) |
| … anglophone, Hugo or Nebula finalists | 181 | 2.58 | 4.06 | 3 | −0.65 ± 0.05 (181) | −0.16 ± 0.07 (181) | +0.43 ± 0.06 (178) |
| … anglophone, never finalists | 189 | 2.23 | 3.98 | 3 | −0.69 ± 0.07 (189) | −0.41 ± 0.08 (189) | +0.31 ± 0.07 (186) |
| … other traditions | 140 | 2.09 | 3.71 | 15 | −0.70 ± 0.08 (140) | −0.71 ± 0.09 (140) | −0.19 ± 0.08 (125) |
| Finalists outside the corpus (coded) | 280 | 2.38 | 3.31 | 31 | −0.56 ± 0.04 (280) | −0.23 ± 0.05 (280) | +0.54 ± 0.05 (249) |

Of the corpus novels and fix-ups since 1953, 183 were Hugo or Nebula finalists (181 of the 370 anglophone ones). 31 of the coded finalists have an unknown horizon.

**Table 33. How far the two sets diverge, per window**

Jensen–Shannon divergence (0 the same, 1 disjoint) between the mean code profiles of the corpus novels and fix-ups and of the coded finalists, over 20-year windows from 1950 advancing by 5, where both have 10 works or more. With few works the divergence is biased upward.

| Window | Corpus | Finalists | Divergence | Corpus, anglophone | Divergence, anglophone |
|---|---|---|---|---|---|
| 1950–1969 | 128 | 41 | 0.088 | 99 | 0.086 |
| 1955–1974 | 148 | 65 | 0.066 | 108 | 0.069 |
| 1960–1979 | 161 | 85 | 0.062 | 115 | 0.065 |
| 1965–1984 | 174 | 91 | 0.047 | 127 | 0.049 |
| 1970–1989 | 179 | 85 | 0.055 | 131 | 0.055 |
| 1975–1994 | 185 | 80 | 0.054 | 139 | 0.055 |
| 1980–1999 | 173 | 78 | 0.045 | 129 | 0.047 |
| 1985–2004 | 170 | 84 | 0.051 | 124 | 0.054 |
| 1990–2009 | 154 | 91 | 0.058 | 107 | 0.057 |
| 1995–2014 | 127 | 90 | 0.055 | 84 | 0.052 |
| 2000–2019 | 117 | 87 | 0.068 | 77 | 0.061 |
| 2005–2024 | 92 | 80 | 0.078 | 62 | 0.073 |
| 2010–2025 | 61 | 63 | 0.071 | 44 | 0.076 |
| 2015–2025 | 39 | 45 | 0.107 | 29 | 0.119 |
| 2020–2025 | 18 | 24 | 0.245 | 14 | 0.276 |
| 2025–2025 | 2 | 7 | – | 2 | – |

**Table 34. Codes more frequent in the canon than among the finalists**

Since 1953; codes with a share of 3% or more in the anglophone corpus or among the finalists. Difference: anglophone corpus minus finalists, in percentage points.

| Code | Corpus | Corpus, anglophone | Finalists | Difference |
|---|---|---|---|---|
| Religion and faith | 17.1% | 20.3% | 12.1% | +8.1 |
| Social engineering | 11.6% | 12.7% | 6.8% | +5.9 |
| History and civilization | 13.7% | 12.4% | 7.1% | +5.3 |
| War and violence | 18.0% | 18.1% | 13.6% | +4.5 |
| The good society | 10.2% | 9.7% | 5.4% | +4.4 |
| Evolution and transcendence | 10.4% | 12.2% | 7.9% | +4.3 |
| Reality and illusion | 7.6% | 7.8% | 3.6% | +4.3 |
| After the collapse | 11.4% | 11.4% | 7.5% | +3.9 |
| Childhood and youth | 9.0% | 9.7% | 6.1% | +3.7 |
| Family and reproduction | 11.0% | 13.2% | 9.6% | +3.6 |
| Art and culture | 10.0% | 11.1% | 7.5% | +3.6 |
| Alternative society | 24.9% | 22.7% | 19.3% | +3.4 |
| Ecology and nature | 7.8% | 7.6% | 4.3% | +3.3 |
| Determinism and free will | 8.8% | 9.2% | 6.1% | +3.1 |
| Limits of knowledge | 4.7% | 4.1% | 1.4% | +2.6 |

**Table 35. Codes more frequent among the finalists than in the canon**

| Code | Corpus | Corpus, anglophone | Finalists | Difference |
|---|---|---|---|---|
| Alien contact | 16.5% | 17.3% | 23.2% | −5.9 |
| Interstellar civilization | 11.6% | 13.8% | 18.2% | −4.4 |
| Discovery and wonder | 8.0% | 8.6% | 11.8% | −3.1 |
| Psychic powers | 9.6% | 11.4% | 14.3% | −2.9 |
| Space colonization | 8.6% | 10.0% | 12.9% | −2.9 |
| Longevity and immortality | 3.1% | 3.8% | 6.4% | −2.6 |
| Displacement and exile | 4.3% | 3.0% | 5.0% | −2.0 |
| Alien worlds | 6.1% | 6.2% | 8.2% | −2.0 |
| Space travel | 3.9% | 3.2% | 5.0% | −1.8 |
| Time travel | 10.0% | 8.9% | 10.4% | −1.4 |
| Survival | 11.6% | 9.7% | 11.1% | −1.3 |
| Artificial intelligence | 10.2% | 10.5% | 11.8% | −1.2 |
| Love and desire | 7.6% | 7.8% | 8.9% | −1.1 |
| Otherness | 14.1% | 14.3% | 15.4% | −1.0 |
| Consciousness | 2.9% | 2.4% | 3.2% | −0.8 |

## Robustness and limits

**Table 36. Candidate findings that are robust**

Details in [the robustness check](robustness.md).

| Kind | Candidates | Robust |
|---|---|---|
| trend | 29 | 28 |
| peak | 66 | 33 |
| stance | 87 | 76 |
| resonance | 20 | 6 |
| association | 15 | 15 |
| all | 217 | 158 |

**Table 37. Facts that limit the findings**

| Fact | Number |
|---|---|
| Works before 1810, outside the windows | 21 |
| Peaks in the window 2015–2025, cut at the present (robust) | 7 of 66 (5) |
| Peaks in the window 2020–2025, cut at the present (robust) | 13 of 66 (9) |
| Works in the window 2015–2025 | 50 |
| Works in the window 2020–2025 | 21 |
| Works from 2022 to 2025, whose relevance is provisional | 9 |
| Corpus works with an unknown horizon | 34 |
| Coded finalists with an unknown horizon | 31 |
| Books that reprint works of the corpus | 15 |
| Works counted with a weight below 1 | 15 |
| Works with low confidence | 7 |
| Traditions with fewer than 10 works (left out of the group tables) | 7 |
| Works in those traditions | 46 |

## Addendum: the traditions over time

Added in phase 10, for the essay's eras and the Traditions screen's section "Over time". Descriptive: the comparison was not part of the robustness check, and outside the anglophone works an era holds a few dozen works of many traditions.

**Table 38. Stance per era, anglophone and other traditions**

The anglophone works (primary tradition) against the works of every other tradition together, on the three axes, as in Table 11; means over fewer than 5 works are shown as –.

| Era | Anglophone works | Society | Novum | Horizon | Other works | Society | Novum | Horizon |
|---|---|---|---|---|---|---|---|---|
| before 1810 | 6 | +0.67 ± 0.42 (6) | +0.83 ± 0.40 (6) | +0.67 ± 0.49 (6) | 15 | +0.73 ± 0.27 (15) | +0.67 ± 0.29 (15) | +0.50 ± 0.29 (14) |
| 1810–1829 | 3 | – | – | – | 1 | – | – | – |
| 1830–1849 | 5 | −0.20 ± 0.20 (5) | −0.60 ± 0.51 (5) | −0.20 ± 0.20 (5) | 5 | 0.00 ± 0.84 (5) | +0.20 ± 0.73 (5) | +0.40 ± 0.40 (5) |
| 1850–1869 | 4 | – | – | – | 10 | +0.30 ± 0.26 (10) | +1.10 ± 0.31 (10) | +1.00 ± 0.30 (10) |
| 1870–1889 | 10 | −0.20 ± 0.47 (10) | −0.30 ± 0.47 (10) | −0.40 ± 0.40 (10) | 18 | 0.00 ± 0.11 (18) | 0.00 ± 0.20 (18) | +0.24 ± 0.26 (17) |
| 1890–1909 | 22 | −0.45 ± 0.26 (22) | −0.36 ± 0.36 (22) | +0.36 ± 0.25 (22) | 23 | +0.57 ± 0.20 (23) | +0.74 ± 0.24 (23) | +0.52 ± 0.22 (21) |
| 1910–1929 | 24 | −0.04 ± 0.18 (24) | +0.04 ± 0.24 (24) | +0.42 ± 0.19 (24) | 35 | −0.37 ± 0.16 (35) | −0.23 ± 0.22 (35) | +0.15 ± 0.15 (34) |
| 1930–1949 | 57 | −0.33 ± 0.12 (57) | −0.32 ± 0.16 (57) | +0.21 ± 0.13 (57) | 28 | −0.32 ± 0.23 (28) | −0.46 ± 0.26 (28) | −0.36 ± 0.18 (25) |
| 1950–1969 | 138 | −0.59 ± 0.07 (138) | −0.41 ± 0.10 (138) | +0.17 ± 0.09 (138) | 49 | −0.29 ± 0.12 (49) | −0.20 ± 0.16 (49) | +0.09 ± 0.15 (45) |
| 1970–1989 | 168 | −0.59 ± 0.06 (168) | −0.21 ± 0.08 (168) | +0.22 ± 0.07 (166) | 61 | −0.61 ± 0.12 (61) | −0.64 ± 0.12 (61) | −0.29 ± 0.11 (52) |
| 1990–2009 | 121 | −0.69 ± 0.07 (121) | −0.35 ± 0.09 (121) | +0.32 ± 0.08 (118) | 56 | −0.89 ± 0.12 (56) | −0.77 ± 0.13 (56) | −0.25 ± 0.11 (51) |
| 2010–2025* | 53 | −0.77 ± 0.13 (53) | −0.21 ± 0.15 (53) | +0.54 ± 0.11 (52) | 23 | −1.04 ± 0.17 (23) | −1.13 ± 0.17 (23) | −0.14 ± 0.19 (21) |
| all | 611 | −0.55 ± 0.04 (611) | −0.29 ± 0.05 (611) | +0.25 ± 0.04 (605) | 324 | −0.37 ± 0.06 (324) | −0.31 ± 0.07 (324) | +0.01 ± 0.06 (296) |
