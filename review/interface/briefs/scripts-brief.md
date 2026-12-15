# Brief: non-Latin titles on the Science Fiction Map (phase 7.3)

## The task

Decide how the page should show the original titles and author names written in non-Latin
scripts: with system fonts, or with embedded font subsets. Gather the facts for that decision.
Report as text in your final answer; do not write files.

## The context

The page is one self-contained HTML file that runs offline, on desktops and phones. Its Latin
text uses embedded fonts. Original titles in other scripts appear in the work panel (the title
in its own script, with a transliteration) and in lists. Works with titles in each script:
Chinese and Japanese Han characters 53, Cyrillic 37, Hiragana 13, Katakana 11, Arabic 11,
Bengali 10, Hangul 10, Hebrew 4, Devanagari 2, Greek 1.

The distinct characters per script are in files named `chars-<Script>.txt` in
`C:\Users\LUCASN~1.MOR\AppData\Local\Temp\claude\c--Users-lucas-n-morais-OneDrive---Accenture-Documents-Lucas-Pessoal-Projetos-FC\97c330b2-2967-4ea6-a84b-5b8146075007\scratchpad\phase7\`
(Han, Hiragana, Katakana, Hangul, Cyrillic, Greek, Arabic, Hebrew, Devanagari, Bengali). They
count every name in the data, so they are an upper bound. Read them.

## What to do

1. **System fonts.** For each script, which fonts ship by default on Windows 10 and 11, macOS,
   iOS, Android and ChromeOS, and whether a CSS `font-family` fallback list can reach them
   reliably. Name the fonts and give a recommended fallback stack per script. Note any platform
   where a script may fall back to boxes (tofu), with sources.
2. **Embedded subsets.** For each script, a Noto font (Noto Sans SC, JP, KR, Arabic, Hebrew,
   Devanagari, Bengali; Cyrillic and Greek come with most Latin fonts) cut to the characters in
   the files. The Google Fonts CSS API does the cut:
   `https://fonts.googleapis.com/css2?family=<Family>&text=<url-encoded characters>` returns CSS
   whose `src: url(...)` points to a woff2 with only those characters. Fetch it for each script
   (regular weight only) and report the woff2 size in bytes. For Han, try both Noto Sans SC and
   Noto Sans JP with the Han + kana characters. If a fetch does not tell you the size, say so.
3. **Rendering issues** worth knowing: Arabic and Hebrew are right-to-left inside a
   left-to-right page (the `dir` and `unicode-bidi` handling a title needs); Bengali and
   Devanagari need shaping; Han characters differ in shape between Chinese and Japanese, so the
   `lang` attribute matters.
4. **Recommendation:** system fonts, embedded subsets, or a mix by script, with the total
   embedded size of the option you recommend.

## Rules

- Tools: WebSearch, WebFetch and Read only. No other tools.
- Real data only: every size from a fetch, every claim about a platform with a source; mark
  anything you could not confirm.
- Answer in English, as a compact report with a table per question.
