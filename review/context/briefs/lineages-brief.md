# Context brief: lineages

The project maps science fiction through a corpus of 935 works, each with a record in
`data/works/`. A **lineage** is a curated chain of works that tells how one idea travelled through
the genre: "the creature and its creator", "the total state" (protocol, section 9). There are
twelve. Your job is to build the one your instructions name: choose its steps among the
candidates, and write its summary and a short text for each step. You write one file.

## Rules for tools

Use only Read, Glob, Grep and Write. Do not search the web: a lineage is built from the records,
which were researched and checked already. Never use Bash, PowerShell or any terminal command: they
trigger permission prompts that nobody can answer, and your work will stall. Write the file whole,
with Write.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   sections 8 ("Relations between works") and 9 ("Lineages and context"): find their lines with
   Grep (`^## 8`) and read to the start of section 10.
2. Your candidate list, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\lineage-candidates\<id>.md`:
   the works that carry the lineage's codes, in chronological order, with their level, tradition
   and series, and the relations recorded between them.
3. The record of every work you consider for a step, at
   `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\data\works\<id>.json`:
   its `novum`, `extrapolation`, `tension`, `questions`, `texts` (premise, discussion,
   significance) and `relevance.justification`. Light records (context works) have only the
   novum, the stance and the relevance.

## The twelve lineages

So that the lineages do not repeat each other, here are all twelve:

1. `creature-and-creator`: the creature and its creator;
2. `total-state`: the total state;
3. `utopia-and-shadow`: utopias and their shadows;
4. `first-contact`: first contact;
5. `thinking-machines`: machines that think;
6. `end-of-the-world`: the end of the world and after;
7. `voyages-out`: journeys into space;
8. `altered-body`: the altered body;
9. `gender-and-society`: gender and society;
10. `empire-and-colony`: empire and colonization;
11. `networks-and-simulations`: networks and simulations;
12. `deep-time`: deep time.

## Choosing the steps

- **How many:** 8 to 12 steps; never fewer than 6 or more than 15.
- **Order:** chronological, by the year in the record. Run from the earliest work that carries the
  idea to the present, as far as the candidates allow.
- **Each step moves the idea:** a new form of it, an answer, a reversal, a new setting or
  tradition. Leave out a work that only repeats an earlier step.
- **Levels:** prefer core and relevant works. A context work may enter when it marks a turn that
  no core or relevant work marks.
- **Traditions:** include works from outside the anglophone tradition where they carry the idea,
  at least two when the candidates have them.
- **Relations:** where the candidate list records a relation between two works, placing them as
  consecutive steps lets the interface show it. A step may also join on thematic grounds alone.
- **Series:** at most one volume of a series, the one that carries the idea.
- **Neighbours:** a work may also belong to another of the twelve lineages, but choose it for
  yours only if it is central to your idea, not merely present. Say in `notes` which of your steps
  you expect to be central to another lineage too.

## Writing

- **Summary:** 80 to 120 words: what the idea is, how it travelled, where it stands now.
- **Step text:** 40 to 70 words: what this work does with the idea, read against the steps before
  it. Start from the work itself (its premise or its novum), not from its author's life.
- **Facts:** only what the record supports. Do not add plot details the record does not give, and
  do not give away endings beyond what the record's premise says.
- **Influence:** say that a work drew on, answered or rewrote another only when a relation between
  the two is recorded in the candidate list. Otherwise describe the link by theme ("takes up",
  "returns to", "turns around").
- **Style:** plain English, present tense for what a work does, short sentences. No evaluative
  words ("masterpiece", "brilliant", "seminal", "iconic"); say what the work did. Titles in italics
  with asterisks, in the form the candidate list gives first.

## Output

One file, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\lineages\<id>.json`:

```json
{
  "id": "creature-and-creator",
  "title": "The creature and its creator",
  "summary": "80 to 120 words.",
  "steps": [
    { "work": "corpus-id", "text": "40 to 70 words." }
  ],
  "notes": "Candidates left out and why, in a sentence each for the strongest ones; steps likely central to another lineage; doubts."
}
```

The values above are illustrations; the title is the one in the list above. When you finish,
reply with one line per step (year, id, why it is there) and one line on what you left out.
