import { describe, expect, test } from "vitest";

import { textHash } from "../../scripts/lib/translation.ts";
import { codingStatus } from "../../scripts/lib/validate.ts";
import { errorsOf, validDataset, warningsOf, work } from "./helpers.ts";

const expectError = (errors: string[], fragment: string) =>
  expect(errors.some((message) => message.includes(fragment)), `expected "${fragment}" in:\n${errors.join("\n")}`).toBe(true);

test("the reference dataset is valid, without warnings", () => {
  const dataset = validDataset();
  expect(errorsOf(dataset)).toEqual([]);
  expect(warningsOf(dataset)).toEqual([]);
});

describe("codebook versions", () => {
  test("minor versions keep codings valid after the freeze; major versions do not", () => {
    expect(codingStatus("1.0", "1.3")).toBe("current");
    expect(codingStatus("1.3", "2.0")).toBe("outdated");
    expect(codingStatus("1.4", "1.3")).toBe("ahead");
  });

  test("before the freeze every draft change counts", () => {
    expect(codingStatus("0.1", "0.1")).toBe("current");
    expect(codingStatus("0.1", "0.2")).toBe("outdated");
    expect(codingStatus("0.2", "1.0")).toBe("outdated");
  });

  test("a work coded with an outdated codebook must be recoded", () => {
    const dataset = validDataset();
    (dataset.codebook as { version: string }).version = "3.0";
    expectError(errorsOf(dataset), "coded with codebook 2.0; recode for codebook 3.0");
  });

  test("versions must be MAJOR.MINOR", () => {
    const dataset = validDataset();
    work(dataset, "rur").codebookVersion = "v1";
    expectError(errorsOf(dataset), "codebook versions are MAJOR.MINOR");
  });
});

describe("covers", () => {
  test("a declared cover needs its image file", () => {
    const dataset = validDataset();
    dataset.covers = [];
    expectError(errorsOf(dataset), "cover declared but covers/frankenstein.webp is missing");
  });

  test("an image without a work is flagged", () => {
    const dataset = validDataset();
    dataset.covers.push("covers/rur.webp");
    expectError(warningsOf(dataset), "covers/rur.webp: image without a work");
  });

  test("attribution licenses need a credit", () => {
    const dataset = validDataset();
    work(dataset, "frankenstein").cover.license = "cc-by-sa";
    expectError(errorsOf(dataset), "need a credit");
  });

  test("a cover from a later edition must say why", () => {
    const dataset = validDataset();
    const cover = work(dataset, "frankenstein").cover;
    cover.firstEdition = false;
    delete cover.note;
    expectError(errorsOf(dataset), "needs a note saying why");
  });

  test("a first-edition cover should carry the first edition's year", () => {
    const dataset = validDataset();
    work(dataset, "frankenstein").cover.edition.year = 1831;
    expectError(warningsOf(dataset), "dated 1831, but the first edition is 1818");
  });
});

describe("schemas", () => {
  test("report the path of a malformed field", () => {
    const dataset = validDataset();
    work(dataset, "rur").year = "1920";
    expectError(errorsOf(dataset), "works/rur.json year");
  });

  test("reject unknown fields", () => {
    const dataset = validDataset();
    work(dataset, "rur").subgenre = "robots";
    expectError(errorsOf(dataset), "works/rur.json");
  });
});

