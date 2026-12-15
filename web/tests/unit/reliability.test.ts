import { describe, expect, test } from "vitest";

import {
  alphaVerdict,
  cohensKappa,
  cohensKappaNominal,
  kappaVerdict,
  krippendorffAlphaOrdinal,
} from "../../scripts/lib/reliability.ts";

describe("Cohen's kappa", () => {
  test("is 1 for perfect agreement and 0 for agreement at chance level", () => {
    expect(cohensKappa([true, false, true, false], [true, false, true, false])).toBe(1);
    expect(cohensKappa([true, true, false, false], [true, false, true, false])).toBe(0);
  });

  test("is undefined when both coders always say the same thing", () => {
    expect(cohensKappa([false, false, false], [false, false, false])).toBeNull();
  });

  test("works on categories", () => {
    expect(cohensKappaNominal(["a", "b", "c"], ["a", "b", "c"])).toBe(1);
  });
});

describe("Krippendorff's alpha, ordinal", () => {
  test("is 1 for perfect agreement", () => {
    expect(krippendorffAlphaOrdinal([-2, 0, 2, 1], [-2, 0, 2, 1])).toBe(1);
  });

  test("matches a case computed by hand", () => {
    // Coincidences (1,1)x2, (2,2)x2, (2,3)+(3,2); marginals 2, 3, 1; n = 6.
    // Observed: 2 x 4 = 8; expected: 2 x (6 x 6.25 + 3 x 4 + 2 x 20.25) = 180; alpha = 1 - 5 x 8 / 180.
    expect(krippendorffAlphaOrdinal([1, 2, 3], [1, 2, 2])).toBeCloseTo(1 - 40 / 180, 10);
  });

  test("is undefined without variation", () => {
    expect(krippendorffAlphaOrdinal([1, 1], [1, 1])).toBeNull();
  });
});

test("verdicts follow the protocol thresholds", () => {
  expect([kappaVerdict(0.6), kappaVerdict(0.5), kappaVerdict(0.39)]).toEqual(["keep", "revise", "redefine"]);
  expect([alphaVerdict(0.8), alphaVerdict(0.7), alphaVerdict(0.6)]).toEqual(["reliable", "tentative", "insufficient"]);
});
