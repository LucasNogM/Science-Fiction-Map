import { describe, expect, test } from "vitest";

import { computedLevel, isPrecursor, isProvisional, level, passesAsSeriesVolume, passesInclusion, seriesLeads } from "../../src/data/rules.ts";
import type { Relevance } from "../../src/data/schema.ts";

function relevance(scores: number[], traditionStanding: number): Relevance {
  const [influence, acclaim, reach, historicalRole, representativeness, innovation] = scores as [
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  return {
    influence,
    acclaim,
    reach,
    historicalRole,
    representativeness,
    innovation,
    traditionStanding,
    justification: { en: "test" },
    sources: [{ label: "test" }],
  };
}

describe("levels", () => {
  test("two exceptional dimensions make a core work", () => {
    expect(computedLevel(relevance([3, 3, 0, 0, 0, 0], 0))).toBe("core");
  });

  test("a high total also makes a core work", () => {
    expect(computedLevel(relevance([2, 2, 2, 2, 2, 3], 2))).toBe("core");
  });

  test("one exceptional dimension makes a relevant work, as with Ralph 124C 41+", () => {
    expect(computedLevel(relevance([1, 0, 1, 3, 2, 1], 1))).toBe("relevant");
  });

  test("top standing within its tradition makes a relevant work", () => {
    expect(computedLevel(relevance([1, 1, 0, 1, 1, 1], 3))).toBe("relevant");
  });

  test("a total of 10 makes a relevant work, and 9 does not", () => {
    expect(computedLevel(relevance([2, 2, 2, 2, 1, 1], 1))).toBe("relevant");
    expect(computedLevel(relevance([2, 2, 2, 1, 1, 1], 1))).toBe("context");
  });

  test("modest scores make a context work", () => {
    expect(computedLevel(relevance([1, 2, 1, 0, 1, 0], 1))).toBe("context");
  });

  test("an override wins over the computed level", () => {
    const r = { ...relevance([1, 2, 1, 0, 1, 0], 1), levelOverride: { level: "relevant" as const, reason: { en: "test" } } };
    expect(level(r)).toBe("relevant");
  });
});

describe("Gate 2", () => {
  test("a single global 2 is not enough", () => {
    expect(passesInclusion(relevance([1, 1, 1, 1, 1, 1], 1), "anglophone")).toBe(false);
    expect(passesInclusion(relevance([0, 2, 0, 0, 0, 0], 0), "anglophone")).toBe(false);
    expect(passesInclusion(relevance([0, 2, 0, 0, 0, 0], 1), "japanese")).toBe(false);
  });

  test("needs two scores of 2, the tradition standing counted as one", () => {
    expect(passesInclusion(relevance([0, 2, 2, 0, 0, 0], 0), "anglophone")).toBe(true);
    expect(passesInclusion(relevance([0, 2, 0, 0, 0, 0], 2), "anglophone")).toBe(true);
  });

  test("or a 3 anywhere, the tradition standing included", () => {
    expect(passesInclusion(relevance([0, 0, 0, 3, 0, 0], 0), "anglophone")).toBe(true);
    expect(passesInclusion(relevance([1, 1, 1, 1, 1, 1], 3), "anglophone")).toBe(true);
  });

  test("outside the anglophone tradition, a tradition standing of 2 is enough by itself", () => {
    expect(passesInclusion(relevance([1, 1, 1, 1, 1, 1], 2), "brazilian")).toBe(true);
    expect(passesInclusion(relevance([1, 1, 1, 1, 1, 1], 2), "anglophone")).toBe(false);
  });
});

describe("Gate 2 for series volumes", () => {
  const core = relevance([3, 3, 3, 3, 2, 3], 3);
  const relevant = relevance([2, 3, 2, 1, 1, 1], 2);
  const member = (id: string, position: number, r: Relevance, status: "included" | "excluded" = "included") => ({
    status,
    series: { id, position },
    relevance: r,
  });

  test("the lead is the first volume that passes on its own", () => {
    const leads = seriesLeads([member("dune", 3, relevant), member("dune", 1, core), member("dune", 2, relevant, "excluded")]);
    expect(leads.get("dune")).toEqual({ position: 1, level: "core" });
  });

  test("a later volume of a core series enters with a reach of 2", () => {
    const lead = { position: 1, level: "core" as const };
    expect(passesAsSeriesVolume(relevance([1, 1, 2, 1, 1, 1], 1), 2, lead)).toBe(true);
    expect(passesAsSeriesVolume(relevance([1, 2, 1, 1, 1, 1], 1), 2, lead)).toBe(false);
  });

  test("only after a core lead", () => {
    const later = relevance([1, 1, 2, 1, 1, 1], 1);
    expect(passesAsSeriesVolume(later, 2, { position: 1, level: "relevant" })).toBe(false);
    expect(passesAsSeriesVolume(later, 1, { position: 2, level: "core" })).toBe(false);
    expect(passesAsSeriesVolume(later, 2, undefined)).toBe(false);
  });
});

describe("derived flags", () => {
  test("the last five years are provisional", () => {
    expect(isProvisional(2022)).toBe(true);
    expect(isProvisional(2021)).toBe(false);
  });

  test("precursors come before 1810", () => {
    expect(isPrecursor(1809)).toBe(true);
    expect(isPrecursor(1810)).toBe(false);
  });
});
