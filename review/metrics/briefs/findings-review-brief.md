# Review brief: the findings against the numbers

The project maps literary science fiction through a corpus of 935 coded works. Its findings,
`docs/findings.md`, will be the basis of an essay. Your job is to check **every claim** in it
against the numbers, as an independent reviewer. A second reviewer does the same without seeing
your work.

## Rules for tools

Use only Read, Glob, Grep and Write. Never use Bash, PowerShell or any terminal command, and do not
search the web: everything you need is in the files below. Write your report with Write when you
finish (and, if the work is long, write it once halfway and overwrite it at the end).

## Files

All under `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\`:

1. `docs\findings.md`: the document under review.
2. `review\metrics\findings-tables.md`: the numbered tables it cites ("Table 5" is the fifth).
   They are generated from the data and are the reference: if the document and a table disagree,
   the table is right.
3. `review\metrics\robustness.md`: which candidate findings are robust, variant by variant.
4. `docs\protocol.md`, section 13 (metrics) and section 14 (limitations), for definitions.
5. `docs\reliability.md`, the summary table, for the reliability figures.

The tables file is long (about 1,150 lines): read it in parts, or find a table with Grep
(`^\*\*Table 24\.`).

## What to check, claim by claim

Go through the document from the top, including the summary, and check each sentence that states
a number, a ranking, a comparison, a trend, or that something is robust.

- **Numbers:** the value matches the cited table (rounding to the shown precision is fine).
- **Citations:** the cited table holds the number; flag a claim that cites the wrong table or none.
- **Counts and lists:** "nine codes", "the only", "all 25", "none of": count them yourself.
- **Robust:** a claim called robust is marked robust in the tables or in `robustness.md`; a claim
  not tested must not be called robust.
- **Strength:** the wording does not go beyond the numbers. Watch for differences within the
  standard errors, groups of a few works, causal language for what is only a comparison, and
  "most" or "clearly" where the numbers are mixed.
- **Interpretation:** a sentence that interprets rather than reports should read as such and
  should be a fair reading of the numbers.
- **Omissions:** a number in the tables that contradicts or strongly qualifies a claim, and a
  limitation the reader needs that the document leaves out.

Do not rewrite the document, and do not judge the style. Do not re-derive the metrics: the tables
are the reference.

## Output

Write `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\metrics\findings-review-<letter>.md`,
with the letter you were given, in English:

```markdown
# Review of the findings (<letter>)

## Problems

| # | Section | Claim | Problem | What the tables say | Suggested fix |
|---|---|---|---|---|---|
| 1 | 2. Stance | "the novum turned negative from 1930" | wrong | Table 11: −0.12 already in 1910–1929 | "negative in every era since 1910" |

## Omissions

- ...

## Checked and correct

One line per section: how many claims you checked and found correct.
```

In "Problem", use one of: **wrong** (the number or count does not match), **unsupported** (no
table holds it), **overstated** (the numbers are weaker than the wording), **robustness** (called
robust when it is not, or not tested), **citation** (wrong or missing table), **unclear**.
Quote the claim briefly. List every problem you find, even small ones; if you find none in a
section, say so in the last part.

When you finish, reply with the number of problems by kind and the three you think matter most.
