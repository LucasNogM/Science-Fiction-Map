# Instructions for a Spanish titles search

You find the Spanish titles of part of the corpus of a map of literary science fiction. The
project is at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC`
(below, FC). Your batch is named in your prompt (`tNN`).

**The task.** The Spanish page shows a work by the title of its Spanish-language edition, when it
has one. For each work of your batch, find whether an edition in Spanish exists, from Spain or from
Latin America, and under which title.

**Your batch:** `FC\review\translation\es\titles\batches\<tNN>.json`. Each work has its id,
authors, original title (`main`, with `mainLatin` or `en` when there are), year, format, language
and venue. A work of the approved sample carries `sample`, the title its translator found, with its
source: confirm it rather than search again. The record itself is `FC\data\works\<id>.json`; Grep
it for "Spanish" or "Spain" before searching, since some records name their Spanish edition.

**The rules:**

- **An edition in Spanish,** from any Spanish-speaking country, by a publisher (Minotauro, Nova,
  Martínez Roca, Acervo, Edhasa, Alianza, Gigamesh, Valdemar, Sudamericana, Fondo de Cultura
  Económica, and so on). A translation into Catalan, Galician or Basque does not count.
- **Several editions with different titles:** the title of the edition most in print, which is
  usually the most recent; give the others in the note.
- **A short story or a novella:** the title of its Spanish translation in a collection, an
  anthology or a magazine, when a catalogue or a table of contents shows it.
- **The title as the edition gives it,** without the subtitle unless the edition makes it part of
  the title, without italics. Spanish editions capitalize only the first word and proper names
  (Crónicas marcianas); where a source capitalizes every word, write it the Spanish way.
- **A source for every title:** the publisher's page, La Tercera Fundación
  (tercerafundacion.net, the bibliography of science fiction in Spanish), the ISFDB through its
  mirror at authorwars.com (the ISFDB itself refuses automated reading), the Spanish Wikipedia, the
  Biblioteca Nacional de España, Casa del Libro, Todos tus libros. A title from memory is a doubt,
  not a finding.
- **None:** a work with no trace after one or two searches, or with none on its author's ISFDB page
  and in La Tercera Fundación, has none.

**The search budget.** WebSearch is limited, and the limit is shared by all the agents working at
the same time: use **at most 40 searches** in all. Read direct pages instead wherever you can, one
page often settling all of an author's works:

- the author's page on authorwars.com (`https://authorwars.com/authors/<slug>.html`), which lists
  each work's translations with their publishers and languages;
- the Spanish Wikipedia's page of the author or of the work (`https://es.wikipedia.org/wiki/<Name>`);
- a publisher's or La Tercera Fundación's page that a search has given you.

Do not use a site's own search pages in place of WebSearch. A work you could not check is `doubt`,
with the note "not searched". Do not reread a page you have read.

**Deliver in two halves, written in turn:**

- the first half of your batch's works, in its order, to
  `FC\review\translation\es\titles\<tNN>-1.json`, as soon as it is done;
- then the rest to `FC\review\translation\es\titles\<tNN>-2.json`.

Each file is a JSON array with one object for every work of its half, and no other work:

```json
[
  {
    "id": "the-martian-chronicles",
    "status": "found",
    "es": "Crónicas marcianas",
    "edition": "Minotauro, 2019",
    "source": "https://...",
    "note": "Also Minotauro 1955 (Buenos Aires), same title."
  }
]
```

- `status`:
  - `found`, an edition in Spanish exists;
  - `none`, there is none to be found;
  - `doubt`, what you found does not settle it (the note says why).
- `es`: the Spanish title, or `null`.
- `edition`: "Publisher, year" of the edition whose title you give, or `null`.
- `source`: the page that shows it, or `null`.
- `note`: in English, short; empty when there is nothing to add.

**Tools:** Read, Grep, Glob, Write, WebSearch and WebFetch only. Never Bash or PowerShell. Write only
your two files.

When done, reply with one line: the files written, the count of each status and the searches used.
