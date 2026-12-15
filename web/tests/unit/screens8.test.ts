import { expect, test } from "vitest";

import { DATA, METRICS, WORKS } from "../../src/data/store.ts";
import world from "../../src/geo/world-110m.json";
import { equalEarth, toFrame, type Frame } from "../../src/geo/projection.ts";
import { CAPITAL } from "../../src/screens/traditions/places.ts";
import { inGroup } from "../../src/screens/traditions/Traditions.tsx";

// The screens of phase 8.4 and 8.5 read the metrics and the works; these tests hold the page's own
// readings to the metrics' rules.

const frame = (world as unknown as { frame: Frame }).frame;

test("the Equal Earth projection gives its published extents", () => {
  expect(equalEarth(0, 0)).toEqual([0, 0]);
  expect(equalEarth(180, 0)[0]).toBeCloseTo(2.7066, 3);
  expect(equalEarth(0, 90)[1]).toBeCloseTo(1.3173, 3);
  expect(equalEarth(-180, -90)[0]).toBeCloseTo(-equalEarth(180, -90)[0], 9);
});

test("every country of first publication has its capital, inside the map", () => {
  const countries = new Set(WORKS.map((w) => w.country));
  for (const c of countries) {
    expect(CAPITAL[c], c).toBeDefined();
    const [x, y] = toFrame(frame, ...CAPITAL[c]!);
    expect(x, c).toBeGreaterThanOrEqual(0);
    expect(x, c).toBeLessThanOrEqual(frame.width);
    expect(y, c).toBeGreaterThanOrEqual(0);
    expect(y, c).toBeLessThanOrEqual(frame.height);
  }
  const iso = new Set((world as unknown as { countries: { iso: string | null }[] }).countries.map((c) => c.iso));
  // Hong Kong and Singapore are too small for the 1:110m countries; every other country is drawn.
  for (const c of countries) if (c !== "HK" && c !== "SG") expect(iso.has(c), c).toBe(true);
});

test("the lineages hide the texts their readings mark, after the coordinator's decisions", () => {
  const steps = DATA.lineages.flatMap((l) => l.steps.map((s) => ({ l: l.id, ...s })));
  expect(steps.filter((s) => s.spoiler).length).toBeGreaterThan(10);
  // What a work's own record states without a spoiler mark is not hidden in a lineage either.
  expect(steps.find((s) => s.l === "creature-and-creator" && s.work === "frankenstein")?.spoiler).toBeUndefined();
  expect(steps.find((s) => s.l === "creature-and-creator" && s.work === "heart-of-a-dog")?.spoiler).toBe(true);
  expect(DATA.lineages.find((l) => l.id === "creature-and-creator")?.summarySpoiler).toBeUndefined();
  // The one exception, decided on 2026-11-02: Morel's recordings are hidden wherever a text tells them.
  expect(steps.find((s) => s.l === "networks-and-simulations" && s.work === "the-invention-of-morel")?.spoiler).toBe(true);
  expect(steps.find((s) => s.l === "networks-and-simulations" && s.work === "time-out-of-joint")?.spoiler).toBe(true);
  // The summaries tell no ending, so the index of the lineages needs no spoiler switch.
  expect(DATA.lineages.filter((l) => l.summarySpoiler)).toEqual([]);
  expect(DATA.lineages.find((l) => l.id === "networks-and-simulations")!.summary.en).not.toMatch(/records a week/);
});

test("a novum's modes, counted from the works as the page counts them, are the metrics' life cycle", () => {
  for (const [code, cycle] of Object.entries(METRICS.lifeCycle)) {
    const carriers = WORKS.filter((w) => w.novum.some((n) => n.code === code));
    for (const [start, end, n, modes] of cycle.windows) {
      const inWin = carriers.filter((w) => w.year >= start && w.year < end);
      expect(inWin.length, `${code} ${start}`).toBe(n);
      const counted: Record<string, number> = {};
      for (const w of inWin) {
        const m = w.novum.find((x) => x.code === code)!.mode;
        counted[m] = (counted[m] ?? 0) + 1;
      }
      expect(counted, `${code} ${start}`).toEqual(modes);
    }
  }
});

test("the groups of the traditions screen hold the works the metrics counted", () => {
  for (const kind of ["traditions", "women", "movements"] as const)
    for (const g of METRICS.groups[kind].groups) expect(WORKS.filter((w) => inGroup(kind, g.id, w)).length, `${kind} ${g.id}`).toBe(g.n);
});

test("an event's earliest work is the first, by year, to carry one of its novum codes", () => {
  for (const a of METRICS.anticipation) {
    const carriers = WORKS.filter((w) => w.year <= a.year && w.novum.some((n) => a.codes.includes(n.code)));
    if (!a.earliest) expect(carriers.length).toBe(0);
    else expect(Math.min(...carriers.map((w) => w.year)), a.event).toBe(a.earliest.year);
  }
});
