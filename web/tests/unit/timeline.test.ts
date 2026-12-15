import { expect, test } from "vitest";

import { axis, axisUnit, FIRST, LAST, rangeTicks, swarm, type SwarmItem } from "../../src/screens/timeline/geometry.ts";

test("the year axis runs forward, compresses the past and has an inverse", () => {
  const a = axis(226, 1880, 124);
  let last = -Infinity;
  for (let y = FIRST; y <= LAST; y++) {
    expect(a.x(y)).toBeGreaterThan(last);
    last = a.x(y);
  }
  expect(a.x(FIRST)).toBeCloseTo(226);
  expect(a.x(1800)).toBeCloseTo(226 + 124);
  for (const y of [160, 1500, 1818, 1949, 2024]) expect(a.year(a.x(y))).toBe(y);
  expect(axisUnit(LAST + 1, 0.1)).toBeCloseTo(1);
});

test("a range of years fills the width of the axis", () => {
  const a = axis(226, 1880, 124, [1900, 1960]);
  expect(a.x(1900)).toBeCloseTo(226);
  expect(a.x(1961)).toBeCloseTo(1880);
  const ticks = rangeTicks([1900, 1960], 1654);
  expect(ticks[0]).toEqual([1900, "start"]);
  expect(ticks.at(-1)).toEqual([1960, "end"]);
  expect(ticks.every(([y]) => y >= 1900 && y <= 1960)).toBe(true);
  // A range of a single year has a single tick.
  expect(rangeTicks([1950, 1950], 1654)).toEqual([[1950, "start"]]);
});

test("the swarm keeps works of a lane apart and inside it", () => {
  // Sixty works crowded two pixels apart: dense, but within what a lane holds.
  const items: SwarmItem[] = Array.from({ length: 60 }, (_, i) => ({ key: `w${i}`, t: 100 + i * 2, c: 50, hw: 40, r: 3 }));
  swarm(items, 1.1);
  for (const it of items) expect(Math.abs(it.o!) + it.r).toBeLessThanOrEqual(40 + 1e-9);
  let close = 0;
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i]!;
      const b = items[j]!;
      if (Math.hypot(a.t - b.t, a.o! - b.o!) < a.r + b.r) close++;
    }
  expect(close).toBe(0);
});
