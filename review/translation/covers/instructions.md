# Instructions for the covers' captions (Portuguese and Spanish)

The panel of a map of literary science fiction shows each work's cover with a caption: the edition
it comes from (publisher, place, year) and the image's credit. Some of these fields were written in
English prose ("publisher and year not stated", "dust jacket", "Jacket design by …", "… for
Wikimedia Commons"). You translate them into Brazilian Portuguese and into a neutral Spanish. The
project is at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC`
(below, FC).

**Read first:** the glossary, `FC\review\translation\glossary.md` ("cover", "title page",
"frontispiece", "magazine cover" and the formats), and the brief's "Portuguese" and "Spanish"
sections, `FC\review\translation\brief.md`.

**Your task:** `FC\review\translation\covers\task.json`. Each item has a `key` (`<work>::<field>`),
the English (`en`) and the work's title (`work`), for context.

**For each item, one of two answers:**

- `null`, when the field is only names, places, dates and numbers, with nothing to translate
  ("Chapman and Hall", "Doubleday and Company", "Butler/Trubner and Co", a person's name): it stays
  as it is;
- otherwise `{ "pt": "...", "es": "..." }`: the whole field translated, the names, the titles of
  books and magazines, the places and the numbers kept as they are. A book's or magazine's title
  stays in its original language here, since it names the physical edition shown.

**Deliver** one JSON object of key and answer, with a `_notes` key for your doubts (in English;
empty if none), to `FC\review\translation\covers\covers.json`, written once, complete. Every key
of the task appears once, and no other.

**Rules:** short, plain captions; Portuguese quotation marks and Spanish quotation marks “ ”;
decimal comma; no markup.

**Tools:** Read, Grep, Glob and Write only. Write only your file.

When done, reply with one line: the file written, and how many answers are `null`.
