import { describe, expect, it } from "vitest";

import {
  anticipation,
  associations,
  byGroup,
  canonDivergence,
  codesOf,
  descent,
  gaps,
  jensenShannon,
  lifeCycle,
  prevalence,
  profile,
  resonance,
  seriesAsOne,
  share,
  stanceByCode,
  stanceGaps,
  weightByLevel,
  wilson,
  type CodedWork,
} from "../../scripts/lib/metrics.ts";

const work = (id: string, year: number, novum: string[], questions: [string, number][] = [], series?: string): CodedWork => ({
  id,
  year,
  ...(series ? { series } : {}),
  novum,
  questions: questions.map(([code, weight]) => ({ code, weight })),
  stance: { society: 0, novum: 0, horizon: 0 },
});

describe("codesOf", () => {
  it("counts questions only at weight 2 or more", () => {
    expect([...codesOf(work("a", 1900, ["robots"], [["identity", 2], ["religion", 1]]))]).toEqual(["robots", "identity"]);
  });
});

describe("wilson", () => {
  it("matches the textbook interval for 5 of 10", () => {
    const [low, high] = wilson(5, 10);
    expect(low).toBeCloseTo(0.2366, 3);
    expect(high).toBeCloseTo(0.7634, 3);
  });

  it("stays inside [0, 1] at the extremes", () => {
    expect(wilson(0, 4)[0]).toBe(0);
    expect(wilson(4, 4)[1]).toBe(1);
  });
});

describe("prevalence", () => {
  it("uses 20-year windows advancing by 5 and flags thin windows", () => {
    const works = [work("a", 1810, ["x"]), work("b", 1825, ["y"]), work("c", 1830, ["x"])];
    const rows = prevalence(works, "x");
    expect(rows[0]).toMatchObject({ start: 1810, end: 1830, n: 2, k: 1, thin: true, partial: false });
    expect(rows.at(-1)).toMatchObject({ start: 1830, n: 1, k: 1 });
  });

  it("cuts the last windows at the last year with data and marks them partial", () => {
    const works = [work("a", 2000, ["x"]), work("b", 2026, ["x"])];
    const last = prevalence(works, "x").at(-1)!;
    expect(last).toMatchObject({ start: 2025, end: 2027, partial: true, n: 1 });
    expect(prevalence(works, "x").find((r) => r.start === 2005)).toMatchObject({ end: 2025, partial: false });
  });
});

describe("associations and gaps", () => {
  const works = [
    ...Array.from({ length: 3 }, (_, i) => work(`ab${i}`, 1900 + i, ["a", "b"])),
    ...Array.from({ length: 3 }, (_, i) => work(`c${i}`, 1910 + i, ["c"])),
    ...Array.from({ length: 6 }, (_, i) => work(`d${i}`, 1920 + i, ["d"])),
  ];

  it("gives lift and PMI for pairs that co-occur in 3 works or more", () => {
    const [pair] = associations(works);
    expect(pair).toMatchObject({ a: "a", b: "b", together: 3 });
    expect(pair!.lift).toBeCloseTo(4);
    expect(pair!.pmi).toBeCloseTo(2);
  });

  it("reports frequent codes that never meet", () => {
    const apart = [
      ...Array.from({ length: 6 }, (_, i) => work(`d${i}`, 1920 + i, ["d"])),
      ...Array.from({ length: 6 }, (_, i) => work(`e${i}`, 1930 + i, ["e"])),
    ];
    expect(gaps(apart)).toEqual([{ a: "d", b: "e", together: 0, expected: 3 }]);
    // In the larger set the same pair is expected in only 2 works, below the threshold.
    expect(gaps([...works, ...apart.slice(6)])).toEqual([]);
  });
});

describe("profile and divergence", () => {
  it("weights the main novum 3, other novum codes 2 and questions by weight", () => {
    const p = profile(work("a", 1900, ["x", "y"], [["q", 1]]));
    expect(p.get("x")).toBeCloseTo(3 / 6);
    expect(p.get("y")).toBeCloseTo(2 / 6);
    expect(p.get("q")).toBeCloseTo(1 / 6);
  });

  it("is 0 for identical profiles and 1 for disjoint ones", () => {
    const p = profile(work("a", 1900, ["x"]));
    expect(jensenShannon(p, p)).toBeCloseTo(0);
    expect(jensenShannon(p, profile(work("b", 1900, ["y"])))).toBeCloseTo(1);
  });
});

describe("resonance", () => {
  it("needs K works on each side and skips works of the same series", () => {
    const works = [
      work("a", 1900, ["x"]),
      work("b", 1901, ["x"], [], "s"),
      work("c", 1902, ["y"], [], "s"),
      work("d", 1903, ["y"]),
      work("e", 1904, ["y"]),
    ];
    const rows = new Map(resonance(works, 1).map((r) => [r.id, r]));
    expect(rows.get("a")!.novelty).toBeNull();
    // c's predecessor is a, since b is in the same series.
    expect(rows.get("c")!.novelty).toBeCloseTo(1);
    expect(rows.get("c")!.transience).toBeCloseTo(0);
    expect(rows.get("c")!.resonance).toBeCloseTo(1);
    expect(rows.get("e")!.transience).toBeNull();
  });
});

