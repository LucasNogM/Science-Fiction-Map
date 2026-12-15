import { describe, expect, it } from "vitest";

import type { CodedWork } from "../../scripts/lib/metrics.ts";
import { robustness, variants } from "../../scripts/lib/robustness.ts";

// 160 works, two a year from 1900: "rising" goes from none of them to three in four, "steady" is
// in every work.
const works: CodedWork[] = Array.from({ length: 160 }, (_, i) => ({
  id: `w${String(i).padStart(3, "0")}`,
  year: 1900 + Math.floor(i / 2),
  novum: i % 4 < Math.floor(i / 40) ? ["rising"] : ["steady"],
  questions: [{ code: "steady", weight: 2 }],
  stance: { society: -1, novum: 0, horizon: 1 },
  level: i % 3 === 0 ? "core" : "context",
}));

describe("variants", () => {
  it("are the base and the six of the protocol", () => {
    expect(variants(works).map((v) => v.id)).toEqual(["base", "window-10", "window-30", "k-10", "k-40", "level", "series"]);
  });
});

describe("robustness", () => {
  const { findings } = robustness(works, { minWorks: 20 });

  it("finds a trend that holds in every variant that bears on it", () => {
    const trend = findings.find((f) => f.id === "trend:rising");
    expect(trend).toMatchObject({ statement: expect.stringMatching(/^rises/), robust: true });
    expect(trend!.holds["k-10"]).toBeNull();
  });

  it("finds a stance two standard errors from zero only when there is spread", () => {
    // Every work has society -1: the standard error is 0, so no stance finding is claimed.
    expect(findings.some((f) => f.kind === "stance")).toBe(false);
  });
});
