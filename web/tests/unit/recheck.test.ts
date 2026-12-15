import fs from "node:fs";
import path from "node:path";

import { describe, expect, test } from "vitest";

import { Codebook, Work } from "../../src/data/schema.ts";
import { applyRecheck, type RecheckEntry } from "../../scripts/lib/recheck.ts";
import { dataDir, exampleWork } from "./helpers.ts";

const codebook = Codebook.parse(JSON.parse(fs.readFileSync(path.join(dataDir, "codebook.json"), "utf8")));
const next = { ...codebook, version: "9.0" };
const work = () => Work.parse({ ...structuredClone(exampleWork), cover: undefined });

describe("recheck against a new major codebook", () => {
  test("an unchanged record only moves to the new version", () => {
    const before = work();
    const { work: after, changes } = applyRecheck(before, { id: before.id, changed: false, reason: "Nothing applies." }, next);
    expect(after.codebookVersion).toBe("9.0");
    expect(after.novum).toEqual(before.novum);
    expect(after.questions).toEqual(before.questions);
    expect(changes).toEqual([]);
  });

  test("kept entries keep their text; new ones bring theirs", () => {
    const before = work();
    const kept = before.questions.filter((q) => q.weight < 3).slice(0, 1);
    const central = before.questions.filter((q) => q.weight === 3);
    const entry: RecheckEntry = {
      id: before.id,
      changed: true,
      novum: before.novum.map((n) => ({ ...n, description: { en: "Rewritten by mistake." } })),
      questions: [...central, ...kept.map((q) => ({ ...q, weight: 2, note: { en: "Rewritten by mistake." } })), { code: "heroism-leadership", weight: 1, note: { en: "Where it shows." } }],
      reason: "Adds heroism-leadership.",
    };
    const { work: after, changes } = applyRecheck(before, entry, next);
    expect(after.novum).toEqual(before.novum);
    expect(after.questions.find((q) => q.code === kept[0]!.code)?.note).toEqual(kept[0]!.note);
    expect(after.questions.at(-1)).toEqual({ code: "heroism-leadership", weight: 1, note: { en: "Where it shows." } });
    expect(changes).toContain("+heroism-leadership 1");
  });

  test("a new question of a full record needs its note", () => {
    const before = work();
    const entry: RecheckEntry = { id: before.id, changed: true, novum: before.novum, questions: [...before.questions.slice(0, 5), { code: "heroism-leadership", weight: 1 }], reason: "Adds heroism-leadership." };
    expect(() => applyRecheck(before, entry, next)).toThrow("needs a note");
  });

  test("codes must exist in the right family, and one or two questions are central", () => {
    const before = work();
    const base = { id: before.id, changed: true, novum: before.novum, reason: "Test." };
    expect(() => applyRecheck(before, { ...base, questions: [{ code: "artificial-life", weight: 3 }] }, next)).toThrow("not a question code");
    const three = before.questions.slice(0, 3).map((q) => ({ ...q, weight: 3 }));
    expect(() => applyRecheck(before, { ...base, questions: three }, next)).toThrow("questions at weight 3");
  });
});
