# Records brief: the endings no source told

The project maps science fiction through a corpus of 935 works, each coded with a stance on three
axes from −2 to +2. The third axis, the **horizon**, depends on how the work ends. For the works in
your batch, the first research found no source that told the ending, so the coders set the horizon
to 0 and the metrics now treat it as missing. Your job is a targeted search for each work's ending
and, where you find it, the horizon it calls for. You write one file per work.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob, Grep and Write (load WebSearch and WebFetch with
ToolSearch if they are not loaded). Never use Bash, PowerShell or any terminal command: they
trigger permission prompts that nobody can answer, and your work will stall. Write each file whole,
with Write, as soon as you finish that work.

If WebFetch is not available to you, work with WebSearch alone: up to four searches per work
("<title> <author> ending", "<title> plot summary", "<title> spoiler", the title in the original
language), and record as a source the result whose text describes the ending, with its page title
and address and the words it uses. A snippet that stops at the premise does not count.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`:
   the stance scales (find `*Horizon:*` with Grep and read the three tables before it and the
   notes after it).
2. Your batch file. Each work has its id (or key), titles, year, authors, the current stance
   values, and the coders' note or the research synopsis.

## For each work

Work **one work at a time**. At most four page fetches and two searches per work.

- **Where to look:** a plot summary that reaches the ending, in any language: the Wikipedia
  article on the work (the plot section, in English or the original language), The Encyclopedia of
  Science Fiction, reviews that discuss the ending (Locus, Strange Horizons, Tor.com, Kirkus, SF
  Site, national newspapers), scholarly articles, and, for works in the public domain, the text
  itself on Wikisource, Project Gutenberg or a national library: read its last chapter. The SFE
  often refuses connections (HTTP 429); do not retry it.
- **What counts:** a source that says what happens at the end, or the closing pages themselves. A
  blurb that stops at the premise does not count, nor a guess from the premise.
- **The horizon:** set it from the ending, on the protocol's scale (−2 fatalism, −1 bleak with a
  faint possibility, 0 open or undecided, +1 hopeful at a cost, +2 hope), judging the work's own
  outlook, not the characters'. An ending that is truly open stays 0, now as a coded value.
- **The stance note** (corpus works only): rewrite it in one or two sentences that justify the three
  values together, keeping the society and novum values as they are and the note's wording where
  it still holds.
- **If you cannot find the ending:** set `found` to false and say in `notes` what you tried.

## Output

For a corpus work, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\records\endings\<id>.json`:

```json
{
  "work": "corpus-id",
  "found": true,
  "ending": "At most 80 words: what happens at the end.",
  "horizon": -1,
  "stanceNote": "One or two sentences that justify the society, novum and horizon values.",
  "sources": [{ "label": "...", "url": "https://...", "note": "What it says about the ending." }],
  "notes": null
}
```

For a control finalist, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\control\endings\<file>.json`,
the same without `stanceNote`, and with `"key"` (the batch's key) in place of `"work"`.

With `found` false, `ending`, `horizon` and `stanceNote` are null. The values above are
illustrations. When you finish, reply with one line per work: id or title, found or not, the
horizon.
