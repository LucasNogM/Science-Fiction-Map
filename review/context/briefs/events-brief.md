# Context brief: historical events and what science fiction imagined before them

The project maps science fiction through a corpus of 935 works. To measure anticipation and
reaction, it needs the historical events that realized or provoked a speculative idea: the atomic
bomb, the first artificial satellite, the cloning of a mammal, the Chernobyl disaster. For each
event, the metrics compare how often the related idea appears in the works before and after it.
Where a source says a work imagined the event beforehand, the event records that work too. Your job
is to compile the events of your categories. You write one file for your group.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write the file whole with Write,
rewriting it after each event.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`:
   section 9 (the paragraph on historical events) and, in section 13, the line on "Anticipation
   and reaction".
2. The codebook, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\codebook.md`:
   the section "Novum codes" only. An event's novum codes come from there.
3. The corpus index, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\work-index.txt`:
   one line per work, with its novum codes. Only works of this index can be recorded as
   anticipations.

## Which events

Your group's categories are in your instructions; the categories are `science`, `technology`,
`politics`, `war`, `society`, `environment` and `culture`. Choose 15 to 25 events:

- each tied to one to three novum codes that the event realized (the first satellite:
  `space-travel`) or provoked (Hiroshima: `nuclear-catastrophe`);
- spread over time, from the nineteenth century to the present, and beyond the anglophone world
  where the event is global;
- events the literature of science fiction discusses, rather than every milestone.

## For each event

Work **one event at a time**. At most three page fetches and two searches per event.

- **Year:** of the event itself; for a long process, the defining year (the Trinity test and
  Hiroshima are 1945).
- **Label:** in English, at most eight words. **Description:** in English, at most 40 words.
- **Sources:** at least one for the event (an encyclopedia or a historical study).
- **Anticipated by:** corpus works published before the event that a source says imagined or
  predicted it, each with that source (the SFE, a study, a reliable article). A work that merely
  shares the theme does not count. Leave the list empty when you find none; do not stretch.

## Output

One file, at the path in your instructions:

```json
{
  "group": "events-a",
  "events": [
    {
      "id": "first-artificial-satellite",
      "year": 1957,
      "category": "technology",
      "label": "Sputnik 1, the first artificial satellite",
      "description": "At most 40 words.",
      "novum": ["space-travel"],
      "anticipatedBy": [{ "work": "corpus-id", "source": { "label": "...", "url": "https://...", "note": "What it says." } }],
      "sources": [{ "label": "...", "url": "https://..." }]
    }
  ],
  "notes": null
}
```

Ids are short, in English and kebab-case, unique within your file. The values above are
illustrations. When you finish, reply with one line per event: year, label, novum codes, the works
that anticipated it.
