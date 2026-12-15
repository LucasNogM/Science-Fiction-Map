import { expect, test } from "vitest";

import type { AppWork } from "../../src/data/app-data.ts";
import { METRICS, WORKS } from "../../src/data/store.ts";
import { FEW, overallRows, splitRows, stanceTable } from "../../src/screens/stance/table.ts";

// The stance map computes its numbers in the page, so that it follows the filters; over the whole
// corpus they must be the numbers the metrics wrote. The metrics write a cell from 5 works
// (stanceMean, minWorks); the map shows the cells of fewer too, hatched below 3.
const MIN = 5;
for (const axis of ["society", "novum", "horizon"] as const) {
  test(`over the whole corpus the stance map gives the metrics' numbers (${axis})`, () => {
    const table = stanceTable(WORKS, axis, false, true);
    const starts = table.periods.map((p) => p.start);
    let cells = 0;
    for (const [code, byAxis] of Object.entries(METRICS.stanceWindows)) {
      for (const [start, , n, mean, se] of byAxis[axis] ?? []) {
        const k = starts.indexOf(start);
        // The first period also takes the works before 1810, which the metrics' window leaves out.
        if (k < 0 || table.periods[k]!.early) continue;
        const cell = table.cells.get(code)?.[k];
        expect(cell, `${code} ${start}`).toBeTruthy();
        expect(cell!.n).toBe(n);
        expect(cell!.mean).toBeCloseTo(mean, 3);
        expect(cell!.se).toBeCloseTo(se, 3);
        cells++;
      }
      const all = METRICS.stance[code]?.[axis];
      if (all) {
        expect(table.all.get(code)?.n, code).toBe(all.n);
        expect(table.all.get(code)!.mean).toBeCloseTo(all.mean, 3);
      } else expect(table.all.get(code)?.n ?? 0, code).toBeLessThan(MIN);
    }
    expect(cells).toBeGreaterThan(100);
    // The cells of 5 works or more are the metrics' cells, no more; below them the map has more,
    // and below 3 they are the hatched ones.
    const shown = [...table.cells.values()].flat();
    const late = [...table.cells.values()].flatMap((cs) => cs.filter((_, k) => !table.periods[k]!.early));
    expect(late.filter((c) => c && c.n >= MIN).length).toBe(cells);
    expect(shown.some((c) => c && c.n < FEW)).toBe(true);
    // By default the cells of fewer than 3 works are left out, and the others stay as they were.
    const plain = stanceTable(WORKS, axis, false);
    const kept = [...plain.cells.values()].flat().filter(Boolean);
    expect(kept.every((c) => c!.n >= FEW)).toBe(true);
    expect(kept.length).toBe(shown.filter((c) => c && c.n >= FEW).length);
    if (axis === "horizon") expect(table.unknownEndings).toBe(METRICS.counts.horizonUnknown);
  });
}

test("all the works, period by period, give the corpus means of the findings (Table 11)", () => {
  const rows = overallRows(WORKS);
  const at = (start: number) => rows.find((r) => r.p.start === start)!;
  // The society falls from 1910; the horizon stays near zero, highest in the latest period.
  expect(at(1910).m.society!.mean).toBeCloseTo(-0.24, 2);
  expect(at(2010).m.society!.mean).toBeCloseTo(-0.86, 2);
  expect(at(1930).m.horizon!.mean).toBeCloseTo(0.04, 2);
  expect(at(2010).m.horizon!.mean).toBeCloseTo(0.34, 2);
  expect(at(1950).m.novum!.mean).toBeCloseTo(-0.35, 2);
  // Each work counts once, in one period; the unknown endings stay out of the horizon alone.
  expect(rows.reduce((a, r) => a + r.n, 0)).toBe(WORKS.length);
  expect(rows.reduce((a, r) => a + (r.m.horizon?.n ?? 0), 0)).toBe(WORKS.length - METRICS.counts.horizonUnknown);
  expect(rows[0]!.p.early).toBe(true);
});

test("the anglophone works and the other traditions, period by period, give the findings' Table 38", () => {
  const rows = splitRows(WORKS, (w) => w.traditions[0] === "anglophone");
  const at = (start: number) => rows.find((r) => r.p.start === start)!;
  expect(at(1950).n).toEqual([138, 49]);
  expect(at(1950).m.society[0]!.mean).toBeCloseTo(-0.59, 2);
  expect(at(1950).m.society[1]!.mean).toBeCloseTo(-0.29, 2);
  // Since 1970 the other traditions end on the dark side, the anglophone works on the hopeful one.
  expect(at(1990).m.horizon[1]!.mean).toBeCloseTo(-0.25, 2);
  expect(at(1990).m.horizon[1]!.n).toBe(51);
  expect(at(2010).m.horizon[0]!.mean).toBeCloseTo(0.54, 2);
  expect(at(2010).m.novum[1]!.mean).toBeCloseTo(-1.13, 2);
  // Every work in one group and one period.
  expect(rows.reduce((a, r) => a + r.n[0] + r.n[1], 0)).toBe(WORKS.length);
});

test("a filter narrows the map and drops the themes and the end periods it leaves empty", () => {
  const all = stanceTable(WORKS, "society", false);
  const japanese = stanceTable(
    WORKS.filter((w) => w.traditions[0] === "japanese"),
    "society",
    true,
  );
  expect(japanese.groups.flatMap((g) => g.codes).length).toBeLessThan(all.groups.flatMap((g) => g.codes).length);
  expect(japanese.periods.length).toBeLessThanOrEqual(all.periods.length);
  for (const codes of japanese.groups.map((g) => g.codes)) for (const c of codes) expect(japanese.cells.get(c)!.some(Boolean)).toBe(true);
});

test("every work that passes shows: a cell holds as many works as carry the theme in the period", () => {
  const core = WORKS.filter((w) => w.level === "core");
  const table = stanceTable(core, "society", true, true);
  // The core works run from 1810 to the present, so the map keeps more than the one period of
  // 1950–1969 where a theme reaches 5 of them.
  expect(table.periods.length).toBeGreaterThan(5);
  const themes = (w: AppWork) => new Set([...w.novum.map((n) => n.code), ...w.questions.filter((q) => q.weight >= 2).map((q) => q.code)]).size;
  const counted = (k: number) => [...table.cells.values()].reduce((a, cs) => a + (cs[k]?.n ?? 0), 0);
  const k = table.periods.findIndex((p) => p.start === 1950);
  expect(counted(k)).toBe(core.filter((w) => w.year >= 1950 && w.year < 1970).reduce((a, w) => a + themes(w), 0));
  // The first period gathers every work before 1830, the earliest from the year 160.
  expect(table.periods[0]!.early).toBe(true);
  expect(counted(0)).toBe(core.filter((w) => w.year < 1830).reduce((a, w) => a + themes(w), 0));
});
