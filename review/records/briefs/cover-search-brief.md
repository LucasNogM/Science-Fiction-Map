# Cover search brief: first-edition images for works without a cover

The project maps science fiction through a corpus of works, each with a record. A record shows a
small image of the work's first edition. The research for these works found none on Wikimedia
Commons or in the Wikipedia article it read. Your job is to find one in other sources and record
where it is. A script downloads the images later and makes the thumbnails: you never download
anything.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write one file per work, whole, with
Write, as soon as you finish that work.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   section 7, the paragraph **Cover** only (search for "**Cover.**").
2. Your batch file. Each work has its titles, authors, year, format, language, country and venue,
   the research's `firstPublication` and `firstEdition` (null when the work never had a book of its
   own), and `researchCoverNotes`, which say what the research already tried. Do not repeat what
   it tried.

## Which image

- **Books**, including works first serialized: the cover of the first book edition, in the
  original language.
- **Books from before illustrated covers** (roughly before 1900): the title page or the
  frontispiece of the first edition.
- **Short stories, novelettes and novellas** that first appeared in a magazine or an anthology:
  the cover of that issue or book (`magazine-cover` for a magazine).
- **When the first edition cannot be found:** the earliest edition you can find, in the original
  language if possible, with `isFirstEdition` false and a note saying why. A translation's cover
  only when nothing in the original language exists.
- Never a film poster, a later reprint when the first edition's image exists, or an image whose
  edition the page does not name.

## Where to look

Work **one work at a time**, in this order, and stop at the first good image. At most four page
fetches and two searches per work (six fetches for a `full` record).

1. **Wikipedia in the work's original language**, and the English one if the research did not
   read it: the infobox image. Open its file page (the link on the image, for example
   `https://ja.wikipedia.org/wiki/ファイル:X.jpg`) and check that the description names the
   edition. A wiki file, on Commons or on a local Wikipedia, is the best result: its license comes
   with it.
2. **Wikimedia Commons:** search for the title and the author
   (`https://commons.wikimedia.org/w/index.php?search=<title>+<author>&title=Special:MediaSearch&type=image`).
   For an old book, a scan of the first edition in PDF or DjVu will do: give the file page with
   the page number of the title page,
   `https://commons.wikimedia.org/w/index.php?title=File:<name>.djvu&page=<n>`.
3. **Open Library:** find the work
   (`https://openlibrary.org/search.json?q=<title>+<author>&fields=key,title,author_name,first_publish_year&limit=5`),
   then its editions (`https://openlibrary.org/works/<OLID>/editions.json?limit=100`). Pick the
   edition whose publisher and year match the first edition and that has `covers`. The image is
   `https://covers.openlibrary.org/b/id/<cover id>-L.jpg`, the source page
   `https://openlibrary.org/books/<edition OLID>`. If no edition matches, the earliest edition
   with a cover will do, marked as not the first.
4. **Magazine issues:** Galactic Central (philsp.com) and Wikipedia or Commons pages on the
   magazine often show issue covers.
5. **Others:** national digital libraries (Gallica, the Biblioteca Nacional Digital, Polona,
   HathiTrust, the Internet Archive), the publisher's catalogue, or a bookseller's listing of the
   first edition (AbeBooks and the like) that shows the copy.

The ISFDB refuses automated access (HTTP 403): do not try it. Amazon and Goodreads images are
usually of later editions: use one only when its page names the edition.

WebFetch returns text, not images: ask it for "the URL of the cover image file and the edition
details shown with it".

## What to record

- **A wiki file:** `filePage` is the file page; `imageUrl`, `sourcePage`, `sourceLabel` and
  `license` are null, because the license comes from the wiki.
- **Any other image:** `filePage` is null. `imageUrl` is the image file itself (a `.jpg`, `.png`,
  `.gif` or `.webp` address, or a `covers.openlibrary.org` address), never a page. `sourcePage`
  is the page that shows the image and names its edition. `sourceLabel` names that page, for
  example `Open Library, edition OL1234M (Ace Books, 1966)`. `license` is `public-domain` only for
  an image printed before 1900, or one whose page states it is in the public domain; otherwise
  `citation`.
- `edition`: "Publisher, Place, Year" of the edition shown.
- `isFirstEdition`: true only when the publisher and year match the batch's `firstEdition`, or
  when the source says it is the first edition.
- `credit`: the cover artist or designer, when the source names one.
- `notes`: a sentence at most, when something is uncertain.

## Output

One file per work, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\cover-search\<id>.json`:

```json
{
  "id": "example-id",
  "coverCandidate": {
    "kind": "cover",
    "filePage": null,
    "imageUrl": "https://covers.openlibrary.org/b/id/1234567-L.jpg",
    "sourcePage": "https://openlibrary.org/books/OL1234M",
    "sourceLabel": "Open Library, edition OL1234M (Ace Books, 1966)",
    "edition": "Ace Books, New York, 1966",
    "isFirstEdition": true,
    "credit": null,
    "license": "citation",
    "notes": null
  },
  "searched": [{ "label": "Wikipedia (ja), \"...\"", "url": "https://..." }],
  "notes": null
}
```

When nothing good is found, `coverCandidate` is null, `searched` lists what you tried and
`notes` says so in a sentence. The values in the example are illustrations. When you finish,
reply with one line per work: id, found or not, source, first edition or not.
