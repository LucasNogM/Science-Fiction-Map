# Visual system

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Principles](#principles)
- [Colour](#colour)
- [Typography](#typography)
- [Layout](#layout)
- [Components](#components)
- [Motion](#motion)
- [Languages](#languages)
- [Budget](#budget)
<!-- /toc -->

## Introduction

The colour, type, layout and components of the page, fixed in phase 7.3 from the approved
interface design, and the languages and size budget of phase 7.4. Phase 8 builds the screens of
[interface.md](interface.md) with these rules.

The approved design is a mockup with real data, in
`review/interface/directions/direction-4-merged.html`; the reader's choices that shaped it are in
`review/interface/directions/direction-approved.md`. The same mockup with this visual system
applied is `review/interface/system/template.html`, and `review/interface/system/specimen.html`
shows the colours, the colour-vision tests and the type.

## Principles

- **A dark ground, flat inks, no decoration.** Colour always means data or the selection; the
  interface itself is ink on slate.
- **Every colour has a second channel:** position, a label, a pattern or a dash, so no reading
  depends on telling two colours apart. The palettes are still chosen to stay apart for readers
  with colour blindness.
- **The selection reads first.** When a work is selected, the works unrelated to it recede to
  22% opacity; the selection, its relations and their labels stay at full strength.
- **Every chart has a tooltip,** with a mouse or a touch, and its data stays reachable without it
  (labels, a table behind "Data table").
- **Uncertainty has one mark each,** the same on every screen.
- **Texts fold, charts do not squeeze.** Long texts show three lines with "Read more"; charts keep
  a minimum height and the page scrolls instead.

## Colour

### Tokens

| Token | Value | Use | Contrast on the ground |
|---|---|---|---|
| ground | `#121a23` | the page | |
| ground2 | `#18212c` | the work panel | |
| ground3 | `#1f2a36` | raised areas, era chapters on the phone | |
| bar | `#07090c` | header and footer bars | |
| ink | `#e8edf2` | titles, labels | 14.9:1 |
| ink2 | `#b3bfcb` | secondary text | 9.4:1 |
| ink3 | `#8d9aa8` | notes, axes | 6.1:1 |
| text | `#d8dfe6` | reading text | 13.0:1 |
| rule | ink at 14% | section rules, lane borders | |
| paper | `#ece3d0` | the selection: its ring, its arcs, the current step | 13.7:1 |
| accent | `#5ec4c0` | question weights and relevance scores | 8.5:1 |

### Novum groups

A categorical palette after Okabe and Ito, lifted for the dark ground. Each pair of groups was
tested as readers with each type of colour blindness see it (the simulation of Machado, Oliveira
and Fernandes, 2009, at full severity) and measured with CIEDE2000.

| Group | Ink | Contrast on the ground |
|---|---|---|
| Minds and machines | `#3d8fe0` | 5.2:1 |
| Life and the body | `#2bb98f` | 7.0:1 |
| Space and contact | `#e69f00` | 7.8:1 |
| Time, reality and physics | `#d88fc0` | 7.2:1 |
| Social orders and conflict | `#e8603c` | 5.2:1 |
| Catastrophe and collapse | `#f0e442` | 13.3:1 |
| Other speculative elements | `#c4cad0` | 10.6:1 |

| Vision | Smallest difference between two groups (ΔE2000) |
|---|---|
| Normal | 21.7 |
| Protanopia | 10.5 |
| Deuteranopia | 9.8 |
| Tritanopia | 9.8 |

The mockup's first palette failed this test: for protanopia, Minds and machines and Time,
reality and physics were nearly the same colour (ΔE 1.3).

### Stance

A diverging palette from vermilion (−2) to blue (+2), through a light grey (0). In a stance
scale, the value the work takes shows in its full ink and carries its number; the other cells
show the same ink mixed 20% into the panel, so each cell keeps its own hue.

| Value | Ink |
|---|---|
| −2 | `#e8603c` |
| −1 | `#f0a487` |
| 0 | `#c9d1d9` |
| +1 | `#9cc9ee` |
| +2 | `#4aa3e6` |

Smallest difference between two steps: normal 12.0, protanopia 10.8, deuteranopia 12.3,
tritanopia 10.9. The mockup's first palette (red to green) fell to 5.1 for protanopia.

### The three axes

Where the three axes are drawn together, as lines (the stance's "All works"), each takes a hue of
its own, not the stance palette: the line's height already gives the value, and the palette's
vermilion and blue would read as negative and positive.

| Axis | Ink |
|---|---|
| Society (dystopia–utopia) | `#f0e442` |
| Novum (alarm–enthusiasm) | `#9e7bd8` |
| Horizon (fatalism–hope) | `#5ec4c0` |

They are the yellow, purple and teal of the modes of a novum, apart in lightness as well as hue,
so that they stay apart for the colour-blind; each line is also named at its end.

### Codes, weights and the selection

- **The codes of a group,** drawn together with it in the theme river, use neutral inks told apart
  by dash (solid, 6 3, 2 3, 8 3 2 3, 1 2, 4 2, 10 2 2 2 2 2) and by a label at the end of each
  line; the group keeps its colour.
- **Question weights and relevance scores** fill their small squares with the accent.
- **The selection** is paper: the ring around the selected work, the arcs to its relations, the
  current step of a lineage, the "this work" marker among the related works.

### Modes of a novum

The tropes screen stacks the modes a novum's works take, in the order of an idea's life: two warm
hues while the idea is new (a bright yellow where it originates, an orange as it develops), a
grey once it settles into a convention, then two cool hues for the works that turn on it. They
are drawn only there, and the screen leaves the novum groups' inks out of its headings so that
they do not compete; "subverts" takes the accent's teal, which that screen uses for nothing else.
Under a simulation of the three dichromacies (Machado, Oliveira and Fernandes 2009, at full
severity) no two modes come closer than 17 in CIELAB distance, the nearest pair being originates
and develops for a deuteranope, which still differ in lightness; the ground stays at 41 or more
from every ink. The full review is that of 8.7.

| Mode | Ink |
|---|---|
| originates | `#f0e442` |
| develops | `#e69f00` |
| conventional | `#6b7785` |
| subverts | `#5ec4c0` |
| satirizes | `#9e7bd8` |

### Pairs of codes

On the gaps matrix every pair with enough works sits on one diverging scale of its ratio against
chance, centred on the dark ground so that the pairs near chance stay faint and only the
departures show: green (`#8cd05a`) above chance, its opacity from 0.12 at chance to full at ten
times and over (on the log of the ratio); magenta (`#d01c8b`) below, from 0.12 to full at a
third and under, the gaps' line, so that the fullest magenta is a gap. Green against magenta
rather than against red: under a simulation of the three dichromacies the two ends stay 60 or
more apart in CIELAB distance, where a red end comes within 26 of the green for a protanope. A
pair with too few works to say is left empty, a dashed square in the key. The diagonal carries
each code's group ink, the questions in `ink3`. The two families are braced on the left in ink
at 80% and 1.6 px, a space between the braces, their names set upright along them in bold
capitals; the questions' names sit on a faint ground of their own (4%). The dividers are drawn
over the cells, each in a gutter of the ground, so that they show where the cells are full: the
line where the families meet, across the names and the matrix, at 80% and 1.6 px in a gutter of
5 px; between the groups, at 45% and 1 px in a gutter of 3 px.

### Stance by sign

The stance gaps split each theme's works on an axis into three signs, in the stance inks of the
work panel's two ends and middle: below 0 `#e8603c`, 0 `#c9d1d9`, above 0 `#4aa3e6`. Three, not
the five values: five made the bars too busy to read the sign, which is what a gap is measured
on. All the works' bar stands on top of each column, 3 px taller, and its two splits run down the
column as dotted guides in ink at 55%, drawn over the bars, so that every theme reads against
them. A stance gap is a dashed outline where all the works would put the sign, in a lighter
magenta of the gaps' hue (`#ff5cc0`, 2.5 px, dashes of 6 and 3), since the matrix's `#d01c8b` in a
thin dash went nearly unseen on the bars and the ground. It is drawn over a halo of the ground
(4.5 px, solid), so that it shows on the orange of a dystopian bar as on the grey and the blue;
the legend shows it over a piece of orange bar. The chart scrolls with the page, not
inside a region of its own. The groups are headings in small capitals with their ink's square (grey for
the questions).

### Uncertainty marks

| Mark | Meaning |
|---|---|
| Diagonal hatch | too few works: fewer than 3, on every screen (a window of the timeline's mix and of the river, a stance cell, a novum's window on the tropes, an event's 20 years); in the ground's ink over a light mark. The metrics keep their own, higher lines for a finding |
| Dotted vertical line, and the band faded after it | windows cut at the present |
| Hollow dashed dot | provisional relevance (works since 2022) |
| ≈ | not robust under the robustness check |
| A note under the horizon | unknown ending |

## Typography

The approved template was drawn in Windows fonts: Century Gothic, Bahnschrift and Sitka. Other
systems do not have them, so the page embeds open fonts that keep the approved look on every
system. All three are under the SIL Open Font License 1.1, which allows a subset to be embedded.
The page credits them on the Methodology screen, beside the cover credits.

### Families

| Role | Font | Weights | In the approved template |
|---|---|---|---|
| Interface: menus, labels, controls, section titles, tooltips | Poppins | 400, 400 italic, 700 | Century Gothic |
| Numbers: years, counts, scores, axes | Barlow Semi Condensed | 300, 400, 700 | Bahnschrift |
| Reading and titles: the work's texts, the author line, work titles | Literata | 400 to 600, 400 italic | Sitka Text and Sitka Banner |

Literata stays a variable font, between weights 400 and 600 and between optical sizes 12 and 72.
The browser then draws each size in its own cut: text at 16 px, titles at 36 px, labels at 15
to 19 px. Literata is larger on its body than Sitka Banner, so the work title drops from 44 to
36 px, and to 20 px on the phone. At those sizes it matches the size the reader approved.

Each role was set beside an alternative:
- Jost for the interface: Futura proportions, narrower, with a smaller x-height.
- Sofia Sans Semi Condensed for numbers: about 15 KB lighter.
- Source Serif 4 for reading: lighter in text, and close to Sitka Banner in titles.

The comparison is the "Type" section of `review/interface/system/specimen.html`.

### Scale

| Use | Font | Weight | Size / line height (px) |
|---|---|---|---|
| Work title | Literata | 600 | 36 / 1.1; 29 / 1.1 in the phone's work sheet; 20 / 1.15 for the selected work on the phone timeline |
| Selected work on the timeline | Literata | 600 | 19, 16 and 15 |
| Author line | Literata | 400 | 19 / 1.3 |
| Titles in lists (lineage, related works) | Literata | 400 italic | 19 / 1.25; 17 / 1.25 |
| Reading text | Literata | 400 | 16 / 1.6 |
| Original title | Literata | 400 | 15 / 1.4 |
| Interface text | Poppins | 400 | 15 / 1.45 |
| Headings | Poppins | 700 | 18, 16 and 15 / 1.3 |
| Section titles | Poppins | 700, capitals, tracking 0.16 em | 12 / 1.25 over charts; 13 / 1.2, tracking 0.14 em, in the work panel |
| Fact labels | Poppins | 400, capitals, tracking 0.12 em | 12 / 1.75 |
| Labels and notes | Poppins | 400 | 14, 13 and 12 |
| Large numbers | Barlow Semi Condensed | 300 | 38 and 26 / 1 |
| Data numbers | Barlow Semi Condensed | 700 and 400 | 15, 14 and 12 |

No text is smaller than 12 px.

### Rules

- **Tabular figures** in every column of numbers and on every axis.
- **Only capitals are tracked:** the title mark, section titles and fact labels.
- **No synthetic bold or italic.** Every weight and style used is embedded.
- **The page draws once the fonts are in.** The layout measures labels to place them, so it
  waits for the fonts before it measures.
- **Symbols are drawn, not typed.** Arrows and shapes the fonts lack (→ ↔ ▾ ◆ ○ ■) become small
  SVG marks in phase 8, so they look the same on every system.
- **Missing letters fall back.** Poppins lacks a few letters of transliterations: the pinyin
  tone marks (ǎ ǐ ǒ ǔ), the letters with a dot below (ḍ ḥ ṣ ṭ) and the marks ʻ ʾ ʿ. About 30
  strings of the data use them. In interface text, those letters come from the system font;
  Literata has them all. The arrow of the methodology's tables of relations (*We* → *Nineteen
  Eighty-Four*), set in Poppins with the methodology's text, falls back the same way.

### Embedding

- **The fonts are cut to the characters the page shows.**
  - Poppins and Literata keep 251 characters: the letters of English, Portuguese and the
    transliterations, punctuation and signs.
  - Barlow Semi Condensed keeps ASCII and a few signs.
- **Size:** 170 KB as WOFF, the format of the page:
  - Poppins 28 KB;
  - Barlow Semi Condensed 54 KB;
  - Literata 88 KB.

  As base64 inside the file, 0.22 MB. WOFF2 would save about 30 KB, but its compression needs a
  tool the build does not have.
- **The subsets are part of the code,** in `web/src/fonts`, with their sources and license. The
  build checks that they hold every Latin character of the data and of the interface
  (`web/scripts/check-fonts.ts`). A new character stops the build until the subsets are cut again,
  as `web/src/fonts/README.md` explains.

### Titles and names in other scripts

The page shows titles and author names in ten other scripts: 139 titles of 135 works, and the
original names of 112 authors.

| Script | Distinct characters | Languages |
|---|---|---|
| Han, with kana | 272, and 62 kana | Chinese, Japanese |
| Hangul | 66 | Korean |
| Cyrillic | 58 | Russian, Serbian, Ukrainian, Bulgarian |
| Bengali | 36 | Bengali |
| Arabic | 32 | Arabic, Persian, Ottoman Turkish |
| Devanagari | 24 | Hindi |
| Greek | 24, four of them polytonic | Ancient Greek |
| Hebrew | 22 | Hebrew |

**They use the reader's system fonts, and the page embeds none of them.** Every system the page
targets ships a font for each of these scripts: Windows 10 and 11, macOS, iOS, Android and
ChromeOS. Embedding them would add a few hundred kilobytes. Measured on all the data, the Han and
kana come to 270 KB for one set of shapes. The Bengali and Devanagari fonts come to 60 to 75 KB
each, for 12 works. Embedding would also need two Han fonts, because Chinese and Japanese draw
the same characters differently, and the Japanese font lacks the simplified characters. With
system fonts, the browser picks the right shapes from the title's language.

Tested in Chromium on Windows 11: these strings, and the names of authors left out of the corpus,
339 in all, are drawn by base-install fonts with no missing glyphs:
- Segoe UI: Greek, polytonic included, Cyrillic, Arabic, Persian and Hebrew;
- Nirmala UI: Bengali and Devanagari;
- Microsoft YaHei and Microsoft JhengHei: Chinese;
- Yu Gothic: Japanese;
- Malgun Gothic: Korean.

What a title in another script needs:

- **`lang` from the work's language,** never guessed from the script. A title written only in Han
  characters could be Chinese or Japanese.
  - Chinese takes `zh-Hant` for works from Taiwan, Hong Kong and Macao, and `zh-Hans` otherwise.
  - An author's original name takes the language of their works. Seven authors need their own
    value:
    - Kazuo Ishiguro's 石黒一雄 is Japanese, and Ken Liu's 刘宇昆 Chinese.
    - Lavie Tidhar's name is Hebrew.
    - Halide Edib's is Ottoman Turkish (`ota`), in Arabic script.
    - Amitav Ghosh's, Kylas Chunder Dutt's and Rokeya Sakhawat Hossain's are Bengali.
- **One stack per language,** with `:lang()`. Each lists the Apple font, then the Windows font,
  then the Noto font used on Android and ChromeOS, and always ends with `sans-serif`. WebKit's
  default for these scripts is a serif face, so the sans fonts are named:

  | Language | Stack |
  |---|---|
  | `zh-Hans` | PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif |
  | `zh-Hant` | PingFang TC, Microsoft JhengHei, Noto Sans CJK TC, sans-serif |
  | `ja` | Hiragino Sans, Hiragino Kaku Gothic ProN, Yu Gothic, Noto Sans CJK JP, sans-serif |
  | `ko` | Apple SD Gothic Neo, Malgun Gothic, Noto Sans CJK KR, sans-serif |
  | `ar`, `fa`, `ota` | Geeza Pro, Segoe UI, Noto Naskh Arabic, sans-serif |
  | `he` | Arial Hebrew, Segoe UI, Noto Sans Hebrew, sans-serif |
  | `hi` | Kohinoor Devanagari, Nirmala UI, Noto Sans Devanagari, sans-serif |
  | `bn` | Kohinoor Bangla, Nirmala UI, Noto Sans Bengali, sans-serif |
  | Cyrillic, Greek | the system sans: -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif; the embedded fonts hold only Latin |

  Fonts that Windows installs only with a language pack (Meiryo, Mangal, Vrinda, Gulim, David)
  are left out.
- **Titles and names in Arabic script or Hebrew are isolated:** `dir="rtl"` on the element that holds
  the title. Punctuation and the year beside it then stay in place. The transliteration goes in
  its own element.
- **No letter spacing and no text transform** on titles in other scripts. Spacing breaks the
  joins of Arabic letters.
- **No cut by code unit.** Bengali and Devanagari letters combine, so a title shortens only at a
  space, with an ellipsis.

**One device test before release.** On iOS 18 and later, the Chinese font may not be downloaded
on a phone that does not use Chinese. Apps have reported missing characters there; Safari has
not been confirmed. Before release, the Chinese titles are opened on an iPhone in English. If
boxes appear, the page embeds the Han characters of the Chinese titles only: about 190 KB at
most. Polytonic Greek on Android has had the same kind of report, for one title. It is checked
on the same round, and if needed the page embeds its 24 Greek characters: under 8 KB.

## Layout

- **Phone and desktop.** Below 760 px the page is a phone layout: one column, the timeline runs
  down the page with the eras as chapters, the work panel is a full-screen sheet with collapsible
  sections.
- **Bars.** Header 48 px, footer legend 36 px, both `bar`.
- **The work panel** is 1,140 px wide while the window leaves 400 px for the timeline beside it.
  On a narrower window it gives way and compacts (cover column 150 px, relevance column 290 px,
  left column 300 px), never below 760 px.
- **Minimum heights.** The timeline keeps 880 px and the theme river 966 px; on a shorter window
  the page scrolls rather than squeeze the charts.
- **Label columns.** Charts keep their labels in narrow columns at the sides: the timeline's group
  names (214 px, 150 beside the panel), the river's left labels (170 px) and right labels
  (250 px). Nothing else sits beside a chart; explanations go above or below.
- **Texts at the page's width.** A screen's heading, its sentences, the sentences of its sections
  and its keys (the tropes' modes, the gaps' cells) take the width of the page, so that no empty
  band is left on the right; on the stance they take the width of the map's block. The narratives
  (a lineage's steps, an event's detail) keep their own, narrower column.
- **Spacing** steps of 4, 8, 12, 16, 24, 32 and 40 px.

## Components

- **Logo** (`web/src/logo.ts`): a galaxy of two arms, each a turn and a half, tapering out of a
  bright core in a halo, in paper. At 32 px and less a cut of its own winds the arms less (a turn
  and about a sixth) and draws them thicker, without the halo, so that they stay a pixel and a half
  wide. It stands before the name in the header (20 px, 26 on the phone), above the name on the
  home page (52 to 112 px with the window's height), and as the favicon: the small cut on a `ground`
  tile with 3.5-unit corners, which holds on a light tab and on a dark one, drawn into the page as
  an SVG at start, with no file and no request.
- **Header:** the logo and the title mark, the screen menu (screens that do not fit move into
  "More"), the search and the language switch.
- **Controls:** a segmented control for exclusive choices, pill buttons for actions, chips for a
  group chooser; the count of works ("935 of 935 works"). On a narrow window the count drops its
  second part, then the controls fold into the "Filters" panel, which then holds all that the row
  no longer shows. "Clear filters" is the one red button (`#b5372b`, white text, faded while no
  filter is on), so it does not read as one more filter.
- **Footer legend:** the level sizes, the provisional mark, the arc key and the uncertainty marks
  the screen uses; the phone's timeline draws no arcs and has no arc key. On the desktop it stays
  at the bottom of the window while the page scrolls.
- **Tooltip:** one box for the page, at most 520 px wide (and never wider than the window), a
  bold title and short lines. A chart
  registers the zone it covers and names what lies under the pointer; small HTML marks carry
  their text in `data-tip`. It works with a mouse or a touch, and nothing is only in a tooltip.
- **Work mark:** a dot sized by level (radius 5.2, 3.5 and 2.3 px on the desktop timeline), the
  core works outlined in ink, provisional works hollow and dashed. The selected work has a paper
  ring of 2.2 px; related works a ring of 1.3 px; arcs are paper, 0.7 + 0.55 × strength px wide,
  dashed when contested and dotted when inferred.
- **Section:** a bold uppercase title (12 px, tracked 0.16 em) under a thin rule.
- **Folded text:** three lines and "Read more" where the text runs longer, or where it hides its
  sources.
- **Spoiler:** the hidden value or text is hatched, with a "Show" button and a line saying what it
  hides.
- **Untranslated mark:** "EN" in a thin box after a text still in English on the Portuguese page,
  with its note as the tooltip. On the timeline each lane name carries it, and the events carry
  it once, beside their heading; the eras say it in their tooltips.
- **Stance scale:** five cells, the value in its full ink with its number, the ends named below.
- **Weight squares:** three small squares, filled in the accent.
- **Relation row:** a cover thumbnail, the title and year, the author and level, type · evidence ·
  strength bars, and the description folded.
- **Lineage list:** a line of dots with the year, a cover thumbnail and the title; the current
  step in paper; each step's text as its tooltip.
- **Facts:** small uppercase labels and their values: year (with the other years under it), era,
  tradition, language, country, format, venue, boundary case, and the optional fields when the
  work has them.
- **Relevance block:** the level, the seven scores in weight squares, the justification folded,
  the sources behind "Read more" with each source's note as its tooltip.
- **Lineage narrative:** a step is its number in a circle (paper for the step in view), the cover
  at 96 × 144, the year in large numbers, the title in italics, then the text; beside the work
  panel the cover shrinks to 64 × 96 and the text goes under it. The rail above is the lineage
  list laid on the years. On a lineage's card the years stand above the line and a thin curve in
  `ink3` runs from each step's dot down to its cover, the covers in the order of the years.
- **Event row:** the year in bold, the name and the category; on the years, the works as dots of
  2.6 px, ink before the event and `ink3` from it, provisional works hollow and dashed; the event
  a line in ink 2 px wide, the earliest work ringed in `ink2` with a dashed `ink3` line to the
  event, a diamond in ink on the works the event names, the selected work in paper. A share of
  fewer than 3 works is hatched, one cut at the present dotted below, as the windows are.
- **World map:** the countries in `ground3` with `ground` borders; a country's works a circle at
  its capital, its area the count, ink at 55%; the tradition picked out in paper, the rest as
  outlines, its countries lit in `#3d5570`. A credit to Natural Earth under it.
- **Stance comparison:** per group and axis, the mean as a dot in the stance palette over its
  95% interval in `ink3`, the whole corpus as a thin line in `ink2`.
- **Life cycle of a novum:** the modes stacked in bars at each window's middle year, the windows
  cut at the present narrower and faded after the dotted line; the first work a thin `ink2` line
  with its label in the gap above the shares.
- **Events on the timeline:** a tick on the axis for every event; the named ones (the turning
  points, or within a chosen range every event that fits) have a dot, and their labels sit in a
  staircase under the axis, year in bold, a dotted leader to the tick.
- **Women over time:** the share in each window as an ink line 2.4 px wide over its interval (ink
  at 16%), dashed and faded past the last full window, the windows of fewer than 3 works hatched,
  and all the years as a dashed paper line named on the right.
- **Home:** a grid of five columns by three rows, centred in the window's height. The map's name
  takes the first two columns of the first two rows, centred: drawn as the header's mark, in
  Poppins capitals tracked 0.2 em, its bold word on a line of its own, with the sentence of purpose
  in Literata under it and the second line in `ink3`. The eleven blocks fill the other places, all
  of one size. Below 1,100 px the name goes on top at full width and the blocks go three, then
  two, to a row; in one column each block takes its own height. A block is `ground2` with a `rule`
  border and 6 px corners, `ground3` under the pointer: its icon beside its name in bold and its
  sentence in `ink2`, centred in the block's height, each block's content as tall as the fullest
  in its row, so that the names of a row stay in line. Sizes and spaces follow the window's height (the name from 26 to 60 px, the
  sentence from 14 to 16 px), so that the whole fits without scrolling down to some 600 px.
- **Screen icons:** 34 to 48 px with the window's height, drawn on a 48-unit grid in 1.6-unit lines of the block's ink, each the
  form of its screen's chart (the dots and an arc of the timeline, the stacked bands of the river,
  the bars to either side of zero of the stance, the triangle of pairs of the gaps), with one mark
  in paper. No other screen uses them.

## Motion

Only a change of state moves (a selection, a filter, a step in a lineage), with short opacity
transitions (120 ms), and nothing moves when the reader asks for reduced motion.

## Languages

English is the source; the Portuguese interface strings, measured in the mockup, are 8% longer
(9% for labels of up to 20 characters), and the featured work's texts 4% longer. Single words grow
most: "Hope" → "Esperança" (×2.25), "Editors" → "Organizadores" (×1.86), "Novum mix" →
"Mistura de novum" (×1.78).

The layouts are tested in the three languages, with the embedded fonts. A check measures the ink of
every visible text, and the box of every image, in the three mockup views at 1920×1080, 1536×760 and 1536×864 (a 1920 screen at 125%
scaling), 1440×900, 1366×768, 1280×720 and on a 390×844 phone, and on the theme river after
choosing each group, and finds nothing overlapping. To keep it so, no label has a fixed width,
and what does not fit gives way in a set order: screens move into "More", the count shortens,
controls fold, year labels give way to their neighbours, group buttons wrap and the chart below
them moves down.

## Budget

The page is one HTML file that holds everything, so its size is the sum of its parts. Measured
on today's data, minified, with images as base64 inside the file:

| Part | Size |
|---|---|
| Works, texts and relations, without covers | 2.69 MB |
| Metrics | 0.59 MB |
| What phase 8.0 adds: relevance scores with their justification and sources (1.10), lineages, eras, events, series, traditions and authors | 1.34 MB |
| The Portuguese texts phase 9 writes, estimated at 1.04 × the English | 1.94 MB |
| Code and styles (estimate) | ~0.3 MB |
| The world map of the traditions screen (Natural Earth, 1:110m, projected) | 0.05 MB |
| Fonts, subset ([Typography](#embedding)) | ~0.2 MB |
| **Without covers** | **~7.1 MB** |

The covers are the largest part: 853 of the 935 works have one. They are stored as WebP,
160×240 px, and the panel draws them 170 px wide:

| Covers | Covers alone | The whole file |
|---|---|---|
| WebP 160×240, as stored | 7.64 MB | ~14.7 MB |
| **AVIF 160×240** | **5.22 MB** | **~12.3 MB** |
| WebP 120×180 | 4.23 MB | ~11.3 MB |
| AVIF 120×180 | 2.96 MB | ~10.0 MB |

Side by side at the panel's size, AVIF at 160×240 cannot be told from today's WebP. At
120×180 the covers blur, and the small type on them is lost. The comparison is in
`review/interface/system/cover-compare.html`.

**The covers stay 160×240, re-encoded as AVIF** (quality 50). AVIF opens in every current
browser; Safari has opened it since version 16 (iOS 16, 2022). A browser that cannot open it
shows the typographic placeholder, the same as a work without a cover.

**The data go in compressed.** With the Portuguese in, the data as JSON came to 7.8 MB beside
the covers' 5.2 MB, and the page to 13.6 MB, with no room for the Spanish. The build now embeds
each part of the data as gzip in base64, about 40% of its size as JSON, and the page inflates it
with the browser's own `DecompressionStream` as it opens (`web/vite.config.ts`). The covers, AVIF
images already compressed, stay apart as they are: compressed with the rest they would take more
room and more time. Measured in Chromium from `file://`, the page went from 13.6 to 9.4 MB and
opened as fast or faster, in three paired runs (675 against 781 ms to its first drawing, the
script's time halved), at 2 MB more memory.

| Part, with the Portuguese | As JSON | As embedded |
|---|---|---|
| Covers | 5.24 MB | 5.24 MB |
| Works, texts and context | 7.02 MB | 3.08 MB |
| Metrics | 0.60 MB | 0.15 MB |
| Methodology | 0.21 MB | 0.08 MB |
| **The whole page** | **13.64 MB** | **9.35 MB** |

**The ceiling is 14 MB.** The build fails above it and reports the size of each part, as
embedded. The Spanish should add about 1 MB compressed, which leaves room for the corpus and its
texts to grow.
