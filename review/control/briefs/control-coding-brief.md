# Control coding brief: Hugo and Nebula finalists outside the corpus

The project maps science fiction with a corpus of works chosen for their weight today. To compare
that canon with what was acclaimed at the time, it keeps a control sample: every best-novel
finalist of the Hugo Awards (from 1953) and the Nebula Awards (from 1966). Finalists already in
the corpus use their records; the rest get a light coding, which is your job. There is no
research file: you find out what each work is and does from one or two reference pages, then
judge Gate 1 and code it. You write one coding file for your batch.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write the file whole with Write,
rewriting it when it grows; do not patch it with Edit.

## Read first, in this order

1. The codebook, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\codebook.md`,
   in full. Code only with the ids it lists.
2. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`:
   section 3 (Gate 1 and the boundary kinds), section 6 ("Coding rules"), section 10 (the control
   sample) and, in section 7, the paragraphs **Novum** (with the table of modes), **Questions** and
   **Stance** (with its three tables and the notes under them).
3. Your batch file: each work has a `key`, the `title` and `author` as the award records give
   them, and its award `appearances`. A work the corpus screened and left out as not relevant
   enough also has `corpus`, with what the screening found: it is science fiction; code it.

## For each work

Work **one work at a time**: look it up, code it, and rewrite the file before moving on.

- **Sources.** Read at most two pages: the work's entry, or its author's entry, in The
  Encyclopedia of Science Fiction (sf-encyclopedia.com), and the work's English Wikipedia article.
  Fetch them directly with WebFetch; use WebSearch only to find a page. If a site keeps refusing
  connections, use the other. List what you read in `sources`.
- **Gate 1.** Is the work science fiction under the protocol's rules? `in`, `boundary` (with the
  boundary kind) or `out`. Many finalists are fantasy: a work whose marvels are magic, myth or the
  supernatural with no speculative frame is `out`. For `out`, give the reason in a short phrase in
  `exclusion` (for example "fantasy: secondary world with magic") and code nothing else.
- **Novum.** For `in` and `boundary`: one to three codes, the main one first, each with its mode
  (`originates`, `develops`, `conventional`, `subverts`, `satirizes`).
- **Questions.** One to six codes, each weighted 3 (central), 2 (developed) or 1 (present). One or
  two carry weight 3, never more.
- **Stance.** `society`, `novum` and `horizon`, each from −2 to +2, as the work presents them.
  The horizon depends on the ending: if the two pages do not give it, read one more page that
  does (a plot summary or a review that tells the ending; one search to find it is fine). Only
  if that fails too, keep the horizon at 0 and say so in `notes`.
- **Proposals.** When no code fits, code the nearest and describe the missing code in
  `proposals`; it never changes your coding.
- **Notes.** A sentence at most: a Gate 1 doubt, a value between two readings, a missing ending.

Follow the coding rules of section 6: code the work and its reception, prefer the most specific
code, and between two adjacent values choose the more conservative one. Keep each work short:
this is a light coding, used only for aggregate comparisons.

## Output

One file for the batch, at the path in your instructions:

```json
{
  "coder": "ctl-01",
  "codebookVersion": "2.0",
  "works": [
    {
      "key": "example-title|example",
      "title": "Example Title",
      "gate1": "in",
      "boundaryKind": null,
      "exclusion": null,
      "novum": [{ "code": "space-colonization", "mode": "develops" }],
      "questions": [{ "code": "state-power", "weight": 3 }],
      "stance": { "society": -1, "novum": 0, "horizon": 0 },
      "proposals": [],
      "sources": [{ "label": "SFE, entry \"...\"", "url": "https://..." }],
      "notes": ""
    }
  ]
}
```

For an `out` work, `exclusion` is the reason and `novum`, `questions` and `stance` are null.
`boundaryKind` is set exactly when `gate1` is `boundary`. The values in the example are
illustrations. When you finish, reply with one line per work (key, Gate 1, main novum code,
central questions, stance), then any doubts.