describe("works", () => {
  test("file name must match the id", () => {
    const dataset = validDataset();
    dataset.works[0]!.file = "works/other-name.json";
    expectError(errorsOf(dataset), "file name must be frankenstein.json");
  });

  test("ids are unique", () => {
    const dataset = validDataset();
    dataset.works.push({ file: "works/frankenstein-copy.json", data: structuredClone(work(dataset, "frankenstein")) });
    expectError(errorsOf(dataset), 'duplicate id "frankenstein"');
  });

  test("novum codes must exist and belong to the novum family", () => {
    const dataset = validDataset();
    work(dataset, "rur").novum[0].code = "warp-drive";
    expectError(errorsOf(dataset), 'unknown novum code "warp-drive"');
    work(dataset, "rur").novum[0].code = "identity";
    expectError(errorsOf(dataset), '"identity" is a question code, not a novum code');
  });

  test("one or two questions are central, never more", () => {
    const dataset = validDataset();
    for (const question of work(dataset, "rur").questions) question.weight = 2;
    expectError(errorsOf(dataset), "at least one question must have weight 3");
    for (const question of work(dataset, "rur").questions) question.weight = 3;
    expectError(errorsOf(dataset), "at most two questions can have weight 3");
  });

  test("Gate 2 needs two scores of 2 or more, or a 3", () => {
    const dataset = validDataset();
    const relevance = work(dataset, "rur").relevance;
    for (const key of ["influence", "acclaim", "reach", "historicalRole", "representativeness", "innovation", "traditionStanding"]) {
      relevance[key] = 1;
    }
    expectError(errorsOf(dataset), "fails Gate 2");
  });

  test("subgenres must exist, carry their evidence and not be derived ones", () => {
    const dataset = validDataset();
    dataset.subgenres.push({ id: "alternate-history", name: { en: "Alternate history" }, definition: { en: "x" }, fromCode: "artificial-life", sources: [{ label: "SFE" }] });
    work(dataset, "rur").subgenres = [
      { id: "dystopia", evidence: "named", source: { label: "Wikipedia: R.U.R." } },
      { id: "cosy-catastrophe", evidence: "inferred", reason: "x" },
      { id: "alternate-history", evidence: "inferred", reason: "x" },
    ];
    let errors = errorsOf(dataset);
    expectError(errors, 'unknown subgenre "cosy-catastrophe"');
    expectError(errors, '"alternate-history" comes from the novum code artificial-life');
    work(dataset, "rur").subgenres = [{ id: "dystopia", evidence: "named" }];
    errors = errorsOf(dataset);
    expectError(errors, "a named subgenre needs its source");
  });

  test("traditions and authors must exist", () => {
    const dataset = validDataset();
    work(dataset, "rur").traditions = ["czech"];
    work(dataset, "rur").authors = ["josef-capek"];
    const errors = errorsOf(dataset);
    expectError(errors, 'unknown tradition "czech"');
    expectError(errors, 'unknown author "josef-capek"');
  });

  test("book edition cannot precede first publication", () => {
    const dataset = validDataset();
    work(dataset, "the-time-machine").bookYear = 1890;
    expectError(errorsOf(dataset), "bookYear is before year");
  });

  test("series and their volumes point at each other", () => {
    const dataset = validDataset();
    work(dataset, "rur").series = { id: "robots", position: 1 };
    expectError(errorsOf(dataset), 'unknown series "robots"');
    dataset.series.push({
      id: "robots",
      title: { main: "Robots" },
      authors: ["karel-capek"],
      volumes: [{ position: 2, work: "rur" }],
    });
    expectError(errorsOf(dataset), "does not list this work at position 1");
  });
});

describe("relations", () => {
  test("point forward in time", () => {
    const dataset = validDataset();
    Object.assign(dataset.relations[0] as object, { source: "rur", target: "frankenstein" });
    expectError(errorsOf(dataset), "is earlier than");
  });

  test("documented needs a source, contested needs both sides", () => {
    const dataset = validDataset();
    const relation = dataset.relations[0] as Record<string, unknown>;
    relation.evidence = "documented";
    expectError(errorsOf(dataset), "documented relations need a source");
    relation.evidence = "contested";
    relation.sources = [{ label: "One critic" }];
    expectError(errorsOf(dataset), "contested relations need the sources on both sides");
  });
});

describe("lineages and events", () => {
  test("lineage steps are chronological", () => {
    const dataset = validDataset();
    dataset.lineages.push({
      id: "made-beings",
      title: { en: "Made beings" },
      summary: { en: "Test lineage." },
      steps: ["frankenstein", "rur", "the-time-machine"].map((id) => ({ work: id, text: { en: id } })),
    });
    expectError(errorsOf(dataset), "out of chronological order");
  });

  test("a work cannot anticipate an earlier event", () => {
    const dataset = validDataset();
    dataset.events.push({
      id: "first-industrial-robot",
      year: 1900,
      category: "technology",
      label: { en: "Test event" },
      anticipatedBy: ["rur"],
      sources: [{ label: "test" }],
    });
    expectError(errorsOf(dataset), "cannot anticipate an event of 1900");
  });
});

