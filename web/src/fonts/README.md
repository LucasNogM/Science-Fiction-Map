# Embedded fonts

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Files](#files)
- [License](#license)
- [Cutting the subsets again](#cutting-the-subsets-again)
<!-- /toc -->

## Introduction

The page embeds three open font families, cut down to the characters it shows
([docs/visual-system.md](../../../docs/visual-system.md#typography)). The build inlines these
files into `index.html` and checks, with `scripts/check-fonts.ts`, that they cover every Latin
character of the data and of the interface. Titles and names in other scripts use the reader's
system fonts.

## Files

| File | Family | Weight and style | Characters |
|---|---|---|---|
| `poppins-400.woff` | Poppins | 400 | the Latin set |
| `poppins-400i.woff` | Poppins | 400 italic | the Latin set |
| `poppins-700.woff` | Poppins | 700 | the Latin set |
| `barlow-semi-condensed-300.woff` | Barlow Semi Condensed | 300 | ASCII, `−≈×±·–—…°` and the no-break spaces |
| `barlow-semi-condensed-400.woff` | Barlow Semi Condensed | 400 | the same |
| `barlow-semi-condensed-700.woff` | Barlow Semi Condensed | 700 | the same |
| `literata-400-600.woff` | Literata | 400 to 600, optical size 12 to 72 (variable) | the Latin set |
| `literata-400i.woff` | Literata | 400 italic, optical size 12 | the Latin set |

The Latin set is every Latin letter, digit, punctuation mark and sign in the data and the
interface, with all the letters of Portuguese and Spanish (ñ, Ñ, ¿, ¡) and the no-break spaces. The sources are the font files of the Google Fonts
repository (`github.com/google/fonts`, folders `ofl/poppins`, `ofl/barlowsemicondensed` and
`ofl/literata`).

## License

All three families are under the SIL Open Font License 1.1, which allows the fonts to be subset
and embedded. Each file keeps the copyright notice and the license in its name table (name ids 0,
13 and 14). The Methodology screen credits them.

## Cutting the subsets again

When `check-fonts.ts` reports a character the fonts lack, cut the subsets again from the full
font files with fontTools (`pip install fonttools`), into this folder. `chars.txt` is the Latin
set plus the new characters (the characters the current files map, read from them, and the new
ones); `num.txt` holds ASCII, `−≈×±·–—…°` and the no-break spaces.

```sh
# Literata: keep the roman variable between 400 and 600 and optical sizes 12 to 72;
# the italic is a static instance at 400, optical size 12.
fonttools varLib.instancer Literata[opsz,wght].ttf wght=400:600 opsz=12:72 -o literata-roman.ttf
fonttools varLib.instancer Literata-Italic[opsz,wght].ttf wght=400 opsz=12 -o literata-italic.ttf

# Every face: the same options for all.
pyftsubset <font>.ttf --text-file=chars.txt --flavor=woff \
  --layout-features+=tnum,lnum,pnum,case --name-IDs=0,1,2,3,4,5,6,13,14 --output-file=<name>.woff
```

Barlow Semi Condensed takes `--text-file=num.txt`. Then run `node scripts/check-fonts.ts` again.
