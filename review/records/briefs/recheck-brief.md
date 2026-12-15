# Recheck brief: existing records against codebook 2.0

The project's codebook has moved from version 1.0 to 2.0: seven codes were added, and others
were widened or clarified. Every record already made was coded with 1.0. Your job is a targeted
recheck: for each record in your list, decide whether the **changes** apply to the work, and
revise its codes only where they do. You do not recode the work from scratch, and most records
will not change at all. That is the expected outcome.

## Rules for tools

Use only Read, Glob and Write, plus WebFetch in the rare case described below. Never use Bash,
PowerShell, Edit or any terminal command: they trigger permission prompts that nobody can answer,
and your work will stall. Write your output file whole with Write.

## Read first

All paths are under `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\`.

- `docs\protocol.md`, section 6, the paragraph **Coding rules** (five rules), and section 7, the
  paragraphs **Novum** (with the modes) and **Questions** (with the weights).
- `data\codebook.json`, version 2.0: read the entries of every code listed below in full
  (definition, includes, excludes, examples).

## What changed

**New codes.**

- Novum: `collective-minds`, `terrestrial-intelligence`, `organized-science`.
- Questions: `human-nature`, `heroism-leadership`, `nation-nationalism`, `childhood-youth`.

**Widened codes** (their definition or includes now cover more):
`evolution-transcendence` (the evolutionary past too: origins, surviving prehistoric species,
degeneration), `biological-alteration` (transplants; mass sterility), `technology-progress`
(progress in general, moral or social too), `scientific-responsibility` (rules built into created
beings, machine ethics), `reality-illusion` (lies, hoaxes, unreliable accounts), `embodiment`
(cognitive disability), `alien-worlds` (invented secondary worlds), `art-culture` (myth and
legend), `state-power` (bureaucracy), `freedom-control` (totalizing ideologies),
`media-consumerism` (philistinism), `good-society` (the city as the form of a social order),
`collective-response` (public trust in science and expertise).

**Clarified codes:** `time-travel` (the long sleep into the future counts), `alternate-history`
(an alternate version of a period without a point of divergence belongs here),
`social-engineering` (devices that shape emotion or mood belong here, not in
`biological-alteration`).

**Codes whose excludes now point to a new code:** `identity` and `personhood` (to
`human-nature`), `extraordinary-invention` (to `organized-science`), `psi-powers` (to
`collective-minds`), `alien-contact` and `alien-invasion` (to `terrestrial-intelligence`),
`family-reproduction` (to `childhood-youth`), `cyborgs-body-modification` (transplants, to
`biological-alteration`).

## What to do, for each record

1. Read the record, `data\works\<id>.json`: its novum, questions, notes, extrapolation and texts.
   If `review\records\research\<id>.json` exists, read its synopsis and readings too. That is
   usually enough. Only if you cannot tell whether a new code applies, you may fetch the work's
   SFE or Wikipedia page with WebFetch (at most two fetches for your whole list).
2. For each **new** code, ask whether the work engages with it as defined: never because a word
   appears (rule 2). A question code needs at least weight 1 to be listed; give the weight by
   section 7, and choose the lower of two adjacent weights when both seem right (rule 5).
3. For each **widened or clarified** code, ask whether the change makes it apply to this work
   when it did not before, or apply at a different weight.
4. **Stand-ins.** Where a 1.0 code was used as the nearest stand-in for what a new code now covers
   (for instance `personhood` for human nature, `extraordinary-invention` for a whole programme of
   science, `alien-contact` for an intelligent species of Earth, `psi-powers` for a group mind),
   replace it with the new code if the old code no longer applies as defined on its own; keep it
   if it still does.
5. **Limits:** one to three novum codes, the main one first; one to six question codes; at least
   one and at most two questions at weight 3. If an addition would break a limit, lower or drop
   the weakest entry and say so in `reason`.
6. **Anthologies and collections** with no common speculative element: code the elements that
   recur across most of the stories, or those of the stories criticism singles out, and say which
   in `reason`.
7. Do not touch anything outside the codes: not the stance, the extrapolation, the tension or the
   texts. Entries you keep are copied exactly as they are in the record: same code, mode or
   weight, description or note.

**Full or light.** A record with `texts` is full: each new novum entry needs a one-sentence
`description`, and each new question entry a one-sentence `note` saying where in the work the
question shows. A record without `texts` is light: novum entries still need a one-sentence
`description`, but question entries have no `note` (leave the key out).

## Output

One file for your list:
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\recheck\<list-name>.json`.
Write it once at the end, or rewrite it whole as you go.

```json
{
  "list": "recheck-01",
  "codebookVersion": "2.0",
  "works": [
    {
      "id": "example-unchanged",
      "changed": false,
      "reason": "One sentence: why none of the changes applies."
    },
    {
      "id": "example-changed",
      "changed": true,
      "novum": [
        { "code": "existing-code", "mode": "develops", "description": { "en": "Copied exactly from the record." } },
        { "code": "new-code", "mode": "originates", "description": { "en": "One sentence on the new element." } }
      ],
      "questions": [
        { "code": "existing-question", "weight": 3, "note": { "en": "Copied exactly from the record." } },
        { "code": "new-question", "weight": 2, "note": { "en": "One sentence on where the question shows." } }
      ],
      "reason": "What changed and why, naming each added, replaced, reweighted or dropped code."
    }
  ]
}
```

For a changed record, `novum` and `questions` are the **complete** revised lists, in order, kept
entries and new ones together. The example's values are placeholders.

When you finish, reply with one line per changed work (id and what changed) and the number of
unchanged works.