describe("translations", () => {
  test("a current translation passes; a stale one fails", () => {
    const dataset = validDataset();
    const premise = work(dataset, "rur").texts.premise;
    premise.pt = "Tradução.";
    premise.ptFrom = textHash(premise.en);
    expect(errorsOf(dataset)).toEqual([]);
    premise.en = `${premise.en} Edited.`;
    expectError(errorsOf(dataset), "stale Portuguese translation");
  });

  test("missing translations are errors only in strict mode", () => {
    const dataset = validDataset();
    expect(errorsOf(dataset)).toEqual([]);
    expectError(errorsOf(dataset, { strictTranslations: true }), "missing Portuguese translation");
  });
});

describe("corpus", () => {
  /** A corpus entry matching a record of the test dataset. */
  const entryFor = (record: Record<string, any>) => ({
    id: record.id,
    status: "included",
    gate1: "in",
    titles: record.titles,
    authors: record.authors,
    year: record.year,
    format: record.format,
    language: record.language,
    country: record.country,
    traditions: record.traditions,
    relevance: record.relevance,
    origin: ["pilot"],
    confidence: record.confidence,
  });

  const withCorpus = () => {
    const dataset = validDataset();
    dataset.corpus = dataset.works.map(({ data }) => entryFor(data as Record<string, any>));
    return dataset;
  };

  test("a corpus that lists every record is valid", () => {
    expect(errorsOf(withCorpus())).toEqual([]);
  });

  test("once the corpus exists, every record must be one of its included works", () => {
    const dataset = withCorpus();
    dataset.corpus = dataset.corpus.filter((e) => (e as { id: string }).id !== "rur");
    expectError(errorsOf(dataset), "not among the corpus's included works");
  });

  test("a record's scores must match its corpus entry", () => {
    const dataset = withCorpus();
    const entry = dataset.corpus.find((e) => (e as { id: string }).id === "rur") as Record<string, any>;
    entry.relevance = { ...entry.relevance, reach: entry.relevance.reach === 3 ? 2 : 3 };
    expectError(errorsOf(dataset), "relevance scores differ from the corpus entry");
  });

  test("included works must pass Gate 2, and Gate 2 exclusions must fail it", () => {
    const dataset = withCorpus();
    const zero = { influence: 0, acclaim: 0, reach: 0, historicalRole: 0, representativeness: 1, innovation: 1, traditionStanding: 1 };
    const minor = { ...entryFor(work(dataset, "rur")), id: "minor-work", relevance: { ...work(dataset, "rur").relevance, ...zero } };
    dataset.corpus.push(minor);
    expectError(errorsOf(dataset), `"minor-work" is included but fails Gate 2`);
    dataset.corpus.push({ ...entryFor(work(dataset, "rur")), id: "strong-work", status: "excluded", exclusion: { gate: "gate2", reason: "test" } });
    expectError(errorsOf(dataset), `"strong-work" is excluded on Gate 2 but passes it`);
  });

  test("a work out of Gate 1 cannot be included", () => {
    const dataset = withCorpus();
    dataset.corpus.push({ ...entryFor(work(dataset, "rur")), id: "a-fantasy", gate1: "out" });
    expectError(errorsOf(dataset), "a work out of Gate 1 cannot be included");
  });
});

describe("light records", () => {
  const makeLight = (w: Record<string, any>) => {
    delete w.extrapolation;
    delete w.tension;
    delete w.texts;
    for (const q of w.questions) delete q.note;
  };

  test("a context-level work may have a light record", () => {
    const dataset = validDataset();
    const w = work(dataset, "rur");
    Object.assign(w.relevance, { influence: 1, acclaim: 2, reach: 2, historicalRole: 1, representativeness: 1, innovation: 1, traditionStanding: 1 });
    makeLight(w);
    expect(errorsOf(dataset)).toEqual([]);
  });

  test("a core or relevant work needs a full record", () => {
    const dataset = validDataset();
    makeLight(work(dataset, "frankenstein"));
    expectError(errorsOf(dataset), "a light record is only for context-level works");
  });

  test("a record cannot be half light", () => {
    const dataset = validDataset();
    delete work(dataset, "rur").texts;
    expectError(errorsOf(dataset), "a record is either full");
  });
});
