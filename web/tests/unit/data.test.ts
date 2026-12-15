import fs from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

import { loadDataset } from "../../scripts/lib/dataset.ts";
import { localizedTexts, textHash } from "../../scripts/lib/translation.ts";
import { validateDataset } from "../../scripts/lib/validate.ts";
import { Work } from "../../src/data/schema.ts";
import { dataDir, exampleWork } from "./helpers.ts";

test("data/ has no validation errors", () => {
  const { dataset, issues } = loadDataset(dataDir);
  const errors = [...issues, ...validateDataset(dataset).issues].filter((issue) => issue.level === "error");
  expect(errors).toEqual([]);
});

test("the protocol's worked example is a valid work record", () => {
  expect(Work.safeParse(exampleWork).success).toBe(true);
});

test("appendix A of the protocol shows exactly the tested example", () => {
  const protocol = fs.readFileSync(path.join(dataDir, "..", "docs", "protocol.md"), "utf8");
  const appendix = protocol.slice(protocol.indexOf("## Appendix A"));
  const block = /```json\n([\s\S]*?)\n```/.exec(appendix)?.[1];
  expect(block, "no JSON block in appendix A").toBeDefined();
  expect(JSON.parse(block!)).toEqual(exampleWork);
});

test("the translation hash ignores whitespace differences", () => {
  expect(textHash("A body  brought\nto life. ")).toBe(textHash("A body brought to life."));
  expect(textHash("A body brought to life.")).not.toBe(textHash("A body brought to life!"));
});

test("localized texts are found at any depth", () => {
  const paths = [...localizedTexts({ a: { en: "x" }, b: [{ c: { en: "y", pt: "z", ptFrom: "00000000" } }] })].map(
    ({ path }) => path,
  );
  expect(paths).toEqual(["a", "b[0].c"]);
});
