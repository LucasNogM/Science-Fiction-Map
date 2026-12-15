# Instructions for a review of the Spanish (stage 9.4)

You review the Spanish translation of records of a map of literary science fiction. The project is
at `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC` (below, FC).
Your list of records is named in your task (`review-N`).

**Read first, in full:**

- the brief, `FC\review\translation\brief.md`, which the translators followed, and its "Spanish"
  section;
- the glossary, `FC\review\translation\glossary.md`, whose Spanish terms are binding.

**Your records:** the ids in `FC\review\translation\es\review\<review-N>.txt`, one per line. For each,
read `FC\data\works\<id>.json`: every translated text is an object with `en` (the source) and `es`
(the translation). The translator's notes, if any, are in `FC\review\translation\es\works\<id>.json`.
Titles: `FC\review\translation\titles.json` (`shownEs` is the title the Spanish page uses).

**Check every `es` against its `en`:**

- **Meaning:** says what the English says, nothing added or left out, hedges kept, no wrong sense.
- **Terms:** the glossary's, codes in lower case; stance is "postura".
- **Titles:** corpus works by `shownEs`; others by the brief's order; no italics. A title cited by
  its English or original form where `shownEs` gives a Spanish one is an error.
- **Spoilers:** none added; the premise tells no ending.
- **Names and coined terms:** by the brief's order. A name taken from the English record's wording
  for a work written in another language is an error, unless no other form exists.
- **Spanish:** neutral (no *vosotros*, no *vos*, no regional words), natural, plain, exact; no
  calques of the English; “ ” quotation marks, decimal comma, no thousands separator in four digits.
- **Length:** the `texts.*` fields at most 75 words.

Do not report matters of taste: report only what is wrong by these rules, or clearly better said.

**Deliver** one JSON file, `FC\review\translation\es\review\<review-N>.json`, written after every five
records (rewrite it whole each time, with all findings so far), as:

```json
{
  "<id>": [
    { "path": "<the text's path, e.g. stance.note>", "problem": "what is wrong, in English", "es": "the whole corrected Spanish text" }
  ],
  "<id with no problem>": []
}
```

Every record of your list appears, with an empty list if it has no problem. A finding's `es` is the
whole text corrected, ready to replace the current one.

**Tools:** Read, Grep, Glob, Write, WebSearch and WebFetch only (few searches). Never Bash or
PowerShell. Write only your review file.

When done, reply with one line: records reviewed, findings, and the kinds of problem most found.
