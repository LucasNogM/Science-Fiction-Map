import fs from "node:fs";
import path from "node:path";

import type { Dataset } from "../../scripts/lib/dataset.ts";
import { validateDataset, type ValidateOptions } from "../../scripts/lib/validate.ts";

export const dataDir = path.resolve(import.meta.dirname, "../../../data");

const readJson = (file: string): unknown => JSON.parse(fs.readFileSync(file, "utf8"));

const codebook = readJson(path.join(dataDir, "codebook.json"));
const traditions = readJson(path.join(dataDir, "traditions.json")) as unknown[];

/** The worked example of docs/protocol.md, appendix A. */
export const exampleWork = readJson(path.resolve(import.meta.dirname, "../fixtures/work-example.json")) as Record<
  string,
  any
>;

/** Another work built from the example, without the example's cover. */
function variant(overrides: Record<string, unknown>): Record<string, any> {
  const base = structuredClone(exampleWork);
  delete base.cover;
  return { ...base, ...overrides };
}

/** A small dataset that passes validation; tests break one rule at a time. */
export function validDataset(): Dataset {
  return {
    codebook: structuredClone(codebook),
    traditions: structuredClone(traditions),
    eras: [],
    subgenres: [{ id: "dystopia", name: { en: "Dystopia" }, definition: { en: "A society worse than ours." }, sources: [{ label: "SFE" }] }],
    events: [],
    authors: [
      { id: "mary-shelley", name: "Mary Shelley", born: 1797, died: 1851, country: "GB", gender: "woman" },
      { id: "h-g-wells", name: "H. G. Wells", born: 1866, died: 1946, country: "GB", gender: "man" },
      { id: "karel-capek", name: "Karel Čapek", born: 1890, died: 1938, country: "CZ", gender: "man" },
    ],
    series: [],
    relations: [
      {
        source: "frankenstein",
        target: "rur",
        type: "influence",
        evidence: "inferred",
        strength: 2,
        description: { en: "Both stage the made being that turns on its makers." },
      },
    ],
    lineages: [],
    controlSample: [],
    corpus: [],
    covers: ["covers/frankenstein.webp"],
    works: [
      { file: "works/frankenstein.json", data: structuredClone(exampleWork) },
      {
        file: "works/the-time-machine.json",
        data: variant({
          id: "the-time-machine",
          titles: { main: "The Time Machine" },
          authors: ["h-g-wells"],
          year: 1895,
          format: "novella",
          venue: "magazine",
          novum: [{ code: "time-travel", mode: "originates", description: { en: "A machine that travels through time." } }],
        }),
      },
      {
        file: "works/rur.json",
        data: variant({
          id: "rur",
          titles: { main: "R.U.R. (Rossum's Universal Robots)" },
          authors: ["karel-capek"],
          year: 1920,
          format: "play",
          language: "cs",
          country: "CZ",
          traditions: ["central-eastern-european"],
          novum: [{ code: "robots-androids", mode: "originates", description: { en: "A factory mass-produces artificial workers." } }],
        }),
      },
    ],
  };
}

export function work(dataset: Dataset, id: string): Record<string, any> {
  const found = dataset.works.find(({ data }) => (data as { id: string }).id === id);
  if (!found) throw new Error(`no work ${id} in the test dataset`);
  return found.data as Record<string, any>;
}

function issuesOf(dataset: Dataset, level: "error" | "warning", options?: ValidateOptions): string[] {
  return validateDataset(dataset, options)
    .issues.filter((issue) => issue.level === level)
    .map((issue) => `${issue.file}${issue.path ? ` ${issue.path}` : ""}: ${issue.message}`);
}

export const errorsOf = (dataset: Dataset, options?: ValidateOptions) => issuesOf(dataset, "error", options);
export const warningsOf = (dataset: Dataset) => issuesOf(dataset, "warning");