describe("stanceByCode", () => {
  it("needs at least 5 works", () => {
    const works = Array.from({ length: 4 }, (_, i) => work(`w${i}`, 1900 + i, ["x"]));
    expect(stanceByCode(works, "x", "society")).toBeNull();
    expect(stanceByCode([...works, work("w5", 1910, ["x"])], "x", "society")).toEqual({ n: 5, mean: 0, se: 0 });
  });

  it("leaves an unknown horizon out as missing data", () => {
    const works = Array.from({ length: 6 }, (_, i) => ({ ...work(`w${i}`, 1900 + i, ["x"]), stance: { society: 0, novum: 0, horizon: 2 } }));
    works[0] = { ...works[0]!, stance: { society: 0, novum: 0, horizon: 0 }, horizonUnknown: true };
    expect(stanceByCode(works, "x", "horizon")).toMatchObject({ n: 5, mean: 2 });
    expect(stanceByCode(works, "x", "society")).toMatchObject({ n: 6 });
  });
});

describe("weights", () => {
  it("weigh the share but not the counts, with the interval over the effective size", () => {
    const works = [{ ...work("a", 1900, ["x"]), weight: 3 }, work("b", 1901, ["y"])];
    const s = share(works, (w) => codesOf(w).has("x"));
    expect(s).toMatchObject({ n: 2, k: 1 });
    expect(s.share).toBeCloseTo(0.75);
  });

  it("level weighting multiplies a weight already there", () => {
    const [w] = weightByLevel([{ ...work("a", 1900, ["x"]), level: "core", weight: 0.5 }]);
    expect(w!.weight).toBeCloseTo(1.5);
  });
});

describe("stanceGaps", () => {
  it("finds a code that never takes a sign the set often takes", () => {
    const negative = (id: string, codes: string[]) => ({ ...work(id, 1900, codes), stance: { society: -1, novum: -1, horizon: -1 } });
    const positive = (id: string, codes: string[]) => ({ ...work(id, 1900, codes), stance: { society: 1, novum: 1, horizon: 1 } });
    const works = [...Array.from({ length: 6 }, (_, i) => negative(`n${i}`, ["x"])), ...Array.from({ length: 6 }, (_, i) => positive(`p${i}`, ["y"]))];
    const found = stanceGaps(works).filter((g) => g.axis === "society");
    expect(found).toContainEqual({ code: "x", axis: "society", sign: 1, observed: 0, expected: 3 });
    expect(found).toContainEqual({ code: "y", axis: "society", sign: -1, observed: 0, expected: 3 });
  });
});

describe("lifeCycle", () => {
  it("gives the first work and the modes per window", () => {
    const works = [
      { ...work("b", 1905, ["x"]), modes: ["develops"] },
      { ...work("a", 1900, ["y", "x"]), modes: ["originates", "originates"] },
      { ...work("c", 1950, ["x"]), modes: ["conventional"] },
    ];
    const cycle = lifeCycle(works, "x");
    expect(cycle.first).toEqual({ id: "a", year: 1900 });
    const window = cycle.windows.find((w) => w.start === 1890)!;
    expect(window.modes).toEqual({ originates: 1, develops: 1 });
  });
});

describe("anticipation", () => {
  it("finds the earliest work with a related novum and the shares around the event", () => {
    const works = [work("a", 1900, ["x"]), work("b", 1950, ["x"]), work("c", 1960, ["y"]), work("d", 1975, ["x"])];
    const [row] = anticipation([{ id: "e", year: 1960, novum: ["x"], anticipatedBy: ["a"] }], works);
    expect(row).toMatchObject({ earliest: { id: "a", year: 1900 }, lead: 60, anticipatedBy: ["a"] });
    expect(row!.before).toMatchObject({ n: 1, k: 1 });
    expect(row!.after).toMatchObject({ n: 2, k: 1 });
  });
});

describe("byGroup", () => {
  it("reports groups of 10 works or more", () => {
    const works = [
      ...Array.from({ length: 10 }, (_, i) => ({ ...work(`f${i}`, 1900, i < 5 ? ["x"] : ["y"]), tradition: "fr" })),
      ...Array.from({ length: 3 }, (_, i) => ({ ...work(`g${i}`, 1900, ["x"]), tradition: "de" })),
    ];
    const rows = byGroup(works, (w) => [w.tradition!], "x");
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ group: "fr", share: { n: 10, k: 5 } });
  });
});

describe("canonDivergence", () => {
  it("compares the mean profiles where both sides have enough works", () => {
    const corpus = Array.from({ length: 10 }, (_, i) => work(`c${i}`, 1960 + i, ["x"]));
    const control = Array.from({ length: 10 }, (_, i) => work(`k${i}`, 1960 + i, ["y"]));
    const rows = canonDivergence(corpus, control, { start: 1960, width: 20, step: 5, minWorks: 10 });
    expect(rows[0]).toMatchObject({ start: 1960, corpus: 10, control: 10 });
    expect(rows[0]!.divergence).toBeCloseTo(1);
    expect(rows[1]!.divergence).toBeNull();
  });
});

describe("descent", () => {
  it("counts inferred relations apart", () => {
    const rows = descent(["a", "b"], [
      { source: "a", target: "b", evidence: "documented" },
      { source: "a", target: "b", evidence: "inferred" },
    ]);
    expect(rows).toEqual([
      { id: "a", in: 0, out: 1, inferredIn: 0, inferredOut: 1 },
      { id: "b", in: 1, out: 0, inferredIn: 1, inferredOut: 0 },
    ]);
  });
});

describe("seriesAsOne", () => {
  it("keeps the first volume of each series", () => {
    const works = [
      { ...work("two", 1960, ["x"], [], "s"), seriesPosition: 2 },
      { ...work("one", 1950, ["x"], [], "s"), seriesPosition: 1 },
      work("alone", 1955, ["x"]),
    ];
    expect(seriesAsOne(works).map((w) => w.id)).toEqual(["one", "alone"]);
  });
});
