# Metrics brief: works of the corpus that a book reprints

The project maps science fiction through a corpus of 935 works. Some works are books that gather
other texts: collections (one author's stories), anthologies (several authors, an editor) and
fix-ups (novels assembled from earlier stories). When such a book reprints a story that is also a
work of the corpus, the metrics would count that story twice. Your job is to find, for each book
in your batch, how many pieces it holds and which of them are works of the corpus. You write one
file per book.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob, Grep and Write (load WebSearch and WebFetch with
ToolSearch if they are not loaded). Never use Bash, PowerShell or any terminal command: they
trigger permission prompts that nobody can answer, and your work will stall. Write each file whole,
with Write, as soon as you finish that book.

## Read first

1. Your batch file: each book has its id, title, original title, year, format, authors and
   editors.
2. The corpus index, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\work-index.txt`:
   one line per work (id | title | original title | year | authors | tradition | level | novum
   codes). Do not read it whole: search it with Grep.

## For each book

Work **one book at a time**. At most two page fetches and one search per book.

- **Contents:** the table of contents of the first edition, from the English Wikipedia article on
  the book (or the one in its original language), or another catalogue that lists the contents.
  ISFDB refuses automated access; do not try it. Count the pieces: stories, novellas, poems,
  essays, each once. For a fix-up, the pieces are the stories it was assembled from.
- **Which pieces are in the corpus:** search the index with Grep for the author's surname (for a
  collection or fix-up) and compare their works in the index with the contents; for an anthology,
  search the index for each piece's title, a distinctive word at a time. A piece counts only when
  it is the same text as the corpus work (a story later expanded into a novel is not the same text;
  say so in `notes`).
- **When the contents cannot be found:** set `contents` to null and say why in `notes`; still list
  any corpus work a source says the book contains.

## Output

One file per book, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\metrics\reprints\<id>.json`:

```json
{
  "work": "book-id",
  "contents": 12,
  "reprints": [{ "work": "corpus-id", "title": "Title of the piece" }],
  "sources": [{ "label": "...", "url": "https://...", "note": "What it lists." }],
  "notes": null
}
```

`reprints` is an empty list when no piece of the book is in the corpus, which will be the usual
case. The values above are illustrations. When you finish, reply with one line per book: id,
number of pieces, and the corpus works it reprints, or "none".
