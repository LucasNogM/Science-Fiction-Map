# Brief: open fonts for the Science Fiction Map (phase 7.3)

## The task

Find embeddable open-licensed fonts for the approved interface, and measure what each costs when
cut down to the characters the page uses. Report as text in your final answer; do not write
files.

## The context

The page is one self-contained HTML file that runs offline; every font is embedded in it as
base64, subset to the characters used. The approved mockup uses three Windows fonts that cannot
be redistributed, and each needs an open equivalent with the same character:

| Role | Mockup font | Character to keep |
|---|---|---|
| Interface and labels | Century Gothic | geometric sans, round "o", single-storey "a" welcome, wide and calm; letterspaced uppercase section labels |
| Numbers, axes, small data | Bahnschrift | DIN-like, tabular figures, slightly condensed |
| Reading texts and titles | Sitka Text / Sitka Banner | warm text serif with optical sizes or a display cut, italic needed; long paragraphs at 15–16 px on a dark ground, titles at 36–44 px |

Weights in use: interface 400 and 700; numbers 300, 400 and 700; serif 400, 400 italic, 600.

The characters the page shows are listed in
`C:\Users\LUCASN~1.MOR\AppData\Local\Temp\claude\c--Users-lucas-n-morais-OneDrive---Accenture-Documents-Lucas-Pessoal-Projetos-FC\97c330b2-2967-4ea6-a84b-5b8146075007\scratchpad\phase7\chars-latin-set.txt`
(251 characters: Latin with all Portuguese and other European accents, digits, punctuation and a
few symbols such as – — … · × → ↔ ≈ ◆ ○ ▾ › ‹ −). Read it.

## What to do

1. For each role, propose two or three candidates under the SIL Open Font License (Google Fonts
   is the easiest source). Confirm the license on the font's own page. Check that each covers
   the character set (Latin Extended, the arrows and symbols; say which symbols are missing, if
   any), has tabular figures where the role needs them, and has the weights and italic listed.
2. Measure the real subset size. The Google Fonts CSS API cuts a font to given characters:
   `https://fonts.googleapis.com/css2?family=<Family>:ital,wght@<axes>&text=<url-encoded characters>`
   returns CSS whose `src: url(...)` points to a woff2 holding only those characters. Fetch the
   CSS for each candidate and weight with the full character set, then fetch each woff2 and
   report its size in bytes. If a fetch of the woff2 does not tell you its size, say so and
   report what you could measure.
3. Recommend one font per role, with a sentence on why it fits the mockup's look, and the total
   embedded size (sum of the woff2 files, then ×4/3 for base64).

## Rules

- Tools: WebSearch, WebFetch and Read only. No other tools.
- Real data only: every size you report must come from a fetch; mark anything estimated.
- Answer in English, as a compact report with a table per role.
