import fs from "node:fs";
import path from "node:path";

/** Raw contents of data/, before validation. Missing files count as empty. */
export type Dataset = {
  codebook?: unknown;
  traditions: unknown[];
  eras: unknown[];
  subgenres: unknown[];
  events: unknown[];
  authors: unknown[];
  series: unknown[];
  relations: unknown[];
  lineages: unknown[];
  controlSample: unknown[];
  corpus: unknown[];
  works: { file: string; data: unknown }[];
  /** Image files in data/covers, as "covers/<name>". */
  covers: string[];
};

export type Issue = {
  level: "error" | "warning";
  file: string;
  path?: string;
  message: string;
};

export const COLLECTION_FILES = {
  traditions: "traditions.json",
  eras: "eras.json",
  subgenres: "subgenres.json",
  events: "events.json",
  authors: "authors.json",
  series: "series.json",
  relations: "relations.json",
  lineages: "lineages.json",
  controlSample: "control-sample.json",
  corpus: "corpus.json",
} as const;

export const CODEBOOK_FILE = "codebook.json";
export const WORKS_DIR = "works";
export const COVERS_DIR = "covers";

function readJson(file: string, issues: Issue[], label: string): unknown {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    issues.push({ level: "error", file: label, message: `invalid JSON: ${(error as Error).message}` });
    return undefined;
  }
}

export function loadDataset(dataDir: string): { dataset: Dataset; issues: Issue[] } {
  const issues: Issue[] = [];
  const dataset: Dataset = {
    traditions: [],
    eras: [],
    subgenres: [],
    events: [],
    authors: [],
    series: [],
    relations: [],
    lineages: [],
    controlSample: [],
    corpus: [],
    works: [],
    covers: [],
  };

  const codebookFile = path.join(dataDir, CODEBOOK_FILE);
  if (fs.existsSync(codebookFile)) dataset.codebook = readJson(codebookFile, issues, CODEBOOK_FILE);

  for (const [key, name] of Object.entries(COLLECTION_FILES) as [keyof typeof COLLECTION_FILES, string][]) {
    const file = path.join(dataDir, name);
    if (!fs.existsSync(file)) continue;
    const value = readJson(file, issues, name);
    if (value === undefined) continue;
    if (!Array.isArray(value)) {
      issues.push({ level: "error", file: name, message: "must be a JSON array" });
      continue;
    }
    dataset[key] = value;
  }

  const worksDir = path.join(dataDir, WORKS_DIR);
  if (fs.existsSync(worksDir)) {
    for (const name of fs.readdirSync(worksDir).sort()) {
      if (!name.endsWith(".json")) continue;
      const label = `${WORKS_DIR}/${name}`;
      const data = readJson(path.join(worksDir, name), issues, label);
      if (data !== undefined) dataset.works.push({ file: label, data });
    }
  }

  const coversDir = path.join(dataDir, COVERS_DIR);
  if (fs.existsSync(coversDir)) {
    dataset.covers = fs.readdirSync(coversDir).sort().map((name) => `${COVERS_DIR}/${name}`);
  }

  return { dataset, issues };
}
