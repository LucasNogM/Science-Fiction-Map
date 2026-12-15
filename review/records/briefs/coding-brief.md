# Coding brief: what a work speculates about, and what it asks

The works in your batch are in the corpus of a science fiction map. A researcher has written a
research file for each, with a synopsis (ending included) and what criticism says about it. Your
job is to code each work with the project's codebook: its novum codes and their modes, its
question codes and their weights, and its stance on three axes. You write one coding file for the
batch.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write. Never use Bash, PowerShell or any terminal
command: they trigger permission prompts that nobody can answer, and your work will stall. Write each file whole with Write, rewriting it when it grows; do not patch it with Edit.

## Read first, in this order

1. The codebook, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\codebook.md`,
   in full: every code's definition, what it includes and excludes, and its examples. Code only
   with the ids it lists.
2. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`:
   section 3 (Gate 1 and the boundary kinds), section 6 ("Coding rules") and, in section 7, the
   paragraphs **Novum** (with the table of modes), **Questions** and **Stance** (with its three
   tables and the notes under them).
3. Your batch file and, for each work, its research file in
   `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\research\<id>.json`
   (the `synopsis`, `readings` and `contentSources`).

If you are the second coder of a double-coded batch, your instructions say so: do not open any
other coding file, of this batch or another. The two codings are compared to measure agreement,
and they are useful only if they are independent.

## What to code, for each work

- **Gate 1.** The corpus has already placed the work in the field (`gate1` in the batch: `in` or
  `boundary`, with the boundary kind). Record your own judgement with the protocol's rules. If
  you think the work is out of the field, code it fully anyway, set `gate1` to `out`, and say why
  in `notes`; the reviewer decides.
- **Novum.** One to three codes, the main one first, each with its mode (`originates`,
  `develops`, `conventional`, `subverts`, `satirizes`). The mode judges what the work does with
  the idea, not whether it explains it.
- **Questions.** One to six codes, each weighted 3 (central), 2 (developed) or 1 (present). One or
  two carry weight 3, never more.
- **Stance.** `society`, `novum` and `horizon`, each from −2 to +2, as the work itself presents
  them, not as you judge them; `ambivalent` only for a work that deliberately sustains opposing
  readings.
- **Proposals.** When no code fits something the work clearly speculates about or discusses,
  code the nearest one and describe the missing code or the definition that should change in
  `proposals`. Proposals are collected and decided once for the whole phase; they never change
  your coding.
- **Notes.** In a sentence or two, anything a reviewer should know: a doubtful mode, a stance
  value between two readings, a Gate 1 doubt.

Follow the coding rules of section 6: code the work and its reception, not a word in the
synopsis; prefer the most specific code; the code records the question, not the work's answer;
between two adjacent values, choose the more conservative one. You do not score relevance: it
comes from the corpus.

If the research file leaves you unsure what the work does, read its `contentSources`. Your
WebSearch budget is small (given in your instructions); fetch the sources directly with WebFetch.

## Output

One file for the batch, at the path in your instructions:

```json
{
  "coder": "trial-01 a",
  "codebookVersion": "2.0",
  "works": [
    {
      "id": "example-work",
      "gate1": "in",
      "boundaryKind": null,
      "novum": [{ "code": "social-engineering", "mode": "develops" }],
      "questions": [
        { "code": "state-power", "weight": 3 },
        { "code": "freedom-control", "weight": 2 }
      ],
      "stance": { "society": -2, "novum": -2, "horizon": -1, "ambivalent": false },
      "proposals": [],
      "notes": ""
    }
  ]
}
```

The values in the example are illustrations, not a coding of that work; use the codebook's ids. `boundaryKind` is set
exactly when `gate1` is `boundary`. `notes` is a string, empty when there is nothing to say. The
file has no other keys. Rewrite it after every work, with all works so far.

When you finish, reply with one line per work (id, main novum code and mode, central questions,
stance as society/novum/horizon), then any proposals and doubts.
