# Interface

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Principles](#principles)
- [Addresses and navigation](#addresses-and-navigation)
- [Shared state](#shared-state)
- [Screens](#screens)
- [Common behaviours](#common-behaviours)
- [Data the page needs](#data-the-page-needs)
- [Visual system](#visual-system)
<!-- /toc -->

## Introduction

How the page is organized: its screens, what each one shows and from which data, how a reader
moves between them, and the behaviours they share. The visual design is decided separately
(phase 7.2 and 7.3, in [visual-system.md](visual-system.md)); this document fixes the structure that every visual direction must serve.

The page is a single HTML file that runs offline, in English, Spanish and Portuguese. It answers the seven
questions of [protocol.md](protocol.md#1-purpose-and-research-questions) and reports the
[findings](findings.md) with their uncertainty.

## Principles

- **The works first.** Every chart is made of works or leads to them: a mark, a band or a cell
  opens the works behind it.
- **Uncertainty is shown, not hidden.** Windows with too few works, the latest window cut at the
  present, works of provisional relevance, unknown endings and findings that are not robust each
  have a visible mark.
- **One state, many views.** Search, filters and the selected work are shared by all screens and
  kept in the address, so any view can be linked and reopened.
- **Spoilers are hidden by default** (see [Common behaviours](#common-behaviours)).
- **Readable without colour.** Colour encodes the codebook groups and stance, but every encoding
  has a second channel: position, label, pattern or a table.
- **Every language from the start.** Every interface string exists in English, Spanish and
  Portuguese; content shows in English, marked, until its translation (phase 9). The language
  switch reads EN · ES · PT, each language named in itself for screen readers.

## Addresses and navigation

**Address scheme:** `#/<lang>[/<screen>[/<id>]][?<state>]`, with `lang` `en`, `es` or `pt`. The
page opens on the home page, `#/en`.

| Screen | Address | Stage |
|---|---|---|
| Home | `#/en` | 8.7 |
| Essay | `#/en/essay`, `#/en/essay/<part>` | 10.3 |
| Timeline | `#/en/timeline` | 8.1 |
| Work | `#/en/work/<id>` (the panel over the current screen) | 8.1 |
| Catalog | `#/en/catalog` | 8.2 |
| Theme river | `#/en/river`, `#/en/river/<group>` | 8.3 |
| Stance | `#/en/stance`, `#/en/stance/themes` | 8.3 |
| Lineages | `#/en/lineages`, `#/en/lineages/<id>` | 8.4 |
| Anticipation × reaction | `#/en/events` | 8.4 |
| Gaps | `#/en/gaps` | 8.5 |
| Tropes | `#/en/tropes`, `#/en/tropes/<code>` | 8.5 |
| Traditions | `#/en/traditions`, `#/en/traditions/women`, `#/en/traditions/movements`, `#/en/traditions/canon` | 8.5 |
| Methodology | `#/en/method`, `#/en/method/<section>` | 8.6 |

The essay comes first in the header menu and has its own line on the home page. The cover credits
are a section of the methodology.

**State in the query string:**

| Key | Meaning | Example |
|---|---|---|
| `q` | Search text | `q=orwell` |
| `t` | Traditions (primary) | `t=japanese,chinese` |
| `lv` | Levels | `lv=core,relevant` |
| `g` | Codebook groups | `g=social-orders` |
| `c` | Codes | `c=artificial-intelligence` |
| `y` | Year range | `y=1900-1950` |
| `w` | A woman among the authors | `w=1` |
| `m` | Movement | `m=cyberpunk` |
| `sg` | Subgenres | `sg=space-opera,dystopia` |
| `sel` | Selected work (opens the panel) | `sel=nineteen-eighty-four` |
| `by` | What colour encodes on the timeline: `group` or `tradition` | `by=tradition` |
| `axis` | Stance axis | `axis=horizon` |
| `few` | The stance's cells of fewer than 3 works, shown hatched | `few=1` |

`#/pt/river?g=minds-machines&sel=neuromancer` is the theme river in Portuguese, opened on the
group "Minds and machines", with *Neuromancer* in the panel.

**Global header,** on every screen: the logo and the title (back to the home page), the screen menu, search and
the language switch, which keeps the screen and the state. Below it, each screen has its own row of
controls: the filters and the count of works that pass ("312 of 935 works"), and the screen's view
controls beside them.

**On the phone** the header folds into a bar with the title, search and a menu button; filters
open in a sheet.

## Shared state

**Search** matches every form of a title (main, transliterated, first published, English,
Brazilian) and the author names, without accents or case. Results list as works, with year and
author; choosing one selects it.

**Filters** narrow the works on every screen. Works that do not pass are dimmed on the timeline
and dropped from the counts elsewhere. A group or code filter passes a work that has the code
among any of its novum or question codes, while a work's lane on the timeline is the group of its
main novum, the first of its codes; so a work that passes "Social orders and conflict" may sit in
the lane of another group. The theme river, the stance, the lineages, anticipation × reaction, the
gaps, the tropes and the traditions are computed in the page over the works that pass, by the same
rules as the metrics (`web/src/data/live.ts` and `web/src/screens/timeline/mix.ts`, held to
`metrics.json` over the whole corpus by their tests); under a filter they say so, and leave out the
robustness check's marks, which were made over the whole corpus. The timeline's novum mix follows
the filters when the timeline shows only the filtered works, and is the whole corpus's otherwise,
which it says.

**Selection** is one work at a time. It opens the work panel and highlights the work and its
relations on the current screen. Choosing a screen in the header menu closes the panel; the
language switch, the panel's own links and the browser's back button keep it.

## Screens

Each entry gives the question it serves, what it shows, its data (`app-data` is
`web/src/generated/app-data.json`, `metrics` is `web/src/generated/metrics.json`) and how it
adapts to the phone.

### Home

- **Question:** what the map is for, and where each question is answered.
- **Shows:** the map's name; what it is for, in a sentence; under it, a thin line across the
  name's columns to the essay, its icon, "Essay:" and the essay's title; and a block for each
  other entry of the menu, in its order, each with an icon drawn as the form of its chart, its name
  and what it shows in a sentence. On a wide screen the name sits in the first two columns of a
  grid of five by three, beside six blocks and above the other five, those two columns a little
  wider so that the name in Portuguese takes two lines, and the whole fits the window without
  scrolling.
- **Data:** the number of lineages, from `app-data`.
- **Interactions:** a block opens its screen, keeping the filters; the work's block, which has no
  screen of its own, takes the focus to the search. The page opens here, and the title in the
  header leads back here, clearing the filters and the selection.
- **Phone:** the name on top and the blocks in one column; three or two to a row on a narrower
  window or beside the work panel.

### Essay

- **Question:** what the map shows when it is read whole.
- **Shows:** the essay *Centuries Imagining Tomorrow*, on one long page, in seven numbered sections:
  - 1, an introduction;
  - 2, "Eras": a paragraph on how the eras are drawn and what their percentages count, then the
    seven eras, from the precursors to the present, as its subsections, 2.1 to 2.7;
  - 3 to 5, three sections across the eras:
    - the long view;
    - who answered whom;
    - scope and limits, with the canon set against the Hugo and Nebula shortlists;
  - 6, a conclusion;
  - 7, the references, a pointer to the Methodology's sources.
- **Head:**
  - the title;
  - what the essay is about, in a sentence;
  - its length, in words and minutes.
- **Spoilers:** the essay tells endings, so it has no spoiler switch: the introduction opens on a
  warning, and a figure's list shows every horizon.
- **Text:** in the serif, justified with the language's hyphenation; a work's title, in italics,
  is a link. Text, figures and cards share one width, up to 880 px, so that their edges line up.
- **Figures:** among the paragraphs, each the chart of a screen drawn live over all the works,
  whatever the filters, with its caption and a link to its screen:
  - the three stance axes by period, the Stance screen's "All works";
  - one theme's row of the stance map, on the society;
  - a lineage, as on the Lineages screen: its works as dots on the years, each drawn by a curve
    to its cover in the row below, in order; a cover names its work, year and author under the
    pointer and opens the work's page; its caption opens on the lineage's name in bold;
  - the canon against the finalists, the Traditions screen's view;
  - an era's shelf, at the end of its part: its core works as covers, each opening its record,
    with a link to all the era's works in the catalog.
- **Cards:** they lead to the other screens, each with the screen's icon and name and a line on
  what to look at there.
- **Links:** every link of the essay opens in a new tab, so that the reader keeps their place: a
  work's title, the words that allude to a book and a shelf's cover open the work's page
  (`#/en/work/<id>`); a link to a screen, a card and "Open on the map" open the screen; a link to
  another section opens the essay on it. Only the contents move within the page.
- **Data:** `docs/essay.md`, rendered at build time by `web/scripts/export-essay.ts` into
  `web/src/generated/essay.json`; the script checks every id and address the essay names. The
  figures read `app-data` and `metrics`, as on their screens.
- **Interactions:**
  - the contents, in a column on the left, numbered (a title that takes two lines starts both
    after its number, as the headings do), the eras indented under "Eras", mark the part
    in view; a part chosen there is scrolled to and kept in the address (`#/en/essay/<part>`, and
    `#/en/essay/eras` for the section of the eras), which opens on it;
  - a work's title opens the work's page in a new tab, the essay keeping its place;
  - a mark of a figure lists its works, as on its screen, each horizon hidden while the spoilers
    are;
  - in Portuguese and Spanish a part shows its translation (`docs/pt/essay.md`,
    `docs/es/essay.md`) or, while none is in step with the English, the English, marked.
- **Phone,** and below 1,000 px of screen (beside the work panel, the screen it leaves), decided
  from the screen's width, not the text's:
  - the contents fold into a list above the text;
  - the figures take the screen's width;
  - the stance row wraps in rows of five;
  - the canon's stance shows one set under another.

### Timeline

- **Question:** 1, and the way into all the others.
- **Shows:**
  - every work as a dot on the year axis, the years before 1800 compressed into a narrow band;
    dots sized by level and swarmed so none covers another, core works placed first;
  - lanes by the novum group of the work's main novum or, with `by=tradition`, by the region of
    its primary tradition. Twenty traditions would make twenty thin lanes, so they are drawn in
    seven regions: Anglophone; Western Europe (classical, francophone, germanophone, Italian,
    Iberian, Nordic); Russia and Eastern Europe; East Asia; Latin America (with Brazil); South
    and Southeast Asia; Africa, the Middle East and others. A tradition added later falls in the
    last region;
  - above the lanes, the works per year, which is also where the reader chooses years; below
    them, the novum mix through time from `metrics.river`, 108 px tall, hatched where a window
    rests on fewer than 3 works and cut at the present;
  - eras as columns in the background; under the axis a tick for every event, and the turning
    points named in a staircase (within a chosen range, every event that finds room); the years
    of provisional relevance (from 2022) marked;
  - on selection, arcs from the selected work to its earlier and later related works, with rings
    and labels that do not collide; the tooltip of a related work says how they relate.
- **Controls:** show all works, those that do not pass the filters dimmed, or only the filtered
  works, the chart then closing on them as a range of years does: their years on the axis (with
  the eras, the events and the mix), and only the lanes that hold one of them. Pressed when no
  filter leaves out a work of the years shown, the switch says so, and it returns to all works
  when the filters are cleared. Colour by group or
  tradition; level, the same filter as the Level chips of the Filters panel; spoilers; filters;
  fold each series into one dot, its first volume within the years shown, with the number of
  volumes in the tooltip; the data table, whose button then reads "Chart"; reset the selection.
  When the row does not fit it folds one step at a time, and what leaves it waits in the Filters
  panel: the count drops its second part, the Level control goes (the panel has the same chips),
  then Reset selection, Show and the data table; Colour by, Spoilers and Fold series are the last
  to leave. Beside the work panel, where those three never fit, they go first, and Show stays
  longest. The selection's relations are drawn as arcs whichever works are shown.
- **Filters panel:** level and years side by side; the novum groups (the lanes) and, apart, the
  groups of the questions the works discuss; traditions; movement; subgenres; a woman among the
  authors, as a section of its own.
- **Data table:** the works that pass, with year, title, author, lane and level, each title
  selecting its work and the arrows moving between them; and the events, the eras and the novum
  mix by window, with the numbers of the tooltips.
- **Data:** `app-data.works` (year, level, novum, traditions, series, provisional, precursor),
  `app-data.relations`, eras and events; `metrics.river`.
- **Interactions:** hover for title, author and year; click to select. A drag across the works
  per year sets `y`, and the axis then spans those years (focus and context); the chosen range
  moves and resizes by dragging, and a double-click or the All years button shows every year
  again. The years can also be typed in the Filters panel.
- **Phone:** the year axis runs vertically and scrolls, the eras as chapters; lanes become
  columns of dots. A finger covers several dots, so a first tap shows the work under it (ring and
  tooltip) and a second opens it; the panel opens as a full-screen sheet. Colour by and the data
  table sit in the row of controls.

### Work panel

- **Question:** all of them, for one work.
- **Shows:**
  - cover with edition and credit;
  - titles: display title, original (in its script, with the transliteration), first published;
  - authors; year, with the year written, of the book edition or of the first part when they
    differ, and "circa"; era; movements; subgenres, each with its definition and its evidence as
    a tooltip; traditions; language; country of first publication; format; venue; series;
    editors; the works a collection reprints; level, provisional, precursor, boundary case;
    awards, one to a line, three lines of text and the rest behind "Read more";
  - premise, what it discusses, why it matters; novum codes with mode and description; question
    codes with weight and note;
  - the stance on three axes with its note, marked when the work is ambivalent or its ending
    unknown;
  - relations, earlier and later, with type, evidence and description;
  - lineages that include the work, each step's text as a tooltip;
  - its relevance, the seven scores from 0 to 3 that set its level, with their justification and
    sources (each source's note as a tooltip), and the reason when the level was set by hand;
  - the later events it anticipated;
  - its author: dates, country, note, and the author's other works on the map;
  - in an "Explore" section, the work's resonance rank, marked as not robust when it is not, and
    its counts of related works.
- **Data:** `app-data.works`, `app-data.relations`; lineages with their step texts, relevance
  scores, authors and events (8.0); `metrics.resonance`, `metrics.descent`.
- **Interactions:** previous and next within the current list; links to related works and to the
  lineage; Esc closes, and so does choosing a screen in the header menu.
- **Phone:** full-screen sheet, sections collapsible, cover at the top.

### Catalog

- **Question:** lookup.
- **Shows:** a table of the works that pass the filters and the search (`q`): cover thumbnail,
  title, author, year, primary tradition, level, main novum with its group's colour, and the
  stance on the three axes. The horizon is a spoiler: hatched until the reader shows the spoilers,
  and only then can the table be sorted by it, since the order would tell the endings.
- **Data:** `app-data.works`.
- **Interactions:** sort by any column, ascending or descending; a row selects its work, and the
  arrows move between rows. The header's search leads here too: below its results, "All N in the
  catalog" opens the catalog on the search.
- **Narrower screens:** beside the work panel and on a smaller window the table keeps its rows
  and folds the columns that matter least (tradition and main novum, then cover and level); its
  header row stays under the page's header. A work of provisional relevance carries its mark by
  its level; the footer explains the hatched horizon, the unknown ending and that mark.
- **Phone:** a list of cards with cover, title, author and year.

### Theme river

- **Question:** 1, how widespread each idea becomes and when.
- **Shows,** as the approved direction draws it, over the 20-year windows advancing by 5 (a
  window of 1810 to 1830 holds the works of 1810 to 1829):
  - the works per window as bars, with their number;
  - the mix of the novum groups, stacked to 100%, each group named inside its band or beside it,
    the eras as columns;
  - one group in detail, chosen by its chip and kept in the address (`#/en/river/space-contact`;
    a group filter opens on its group): the share of works carrying it with its 95% interval,
    and the share of each of its codes, in neutral inks told apart by dash;
  - the robustness check's trend of each code ("+1.0 points a decade") and its peak (a diamond),
    marked ≈ and hollow where they did not hold;
  - the uncertainty marks: hatched windows of fewer than 3 works, the windows cut at the present
    after a dotted line and faded.
- **Filters:** the works per window, the mix and the shares are computed over the works that pass,
  by the metrics' rules (`mixOf`, `codeSharesOf`); a window left with no work is covered in the
  mix rather than split evenly, and says "–". The trends and peaks, found over the whole corpus,
  are left out under a filter, which the screen says.
- **Data:** `metrics.river` (windows and group shares), `metrics.prevalence` (per code),
  `metrics.robustness`; under a filter, `app-data.works`.
- **Interactions:** hover for a window's works, a band's share and interval, a line's value; a
  click on a band or a line lists its works in that window, of those that pass the filters. The data table lists every window for
  the groups (with their share of the mix) or for the open group's codes (with their trends and
  peaks), and each row's count of works opens its list: the keyboard's way to the works.
- **Phone:** one column, scrolling down: the bars, the mix, the group chips, the detail and its
  values in the last full window. Beside the work panel the screen is the same column.

### Stance

- **Question:** 2.
- **Views:** chosen first in the row of controls, before the axis, which only the second has
  (so that the main finding of the map has a chart of its own):
  - **All works** (`#/en/stance`, the default): the mean of all the works in each period on the
    three axes at once, as three lines, each in its own colour (docs/visual-system.md, "The three
    axes"), named in a key above and by their short names at their right ends. Each mean is a dot
    in its line's colour, hatched under 3 works, with no interval drawn (the tooltip gives the
    standard error); the periods are those of the map below, with their works under them. Each
    work counts once, weighted as the metrics weigh it; the horizon leaves out the unknown endings
    and says how many. A dot, by click or by keyboard, lists the period's works with their stance
    on its axis. No table is shown, the chart giving the same numbers; a screen reader has one.
    Over the whole corpus the means are those of the findings (Table 11), but for the first
    period, which gathers every work before 1830.
  - **By theme** (`#/en/stance/themes`): the heat map below.
- **Spoilers in All works:** under a filter a period of a few works can tell their endings, so the
  horizon's line waits for the spoilers there, with a sentence and a button; with no filter it
  shows.
- **Shows, by theme:** a heat map of theme by period on one axis at a time (society, novum, horizon), the
  axis named under the title with a sentence on what it measures. The themes are the codebook's
  codes, grouped by novum group and then by question group; the periods are the 20-year windows
  that do not overlap, from 1810, the first one, "before 1830", gathering every earlier work too,
  and the last one dotted as cut at the present. Each cell takes the
  stance palette by its mean and shows the mean, so it reads without its colour; its number of
  works is in its tooltip and its accessible name. A cell of fewer than 3 works, too few to read
  alone, is left out unless the reader shows those cells, and then it is hatched; an empty cell
  has no work it shows. The line is lower than the metrics' own (5 works for a finding), since the
  map is so sparse. A last column gives the mean over all years: over every work with the theme,
  not a mean of the periods' means; it is marked ≈ where its sign did not hold in the robustness
  check. A sentence under the title says that a work counts in every theme it carries (each novum,
  and each question of weight 2 or more), so that filtering by one theme leaves the other themes
  of the same works on the map.
  A theme counts the works that carry it as a novum or as a question of weight 2 or more, as the
  metrics do, and the horizon leaves out the unknown endings: a cell's list holds the works it
  counts. The horizon leaves out the works whose ending is unknown and says how many. The map is
  itself an HTML table, so it needs no other.
- **Filters:** the map is computed in the page over the works that pass, with the metrics' rules
  (reprint collections weighted down, standard error over the effective number of works); over the
  whole corpus its cells of 5 works or more are those of `metrics.stanceWindows`, but for the
  first period, whose window in the metrics leaves out the works before 1810. The periods at
  either end with no cell shown drop, and so do the themes and groups with none; an empty period
  between two full ones stays. Under a filter the ≈ marks are left out, since the robustness check
  was run over the whole corpus.
- **Spoilers:** a filtered mean can give endings away (five works at −2), so the horizon axis is
  covered while the spoilers are hidden, with a button to show them.
- **Layout:** on a window of 1,480 px or more the filters stand open in a column on the left of
  the map, part of the page rather than a box, its width set by the window alone; below that they
  sit behind the Filters button and the map is centred. The block of the heading and the map
  keeps the width of the widest map, so that a filter or an axis moves neither the texts nor the
  themes: a narrower map keeps to the left, beside its themes. The axis's sentence wraps at the
  same measure as the screen's.
- **Data:** `app-data.works` (stance, codes, reprints), `metrics.stanceWindows`,
  `metrics.robustness`.
- **Interactions:** switch axis (`axis`); show or hide the cells of fewer than 3 works, hidden by
  default ("Under 3 works", `few`); a cell's tooltip gives its mean, standard error and
  works; a click lists its works, of those that pass the filters, with their stance on the axis,
  the horizon hidden until the reader shows the spoilers.
- **Phone:** one theme at a time, chosen in a list, as a line over the periods with its interval
  and a small table; the same below 1,100 px and beside the work panel.

### Lineages

- **Question:** 4 and 3.
- **Shows:** the 12 lineages, each with its span, its number of works and traditions, its steps
  as dots on the years (the years above the line), each dot drawn by a curve to its cover below
  (a cover names its work, year and author under the pointer, so that a lineage's works can be
  seen without opening it), and its summary folded. A lineage opens (`#/en/lineages/<id>`)
  as a narrative, one step per work in the order of the years: the step's number, the work's
  cover, year and title, its author, tradition and level, the relation recorded with the step
  before (type and evidence, its description folded under them), and the step's text. A rail of the
  steps on the years, the years before 1800 compressed as on the timeline, stays above the
  narrative with the step in view in paper. The turning points are told here and through the
  relations, not through resonance.
- **Spoilers:** the summaries are written to tell no ending, so the index has no spoiler switch;
  in a lineage, a step's text that tells how a work ends (the work's own or one it names) is
  hidden while the spoilers are, and so is the description of its relation; what a work's own
  record states without a spoiler mark is not hidden here either, but for the recordings of *The
  Invention of Morel*, its central revelation, hidden wherever a lineage tells it.
- **Filters:** each lineage keeps the steps whose work passes, and says how many of its works
  that is; a lineage with none of them leaves the index, and its address says so.
- **Data:** lineages with their spoiler marks, `app-data.works`, `app-data.relations`.
- **Interactions:** a step on the rail, or the arrows on a step, brings the next one into view; a
  title or a cover selects the work. A lineage opens at its top with the focus on its title, or
  at the step of the work open in the panel; back on the index, the focus returns to its card.
- **Phone:** the same narrative, one step per screen, with the previous and next step.

### Anticipation × reaction

- **Question:** 5.
- **Shows:** one row per event, with its year, name and category, on the years of the timeline
  (the years before 1800 compressed): the works with one of its novum codes, light before it and
  grey from it on, provisional works hollow; the event a line in ink, the earliest work ringed
  with a dashed line to the event, and a diamond on the works the event names as having imagined
  it, drawn on the row even when they carry other codes. Three columns give the lead of the
  earliest work and the share of works with the idea in the 20 years before the event and in the
  20 from it, hatched when fewer than 3 works and dotted where the 20 years reach the present,
  with their counts and intervals in a tooltip and in words for a screen reader. A row opens into
  the event's description, its ideas, its earliest and named works, the two shares in words, and
  the lists of every work before it and from it on.
- **Filters:** the dots, the earliest work, the lead, the shares and the lists are computed over
  the works that pass, and only the events with one of them keep their row.
- **Data:** events and `app-data.works`, by the rule of `metrics.anticipation`.
- **Interactions:** categories narrow the rows; the rows go by year or by lead (`Order`); a dot
  selects its work.
- **Phone:** the list of events with their lead and shares, each opening the same way; the same
  below 980 px.

### Gaps

- **Question:** 1.
- **Shows:** four views, chosen in the row of controls:
  - the matrix: every pair of the 82 codes in the lower triangle, the codes in the codebook's
    order by group, each group with its band and name, and the two families braced on the left,
    the novum codes above the questions, a firmer line setting off the block where they meet. A
    cell's colour is its ratio against chance on one scale: green where the two codes share
    works more often than chance, fuller up to 10 times; magenta where less often, fuller down to
    a third, so that the fullest magenta is a gap (expected in 3 works or more, found in a third
    of that or fewer); faint near chance. The ratio is the lift for a pair in 3 works or more, and
    the works over chance's for one in fewer that chance would put in 3; a pair with neither is
    too few to say, and empty. Each code is named right after its cell on the diagonal, which names its row
    and its column; the cell under the pointer lights its row, its column and their names;
  - the gaps, by the works chance would give;
  - the 60 strongest pairs, with the works together, by chance and the ratio, marked ≈ where the
    robustness check did not hold; or, with a code chosen, every pair of that code and its gaps,
    the way to any cell by keyboard;
  - the stance gaps: every theme's works on each axis split by sign (below 0, at 0, above 0),
    against all the works, whose bar stands on top and whose two splits run down each column as
    dotted guides; the themes in their groups, one family at a time (Novum codes or Questions,
    switched above the chart). A stance gap, a sign that chance would give the theme in 3 works
    or more and that it takes in 1 or none, is outlined where all the works would put the sign;
    a bar of fewer than 3 works is hatched. The horizon's column is covered while the spoilers
    are hidden, as on the stance screen, and the view has the spoiler switch. A bar's tooltip
    gives its counts and shares, all the works' and its gap; a click lists the works of that
    sign, with their stance. Its data table lists every count, each listing its works, the gaps
    marked. In one column, one axis at a time, chosen in a list, the name over its bar.
  The lists are the matrix's data table. "By chance" and the ratio count a collection that
  reprints works of the corpus for the share of its new pieces, as the metrics do; "together"
  counts works. The text under the title works one pair through (the works it shares, the number
  chance would give and the ratio); a key, "How each cell is classified", gives the scale with
  its rule and the empty cell with its own, told from a gap by its numbers (0 together where
  chance gives 4.9 is a gap; where chance gives 0.8, too few to say), and says when a work counts
  for a code; the legend gives the two ends of the scale and the empty cell. Every cell's
  tooltip gives the works together and chance's, the empty ones too.
- **Filters:** the pairs, the gaps and the stance gaps are computed over the works that pass; the
  ≈ marks are left out under a filter.
- **Data:** `app-data.works`, by the rules of `metrics.associations`, `metrics.gaps` and
  `metrics.stanceGaps`; `metrics.robustness`.
- **Interactions:** a cell, or a count in a list, lists the works with both codes that pass the
  filters.
- **Phone:** the three lists; the same below 1,100 px. A window too narrow for the matrix
  scrolls it sideways.

### Tropes

- **Question:** 1, how ideas age.
- **Shows:** the 38 novum codes with a life cycle, by novum group, each with its first work, its
  number of works and a small chart of the mix of its modes (originates, develops, conventional,
  subverts, satirizes) over the 20-year windows: stacked shares, the windows of fewer than 3
  works hatched, the windows cut at the present narrower, faded and set off by a dotted line.
  The text under the title says that the windows overlap, so that a work counts in four bars side
  by side, and a key gives what each mode records, from the protocol. A code opens
  (`#/en/tropes/<code>`) into the chart at full size, with the works per window above it and a
  line at the first work when it falls within the windows; its data table behind a switch, whose
  counts list the works of a window or of a mode in it; and its works by mode, each column under
  its mode's definition and folded to its first twelve.
- **Filters:** the shares, the counts and the first work are computed over the works that pass;
  the codes none of them carries leave the index. The axis keeps the whole corpus's years.
- **Data:** `app-data.works` (each novum's mode), by the rule of `metrics.lifeCycle`.
- **Interactions:** a bar, or a mode within it, lists the works of that window and mode.
- **Phone:** one novum at a time, chosen in a list.

### Traditions

- **Question:** 6.
- **Shows:** four comparisons, chosen in the row of controls (`#/en/traditions`,
  `#/en/traditions/women`, `#/en/traditions/movements`, `#/en/traditions/canon`). The fourth,
  "Canon and finalists" (question 7), sets the anglophone novels and fix-ups
  of the map since 1953 against the Hugo and Nebula best-novel finalists outside it, as the
  findings do (Tables 32, 34 and 35):
  - the stance of four sets on the three axes, as bars from zero, the canon first:
    - the anglophone canon;
    - its works that were finalists;
    - its works never shortlisted;
    - the finalists outside the map, with how many of their endings are unknown;
  - the themes whose share differs most, six each way, among those in 3% or more of either set,
    as two bar charts on one scale, the canon's share in teal and the finalists' in grey, with the
    note that the finalists were coded with fewer questions per work; a theme lists the canon's
    works with it, since the finalists outside have no records in the map;
  - fixed sets, read from `metrics.canon`: the view does not follow the filters, and says so.

  The first three:
  - for the traditions, a world map of where the works were first published, each country at its
    capital, a circle's area its works, in all years or in one of the stance's periods, with the
    traditions beside it by their works in that period; picking one out shows its works in
    paper, the others as outlines, and lights its countries. Its data table lists each country
    with its works and traditions;
  - for women among the authors or editors, their share of the works over time: in each 20-year
    window of the theme river, with its 95% interval, against all the years as a dashed line,
    hatched under 3 works and dashed where the window is cut at the present; a window lists its
    works by a woman, and a data table gives every window. Under the filter "a woman among the
    authors" every work has one, and the chart gives way to a line that says so;
  - for each comparison, the stance of each group (10 works or more) on the three axes, with all
    the works as the first row: its mean as a bar from zero in the stance palette, the value beside
    the bar's end (right of a positive bar, left of a negative one), each axis's zero line running
    down the table, its 95% interval in the tooltip, the unknown endings left out of the horizon;
  - for the traditions only, "Over time": the anglophone works against every other tradition
    together, period by period, since one tradition alone is too small to follow through the
    periods (the findings' Table 38):
    - a small chart per axis, side by side, each on −2 to +2;
    - two lines, the other traditions in teal and the anglophone works in grey;
    - each mean a dot that lists its works, hatched under 3 of them;
    - the period cut at the present after a dotted line;
    - under a filter, the horizon waits for the spoilers, as on the Stance screen;
  - and the themes more frequent in each group than in all the works (novum codes and questions
    of weight 2 or more): at least half as often again, in 3 of the group's works or more, the
    five most marked. Each group has a small bar chart, its themes as rows of two bars with their
    shares beside them, the group's in teal and all the works' in grey (a key above says so), to a
    tenth below 10%; every chart of the section shares one scale. The text works the most marked
    theme through as an example, and a theme lists the group's works with it.
  The map is Natural Earth's 1:110m countries (public domain) in the Equal Earth projection,
  embedded at 47 KB (`web/src/geo/`).
- **Filters:** the map, the groups, their stance and their themes are computed over the works that
  pass, and "all the works" means all of those; a group with fewer than 10 of them is left out.
- **Data:** `app-data.works`, by the rules of `metrics.groups`; the embedded countries.
- **Interactions:** a country lists its works in the period (of the tradition picked out); a theme
  lists the group's works with it.
  Women among the authors or editors and the movements are compared by stance and by themes, not
  on the map, whose countries are those of the traditions.
- **Phone:** the map gives way to its table and the list of traditions, each listing its works;
  the stance goes group by group, an axis per line; the charts over time go one under another; the
  same below 1,000 px.

### Methodology

- **Question:** how the answers were made.
- **Shows:** one section at a time, chosen in a column on the left and kept in the address
  (`#/en/method/<section>`), with the section's headings in a column on the right: the sections
  of `docs/methodology.md` (introduction, corpus, the record, the codebook, reliability, relations
  and lineages, context, metrics, the control sample, covers and images, limitations, sources);
  the corpus coverage of `docs/coverage.md`; all the codes, by family and group, each with its
  definition, inclusions, exclusions and examples; and the credits: every image with its work, kind,
  edition, credit, licence and source, then the fonts and the map. In Portuguese the documents
  show in English, marked, until phase 9.
- **Data:** `docs/methodology.md` and `docs/coverage.md`, rendered to HTML at build time
  (`web/scripts/export-method.ts`, so the page carries no Markdown parser), `data/codebook.json`,
  and the cover credits from `app-data.works`.
- **Phone:** the sections are chosen in a list; no column of headings.

## Common behaviours

- **Spoilers.** Hidden until the reader asks: the "why it matters" text when it reveals the
  ending, the horizon value and the stance note, and the lineage texts that tell an ending. A
  global switch among each screen's controls shows them all (inside Filters when the row folds).
  Aggregated charts are not spoilers, except the stance's horizon axis, which follows the filters
  and is covered while the spoilers are hidden. "Show" on one text gives the focus to the text it
  reveals.
- **Covers.** Thumbnails in the panel, the catalog and the lineages; the timeline has none, even
  within a chosen range. Each shows its edition and its credit where it appears large. A work
  without a cover gets a typographic placeholder with its title, not a stock image.
- **Uncertainty marks,** one style each, the same on every screen: too few works; cut at the
  present; provisional relevance (works since 2022); unknown ending; not robust.
- **Untranslated content** in Portuguese shows in English with a small mark, until phase 9.
- **Numbers** follow the reader's language (decimal comma in Portuguese).
- **Motion** only explains a change of state (a filter, a selection, a step in a lineage) and
  respects `prefers-reduced-motion`.
- **Keyboard:** every control reachable; arrows move between works in a list, and between the
  panel's works only from the panel or the header, so that a lineage or a table that scrolls keeps
  its own; Esc closes a tooltip or a menu first, then the panel; a screen chosen in the menu takes
  the focus. In forced colours a pressed control keeps an outline.
- **Every chart has a table** behind a "Data" switch, for screen readers and for checking.

## Data the page needs

`app-data.json` holds the works with every field the panel shows, their texts, the relevance
scores with their justification and sources, the subgenres with their evidence, and the covers;
the relations, lineages, eras, movements, events, series and the subgenres' definitions; and the
authors' names, dates, countries and notes. Each title and
original name in another script carries its language tag, so the browser picks the right font
([visual-system.md](visual-system.md#titles-and-names-in-other-scripts)). `metrics.json` holds the
metrics, with the shares by novum group for the theme river. Both are written from `data/` before
every build (`web/scripts/export-app-data.ts` and `export-metrics.ts`), with the methodology's
and the essay's documents (`export-method.ts` and `export-essay.ts`).

## Visual system

The colours, type, layout, components, languages and size budget are in
[visual-system.md](visual-system.md).
