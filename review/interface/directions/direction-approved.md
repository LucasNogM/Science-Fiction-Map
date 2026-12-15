# Visual direction: the reader's choice (phase 7 gate)

## Directions shown

On 2026-10-31, three directions, each with the timeline, the work panel and the theme river, in
English and Portuguese, at 1920×1080 and on a 390×844 phone:

| Direction | File | Contact sheet |
|---|---|---|
| 1 · Bias cut | `direction-1-bias-cut.html` | `png/direction-1-bias-cut--sheet.png` |
| 2 · Codex | `direction-2-codex.html` | `png/direction-2-codex--sheet.png` |
| 3 · Atlas plate | `direction-3-atlas-plate.html` | `png/direction-3-atlas-plate--sheet.png` |

## The choice

A merge of the three. The reader's own words, in Portuguese, with the parts of the screens they
point to, are in `review-of-directions-1-3.png`. In English:

1. **Overall look: the Codex.** It is simpler, and dark. The centre of its work panel must be dark
   too.
2. **Timeline: the Bias cut's.** But the event labels under the axis are more elegant in the
   Codex, and its "works per year" chart above is interesting.
3. **Work panel:**
   - As wide as in the Codex; the other two were squeezed.
   - Two columns, as in the Atlas plate; three were too tight. The complementary sections on the
     left (narrower), the texts on the right (wider).
   - Every section under a bold title, separated by a thin grey rule.
   - Top: the cover; the title (no "Brazilian title"; in Portuguese the original title appears
     under it); author and year; the facts (year, format, tradition, level, awards) to the right
     of the cover, under the title.
   - Left column: stance, with the value's cell in the same colour as its background, only more
     vivid (red in the screenshot); explore; lineage, with a cover thumbnail between the year and
     the title, even if the row grows taller; related works, without the "strength x/3" text,
     since the small bars already say it.
   - Right column: premise, what it discusses, why it matters (text only); tension; novum;
     questions, without the "weight x" label, since the filled squares already say it.
   - Anything left out goes where it fits.
4. **Theme river:** the two views the reader liked, the Bias cut's mix and the Codex's bars of
   works per window. The other views were squeezed vertically and unclear. Content at the sides,
   in the Bias cut and the Atlas plate, took space from the main chart; it belongs above or below.

## The merged template

`direction-4-merged.html`, rendered in `png/direction-4-merged--*.png` (12 screens, all with no
console errors and no overflow):

- **Look:** the Codex's slate ground, black bars, flat inks and letterspaced labels, dark in every
  view.
- **Timeline:** a lane per novum group with its label, works as dots, the novum mix as the floor
  (from the Bias cut); the works-per-year strip above and the event labels below (from the Codex).
- **Work panel:** 1,140 px wide beside the narrowed timeline, in the order the reader gave.
  Placed where they fit, the items the review did not list:
  - the cover's edition and credit, under the cover;
  - relevance (provisional) and precursor, in the facts, when they apply;
  - the stance note, hidden as a spoiler, under the stance;
  - the extrapolation, under the novum;
  - the group of each novum code, under its name;
  - a "this work" marker between the earlier and the later related works.
- **Theme river:** the works-per-window bars over the mix, with nothing at the sides but narrow
  label columns. Below them, one group at a time, chosen with chips: its share with the 95%
  interval and its codes.

## Choices made in the merge

These choices are open to the reader:

- **Era borders:** straight, as in the Codex, not leaning as in the Bias cut.
- **The river's detail:** the per-group shares, intervals and codes the spec requires now sit in
  one chart below the mix, one group at a time.

## Later changes asked by the reader

All on 2026-10-31, after the first render of the merged template:

- **Folded texts:** the description of each related work shows three lines, with "read more"
  where the text runs longer.
- **Relevance:** the seven relevance scores (0 to 3) were missing from the panel. They now sit at
  the top right, beside the facts, under the work's level ("Core"), with the justification
  folded and the sources behind "read more". The facts no longer repeat the level.
- **Author line:** the author's name only; the year stays in the facts below it.
- **Related works** moved to the end of the right column; the left column keeps stance, explore
  and lineage.
- **Selection:** with a work selected, the works unrelated to it recede on the timeline, so the
  selection, its relations and their labels read clearly.
- **Short windows:** the charts keep a minimum height (the timeline 880 px, the river 966 px);
  on a shorter window the page scrolls instead of squeezing them. The novum mix under the
  timeline is 36 px tall.
- **River detail:** every group opens into its codes, not only Minds and machines. The codes keep
  their dashes; a tooltip names the line nearest the pointer, with its value, interval and number
  of works, and pointing at a label picks out its line.
- **Tooltips on every chart,** with a mouse or a touch:
  - on the timeline, the work under the pointer (title, author, year, level, group, and its
    relation to the selection), with a ring around it;
  - the works per year, each band of the novum mix (its share of the mix, the share of works that
    carry it with its interval, the works in the window), the events on the axis, the eras;
  - on the river, the bars of works per window, the bands of the mix and the eras;
  - in the work panel, the meaning of each stance value (a hidden horizon shows the meanings, not
    its value), what each relevance dimension measures, the question weights and the relation
    strengths.
- **Work information that was missing:** each lineage step's text and each relevance source's
  note as tooltips; a section with the later events the work anticipated, and one on its author
  (dates, country, other works on the map), in the left column. The facts read: year (with the
  year written, of the book edition or of the first part as lines under it, and "circa"), era,
  tradition, language, country, format, venue, then the optional fields (movements, series,
  editors, collected works, first title, original script) when the work has them, and awards.
  A boundary case (a work on the map though at the border of science fiction: science fantasy,
  weird fiction, horror, satire, magic realism and others; 179 of the 935) shows its kind of
  border after the venue, with the note on why it is on the map as a tooltip. Two qualifiers sit with the stance instead, where they mean something: an
  ambivalent work, and an unknown ending. `?examples=1` fills the optional fields the featured
  work lacks with real works that have them, marked as examples. Left out at the reader's
  choice: the cover's license and source, the record's confidence and alternative covers.
- **Question weights and relevance scores** in a teal of their own, outside the novum groups'
  palette.
- **No novum mix beside the work panel.** The panel keeps its 1,140 px while the timeline beside
  it has 400; only on a narrower window does it give way and compact, with the relevance still at
  the top right and the cover following its column.
- **Narrow windows:** screens that do not fit the header move into "More"; the count and then the
  controls of the timeline fold before they would touch; year labels give way to their neighbours.
- **Overlapping text:** a check measures the box of every visible text and image in every view,
  in both languages, at 1920×1080, 1536×760 and 1536×864 (a 1920 screen at 125% scaling, the
  reader's), 1440×900, 1366×768, 1280×720 and on a 390×844 phone, and on the river after
  choosing each group; it finds nothing overlapping. The cover follows its column when the panel
  compacts. On narrow windows the
  group buttons of the river wrap and the chart moves down; numbers on the bars give way where
  they would touch.

## Status

**Approved on 2026-10-31.** In the reader's words: "ok, temos um bom template. prossiga para o
próximo bloco" ("ok, we have a good template; go on to the next block"). Block 15 (visual
system, languages and budget) starts from this version of `direction-4-merged.html`.
