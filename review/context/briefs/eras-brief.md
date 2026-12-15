# Context brief: eras and movements

The project maps science fiction through a corpus of 935 works. **Eras** are broad periods that
place the works in literary history; **movements** are recognized groups of writers and works that
share aims, venues or style, such as the New Wave or cyberpunk (protocol, section 9). Your job is to
define the eras and movements assigned to you, with dates and sources, and, for each movement, to
list the corpus works that a source places in it. You write one file per era or movement.

## Rules for tools

Use only WebSearch, WebFetch, Read, Glob and Write (load WebSearch and WebFetch with ToolSearch if
they are not loaded). Never use Bash, PowerShell or any terminal command: they trigger permission
prompts that nobody can answer, and your work will stall. Write each file whole, with Write, as
soon as you finish it.

## Read first

1. The protocol, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\docs\protocol.md`,
   section 9 ("Lineages and context").
2. The corpus index, `C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\work-index.txt`:
   one line per work (id, title, original title, year, authors, primary tradition, level, novum
   codes).
3. The list below, and the group your instructions name.

## The list

Ids are fixed; names and dates are proposals for you to confirm or correct from the sources.
Traditions use the corpus ids (anglophone, francophone, germanophone, russian-soviet, japanese,
chinese, central-eastern-european, brazilian, and so on).

**Group A**

| id | kind | Proposed name | Proposed dates | Traditions |
|---|---|---|---|---|
| `precursors` | era | Precursors | 160–1817 | all |
| `foundations` | era | Foundations: from Frankenstein to the scientific romance | 1818–1925 | all |
| `genre-formation` | era | Genre formation: the pulps and the Golden Age | 1926–1945 | all |
| `postwar-expansion` | era | Postwar expansion | 1946–1963 | all |
| `new-waves` | era | New waves | 1964–1979 | all |
| `cyberpunk-and-after` | era | Cyberpunk and after | 1980–1999 | all |
| `global-turn` | era | The global turn | 2000– | all |
| `scientific-romance` | movement | Scientific romance | 1880s–1930s | anglophone |
| `merveilleux-scientifique` | movement | Le merveilleux scientifique | 1900s–1930s | francophone |
| `utopian-boom` | movement | The utopian novel boom after Looking Backward | 1888–1900 | anglophone |
| `zukunftsroman` | movement | The German Zukunftsroman | 1900s–1930s | germanophone |

**Group B**

| id | kind | Proposed name | Proposed dates | Traditions |
|---|---|---|---|---|
| `golden-age` | movement | The Golden Age | 1938–1950s | anglophone |
| `new-wave` | movement | The New Wave | 1964–1975 | anglophone |
| `feminist-sf` | movement | Feminist science fiction | 1970s– | anglophone |
| `cyberpunk` | movement | Cyberpunk | 1980s–1990s | anglophone, others |
| `new-space-opera` | movement | The new space opera | 1990s–2000s | anglophone |
| `new-weird` | movement | The New Weird | 2000s | anglophone |
| `climate-fiction` | movement | Climate fiction | 2000s– | all |
| `afrofuturism` | movement | Afrofuturism and Africanfuturism | 1990s– | anglophone, african |

**Group C**

| id | kind | Proposed name | Proposed dates | Traditions |
|---|---|---|---|---|
| `soviet-close-aim` | movement | Soviet "close-aim" science fiction | 1930s–1950s | russian-soviet |
| `soviet-thaw-sf` | movement | Soviet science fiction of the Thaw | 1957–1960s | russian-soviet |
| `japanese-first-generation` | movement | The first generation of Japanese SF | 1960s–1970s | japanese |
| `chinese-sf-spring` | movement | The spring of Chinese science fiction | 1978–1983 | chinese |
| `chinese-new-wave` | movement | The Chinese new wave | 1990s– | chinese |
| `polish-social-fiction` | movement | Polish social science fiction (fantastyka socjologiczna) | 1980s | central-eastern-european |
| `brazilian-first-wave` | movement | The first wave of Brazilian SF (the GRD generation) | 1958–1972 | brazilian |

**Group D** (added in block 10)

| id | kind | Proposed name | Proposed dates | Traditions |
|---|---|---|---|---|
| `future-war-fiction` | movement | Future-war fiction | 1871–1914 | anglophone, francophone, germanophone |
| `steampunk` | movement | Steampunk | 1979– | anglophone, others |

Future-war fiction runs from *The Battle of Dorking* (1871) to the First World War (SFE, "Future
War"; I. F. Clarke, *Voices Prophesying War*). For steampunk, a member is a work that a source calls
steampunk or proto-steampunk; a Victorian setting alone does not make one.

## For each era or movement

Work **one at a time**. At most six page fetches and two searches each.

- **Sources:** the SFE's entry on the era or movement (sf-encyclopedia.com), its Wikipedia
  article, and a history of science fiction or a scholarly study when those disagree.
- **Dates and name:** confirm or correct them. An era's dates are the conventional span; a
  movement's, the years its sources give. Leave `end` out for one that is still going.
- **Description:** in English, 50 to 80 words: what it was, who and where, and what it changed.
- **Members** (movements only): every work of the corpus index that a source places in the
  movement, by name or as one of its works, each with that source. A work that only falls inside
  the dates is not a member. Eras have no members: works are placed in eras by their year.
- **If a movement has no source as a recognized movement, or no member in the corpus,** write its
  file with `"drop": true` and say why in `notes`.

## Output

One file per era or movement, at
`C:\Users\lucas.n.morais\OneDrive - Accenture\Documents\Lucas\Pessoal\Projetos\FC\review\context\eras\<id>.json`:

```json
{
  "id": "new-wave",
  "kind": "movement",
  "name": "The New Wave",
  "start": 1964,
  "end": 1975,
  "traditions": ["anglophone"],
  "description": "50 to 80 words.",
  "sources": [{ "label": "The Encyclopedia of Science Fiction, entry \"New Wave\"", "url": "https://...", "note": "What it says." }],
  "members": [{ "work": "corpus-id", "source": { "label": "...", "url": "https://...", "note": "How it names the work." } }],
  "drop": false,
  "notes": null
}
```

For an era, `members` is an empty list, and `traditions` is left out when the era is global. The
values above are illustrations. When you finish, reply with one line per era or movement: id,
dates, number of members, and anything you would add to the list.
