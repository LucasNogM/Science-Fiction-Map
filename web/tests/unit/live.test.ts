import { expect, test } from "vitest";

import { anticipationOf, groupsOf, lifeCycleOf, pairKey, pairsOf, share, sharesByWindow, stanceGapsOf, stanceSignsOf, themesOf } from "../../src/data/live.ts";
import { DATA, METRICS, WORKS } from "../../src/data/store.ts";
import { codeShares, codeSharesOf, GROUP_CODES, MIX, mixOf } from "../../src/screens/timeline/mix.ts";

// The screens compute their numbers in the page, so that they follow the filters; over the whole
// corpus they must be the numbers the metrics wrote (scripts/lib/metrics.ts), to their four decimals.

const close = (a: number, b: number, what: string) => expect(Math.abs(a - b), what).toBeLessThan(6e-5);

test("anticipation: the earliest work, the lead and the shares before and from each event", () => {
  for (const m of METRICS.anticipation) {
    const ev = DATA.events.find((e) => e.id === m.event)!;
    const a = anticipationOf(WORKS, ev);
    expect(a.earliest?.id ?? null, m.event).toBe(m.earliest?.id ?? null);
    expect(a.lead, m.event).toBe(m.lead);
    for (const side of ["before", "after"] as const) {
      expect(a[side].n, `${m.event} ${side}`).toBe(m[side].n);
      expect(a[side].k, `${m.event} ${side}`).toBe(m[side].k);
      close(a[side].share, m[side].share, `${m.event} ${side}`);
      close(a[side].ci[0], m[side].ci[0], `${m.event} ${side} low`);
      close(a[side].ci[1], m[side].ci[1], `${m.event} ${side} high`);
    }
  }
});

test("pairs: the associations, their lift and the gaps", () => {
  const { pairs, gaps } = pairsOf(WORKS);
  expect(pairs.length).toBe(METRICS.associations.length);
  const byKey = new Map(pairs.map((p) => [pairKey(p.a, p.b), p]));
  for (const [a, b, together, expected, lift] of METRICS.associations) {
    const p = byKey.get(pairKey(a, b))!;
    expect(p.together, `${a}+${b}`).toBe(together);
    close(p.expected, expected, `${a}+${b} expected`);
    close(p.lift, lift, `${a}+${b} lift`);
  }
  expect(gaps.length).toBe(METRICS.gaps.length);
  const gapKeys = new Map(gaps.map((g) => [pairKey(g.a, g.b), g]));
  for (const [a, b, together, expected] of METRICS.gaps) {
    expect(gapKeys.get(pairKey(a, b))?.together, `${a}+${b}`).toBe(together);
    close(gapKeys.get(pairKey(a, b))!.expected, expected, `${a}+${b}`);
  }
});

test("pairs below the lift's line: in fewer than 3 works, chance 3 or more, every such gap among them", () => {
  const { pairs, gaps, below } = pairsOf(WORKS);
  const inPairs = new Set(pairs.map((p) => pairKey(p.a, p.b)));
  const belowKeys = new Set(below.map((g) => pairKey(g.a, g.b)));
  for (const g of below) {
    expect(g.together, `${g.a}+${g.b}`).toBeLessThan(3);
    expect(g.expected, `${g.a}+${g.b}`).toBeGreaterThanOrEqual(3);
    expect(inPairs.has(pairKey(g.a, g.b))).toBe(false);
  }
  // Every gap has a ratio on the matrix's scale: through the lift, or here.
  for (const g of gaps) expect(inPairs.has(pairKey(g.a, g.b)) || belowKeys.has(pairKey(g.a, g.b)), `${g.a}+${g.b}`).toBe(true);
});

