# Instructions for the interface (Spanish)

You translate the interface of a map of literary science fiction, its own strings, from English
into a neutral Spanish. The project is at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC` (below, FC).

**Read first, in full:**

- the brief, `FC\review\translation\brief.md`, and its "Spanish" section;
- the glossary, `FC\review\translation\glossary.md`. Its Spanish terms are binding: the screens'
  names, the stance and its axes, the modes, the levels, the formats, the relations.

**Your task:** `FC\review\translation\es\batches\ui.json`. It holds:

- `strings`: the interface's dictionary, each with its `key`, its English (`en`) and the Portuguese
  the page already shows (`pt`), as a reference for the terms only;
- `texts`: the other short texts (labels, the meanings of the stance's values, the screens' names
  and questions, the timeline's bands), each with its `en`, its `pt` and the file it is in.

**Deliver in two files, written in turn:**

- the strings, as one JSON object of key and Spanish, with a `_notes` key for your doubts (in
  English; empty if none), to `FC\review\translation\es\content\ui-1.json`;
- then the texts, as one JSON object of English and Spanish (the English exactly as given, as the
  key), with `_notes` too, to `FC\review\translation\es\content\ui-2.json`.

Every key of the task appears once, and no other.

**Rules:**

- Neutral Spanish, the same in Spain and Latin America (the brief's "Spanish"): no *vosotros*, no
  *vos*. The interface speaks to the reader as the English does: where the English gives an order
  ("Drag to choose"), use the infinitive ("Arrastrar para elegir") or the imperative of *usted*
  ("Arrastre para elegir"), one of the two everywhere.
- Keep every placeholder (`{0}`, `{1}`) and every symbol (×, ≈, ·, →, the dashes) where the English
  has them.
- Keep the English's capitals: a label in lower case stays in lower case; a sentence starts with a
  capital. Spanish titles capitalize only their first word.
- About as long as the English: these strings sit on buttons, headers and tooltips. Where the
  Portuguese is much longer than the English, find a shorter Spanish.
- Quotation marks “ ” and ‘ ’; decimal comma; no thousands separator in four digits.
- No markup.

**Tools:** Read, Grep, Glob and Write only. Write only your two files.

When done, reply with one line: the files written and the count of keys in each.
