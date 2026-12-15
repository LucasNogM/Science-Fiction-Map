# Design spec: three visual directions (phase 7.2)

The shared input of the three directions. Each direction is designed independently from this
spec; none sees the others.

## The project

**Science Fiction Map** (Portuguese: *Mapa da Ficção Científica*), an interactive map of the
thematic and evolutionary relationships between the most relevant works of literary science
fiction, from Lucian's *A True Story* (160) to 2025. The corpus holds **935 works** from **20
literary traditions** (two-thirds anglophone; also francophone, Russian and Soviet, Japanese,
Chinese, Latin American, Brazilian, Arabic and others). Each work is coded with:

- **novum codes**, the speculative element (artificial intelligence, time travel, alien
  contact...), in 7 groups: minds and machines; life and the body; space and contact; time,
  reality and physics; social orders and conflict; catastrophe and collapse; other speculative
  elements;
- **question codes**, what the work asks about (identity, state power, memory...), in 6 groups;
- a **stance** on three axes from −2 to +2: dystopia–utopia (society), alarm–enthusiasm (novum),
  fatalism–hope (horizon, where the ending points);
- a **level**: core (72 landmarks), relevant (285), context (578).

There are also **280 documented relations** between works (influence, response, homage,
continuation, subversion, rewriting), **12 lineages** (narrated threads of 11 to 13 works), **7
eras**, **20 movements** and **92 historical events**. The findings behind it are in
`docs/findings.md`; the screens and their behaviour are fixed in `docs/interface.md`. Read both.

## Audience and setting

Curious general readers and readers of science fiction, in English and Brazilian Portuguese, and
researchers who want to check the numbers. They arrive from an essay or a link, on a laptop or a
phone, and browse: a work they know, then what came before and after it, then the big picture.
The page is a **single HTML file that runs offline** (no server, no network).

## Tone

An atlas of a literature: scholarly and exact, but inviting and alive; the pleasure of a great
library or a great map, not a corporate dashboard. Honest about uncertainty: thin data, the
present cut short, unknown endings and findings that are not robust are marked, not hidden.

## What to make

One HTML file per direction, `review/interface/directions/direction-<n>-<slug>.html`, that loads
the real data with `<script src="mockup-data.js"></script>` (it defines `window.FC_MOCK`; read
the top of that file and its keys before designing) and draws, with vanilla JavaScript and
inline SVG, **three views** chosen by query parameters:

- `?view=timeline` (the home screen): all 935 works as marks on a year axis, the years before
  1800 compressed; marks sized by level, placed in bands by the novum group of their main novum
  (`FC_MOCK.works`, columns in `FC_MOCK.workColumns`); the 7 eras in the background
  (`FC_MOCK.eras`); a few events as ticks on the axis (`FC_MOCK.events`, label only those with a
  Portuguese label); *Nineteen Eighty-Four* selected, with arcs to its 11 related works
  (`FC_MOCK.featured.relations`). The global header: title, the screen menu (the 11 screens of
  `docs/interface.md`), search, a filter bar with the count of works, the language switch.
- `?view=work`: the work panel of *Nineteen Eighty-Four* opened over the timeline (side panel on
  desktop, full-screen sheet on the phone), with everything in `FC_MOCK.featured`: the cover
  (`featured.cover.src` is a data URL; caption with edition and credit), titles, author, year,
  format, tradition, level; premise, what it discusses, why it matters; the novum codes with mode
  and description; the questions with weight (1–3) and note; the stance on three axes, **with the
  horizon and the stance note hidden as a spoiler** behind a "show" control; the relations,
  earlier and later, with type, evidence and description (covers in `FC_MOCK.covers` by work id);
  the lineage "The total state" with its steps and the current one marked; an "Explore" section
  with the resonance rank (241 of 894, not robust).
- `?view=river`: the theme river: the share of works carrying each novum group over the 20-year
  windows advancing by 5 (`FC_MOCK.river.windows` as [start, end, works, partial, thin];
  `FC_MOCK.river.groups[group]` as [share, ci low, ci high] per window), with the 95% interval
  shown, windows with fewer than 10 works hatched or otherwise marked, the windows cut at the
  present marked, and the group "Minds and machines" opened into its codes
  (`FC_MOCK.river.codes`).

And by `?lang=en` or `?lang=pt`: every interface string in both languages, written by you. Use
the data's `pt` labels where present (`label.pt`), and these fixed terms: Core/Núcleo,
Relevant/Relevante, Context/Contexto; originates/origina, develops/desenvolve,
conventional/convencional, subverts/subverte, satirizes/satiriza; influence/influência,
response/resposta, homage/homenagem, continuation/continuação, subversion/subversão,
rewriting/reescrita; documented/documentada, contested/contestada, inferred/inferida;
Dystopia–utopia/Distopia–utopia, Alarm–enthusiasm/Alarme–entusiasmo, Fatalism–hope/Fatalismo–esperança;
Premise/Premissa, What it discusses/O que discute, Why it matters/Por que importa; the title is
"Science Fiction Map" / "Mapa da Ficção Científica". Titles in Portuguese use `titlePt` when
present. Numbers in Portuguese take a decimal comma.

## Sizes

Two viewports, the same file, responsive: **desktop 1920×1080** (the timeline and the river fit
the screen without page scroll; the work panel may scroll inside itself) and **phone 390×844**
(vertical scroll allowed, never horizontal overflow). That makes 12 renders per direction (3
views × 2 languages × 2 viewports). When everything is drawn, set
`document.body.dataset.ready = "1"`; the renders wait for it. Nothing may depend on hover to be
seen in a static render.

## Constraints

- **Offline:** no web fonts from the network, no CDN, no external images. For the mockup use
  fonts installed on Windows with Office (for example Segoe UI, Segoe UI Variable, Georgia,
  Cambria, Constantia, Corbel, Candara, Calibri, Consolas, Bahnschrift, Sitka, Palatino
  Linotype, Book Antiqua, Garamond, Franklin Gothic, Gill Sans MT, Century Gothic, Rockwell),
  with generic fallbacks; the final typography is embedded later (phase 7.3).
- **Real data only.** No lorem ipsum, no invented numbers or works; every number from
  `FC_MOCK`. Covers only from the data; a work without one gets a typographic placeholder.
- **Readability floor:** body text ≥ 15 px on desktop and ≥ 14 px on the phone, labels ≥ 12 px,
  text contrast ≥ 4.5:1. Every colour encoding has a second channel (position, label, pattern).
- **Uncertainty marks** visible: too few works, cut at the present, provisional relevance
  (works since 2022, `provisional` = 1), not robust.
- **No AI slop:** no purple-blue gradients by default, no emoji, no rounded cards with a coloured
  left border, no drawn imagery, no decorative icons or invented stats.
- Plain HTML, CSS and JavaScript in one file under about 1,000 lines (the data stays in
  `mockup-data.js`). No frameworks.

## What the directions must differ in

Each direction is a different answer, not a reskin: the layout skeleton (how the header, the
screen menu, the chart and the panel are arranged), the composition of the timeline and the
river, the type and the colour must differ structurally. Each also needs a **visual motif that
grows from this content** (the stacked strata of time, the book and its spine, the catalog card,
the star chart, the pulp magazine, the map and its legend... or one of your own) and a sentence
saying where its form comes from.

## Already decided

From the findings (phase 6): resonance appears only in exploration views, with its robust mark;
turning points are told through relations and lineages. Spoilers hidden by default.