test("the themes by sign: each stance gap's count and chance read off them", () => {
  const { all, themes } = stanceSignsOf(WORKS);
  for (const m of METRICS.stanceGaps) {
    const s = themes.get(m.code)![m.axis];
    expect(s[m.sign + 1], `${m.code} ${m.axis} ${m.sign}`).toBe(m.observed);
    const n = s[0] + s[1] + s[2];
    const tot = all[m.axis][0] + all[m.axis][1] + all[m.axis][2];
    close((n * all[m.axis][m.sign + 1]!) / tot, m.expected, `${m.code} ${m.axis} ${m.sign} expected`);
  }
  // The horizon leaves out the unknown endings, as the metrics do.
  expect(all.horizon[0] + all.horizon[1] + all.horizon[2]).toBe(WORKS.length - METRICS.counts.horizonUnknown);
});

test("stance gaps", () => {
  const found = stanceGapsOf(WORKS);
  expect(found.map((g) => `${g.code}:${g.axis}:${g.sign}:${g.observed}`)).toEqual(METRICS.stanceGaps.map((g) => `${g.code}:${g.axis}:${g.sign}:${g.observed}`));
});

test("life cycles: the first work and the modes of each window", () => {
  for (const [code, cycle] of Object.entries(METRICS.lifeCycle)) {
    const c = lifeCycleOf(WORKS, code);
    expect(c.first?.id ?? null, code).toBe(cycle.first?.id ?? null);
    expect(c.windows.map((w) => [w.start, w.end, w.n, w.modes]), code).toEqual(cycle.windows.map((w) => [w[0], w[1], w[2], w[3]]));
  }
});

test("groups: who is in them, their stance and their shares of each code", () => {
  for (const kind of ["traditions", "women", "movements"] as const) {
    const groups = groupsOf(WORKS, kind);
    expect(groups.map((g) => [g.id, g.works.length])).toEqual(METRICS.groups[kind].groups.map((g) => [g.id, g.n]));
    for (const g of groups) {
      const m = METRICS.groups[kind].groups.find((x) => x.id === g.id)!;
      for (const axis of ["society", "novum", "horizon"] as const) {
        expect(g.stance[axis]?.n ?? null, `${kind} ${g.id} ${axis}`).toBe(m.stance[axis]?.n ?? null);
        if (m.stance[axis]) close(g.stance[axis]!.mean, m.stance[axis]!.mean, `${kind} ${g.id} ${axis}`);
      }
      for (const [code, by] of Object.entries(METRICS.groups[kind].shares)) {
        const s = share(g.works, (w) => themesOf(w).has(code));
        expect(s.k, `${kind} ${g.id} ${code}`).toBe(by[g.id]![1]);
        close(s.share, by[g.id]![2], `${kind} ${g.id} ${code}`);
      }
    }
  }
});

test("the novum mix: each window's works, each group's share and its band, as the theme river wrote them", () => {
  const mix = mixOf(WORKS);
  expect(mix.windows.map((w) => [w[0], w[1], w[2], w[3]])).toEqual(METRICS.river.windows.map((w) => [w[0], w[1], w[2], w[3]]));
  for (const [g, shares] of Object.entries(METRICS.river.groups))
    shares.forEach((v, i) => {
      for (let k = 0; k < 3; k++) close(mix.groups[g]![i]![k]!, v[k]!, `${g} ${i} ${k}`);
    });
  for (const band of MIX) {
    const live = mix.bands.find((b) => b.g === band.g)!;
    band.hi.forEach((h, i) => close(live.hi[i]!, h, `${band.g} ${i}`));
  }
});

test("a woman among the authors by window: the river's works, those of them by a woman", () => {
  const rows = sharesByWindow(WORKS, (w) => !!w.woman);
  expect(rows.map((r) => r.n)).toEqual(METRICS.river.windows.map((w) => w[2]));
  METRICS.river.windows.forEach(([start, end], i) => expect(rows[i]!.k).toBe(WORKS.filter((w) => w.woman && w.year >= start && w.year < end).length));
});

test("each novum code's share by window, as the prevalence wrote it", () => {
  for (const codes of GROUP_CODES.values())
    for (const c of codes) {
      const live = codeSharesOf(WORKS, c);
      codeShares(c).forEach((v, i) => {
        for (let k = 0; k < 3; k++) close(live[i]![k]!, v[k]!, `${c} ${i} ${k}`);
      });
    }
});
