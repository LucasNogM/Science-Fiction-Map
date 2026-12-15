# Texts brief: the words of a work record

The works in your batch are in the corpus of a science fiction map, researched and coded. Your
job is to write the texts of each record against its final coding: the sentences that explain the
codes and, for full records, the three short texts a reader sees first. You write one texts file
per work.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write. Never use Bash, PowerShell or any terminal
command: they trigger permission prompts that nobody can answer, and your work will stall. Write each file whole with Write, rewriting it when it grows; do not patch it with Edit.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   section 7 (the analytical record), in full.
2. The codebook, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\codebook.md`,
   for the definitions of the codes you write about.
3. Two finished records, for the tone and length: `data\works\dune.json` and `data\works\kindred.json`
   in `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\`.
4. Your batch file, and for each work its research file
   (`review\records\research\<id>.json`) and its entry in the final coding file named in your
   instructions.

## What to write

The batch says whether each work gets a **full** or a **light** record.

Both kinds:

- **`novum`:** one sentence for each coded novum code, saying what that idea is in this work.
- **`stanceNote`:** one or two sentences that justify the three stance values together.
- **`boundaryNote`:** for a boundary work, one sentence saying which frame the science fiction
  shares the work with; `null` otherwise.
- **`objections`:** if you think a code, mode, weight or stance value is wrong, say which and why;
  `null` otherwise. You never change the coding yourself.

Full records only:

- **`extrapolation`:** in one or two sentences, what the novum changes in the world of the work:
  the novum and what follows from it.
- **`tension`:** the two poles the work sets against each other, a word or two each, and a
  sentence on how they clash.
- **`questions`:** one sentence for each coded question code, saying where in the work the
  question shows.
- **`texts`:** three texts of at most 60 words each, in plain English, written from the finished
  record:
  - `premise`: the starting situation, without spoilers;
  - `discussion`: what the work explores;
  - `significance`: why it matters to the genre, saying what the work did. Set
    `significanceSpoiler` to true if it gives away the ending.

Light records have no `extrapolation`, `tension`, `questions` or `texts`: leave those keys out.

Write about this work, never about the genre in general. No evaluative words ("masterpiece",
"brilliant", "seminal"); say what the work did. Facts come from the research file and its sources;
do not add facts it does not support. The novum descriptions and question notes must cover
exactly the codes of the final coding, no more and no fewer.

## Output

One file per work: `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\texts\<id>.json`.
Write each file as soon as you finish the work.

```json
{
  "id": "example-work",
  "boundaryNote": null,
  "novum": { "social-engineering": "One sentence on what the idea is in this work." },
  "stanceNote": "One or two sentences justifying the three stance values.",
  "extrapolation": "One or two sentences.",
  "tension": { "poles": ["State", "Self"], "description": "One sentence." },
  "questions": { "state-power": "One sentence.", "freedom-control": "One sentence." },
  "texts": {
    "premise": "At most 60 words, no spoilers.",
    "discussion": "At most 60 words.",
    "significance": "At most 60 words.",
    "significanceSpoiler": false
  },
  "objections": null
}
```

When you finish, reply with one line per work (id, full or light, the word counts of the three
texts if full), then any objections.
