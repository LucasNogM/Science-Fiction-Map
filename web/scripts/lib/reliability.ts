// Agreement statistics for double coding (docs/protocol.md, section 12).

/** Cohen's kappa for two coders' yes/no judgements. null when chance agreement is total. */
export function cohensKappa(a: boolean[], b: boolean[]): number | null {
  if (a.length !== b.length || a.length === 0) throw new Error("kappa needs two equal, non-empty lists");
  const n = a.length;
  const observed = a.filter((value, i) => value === b[i]).length / n;
  const pa = a.filter(Boolean).length / n;
  const pb = b.filter(Boolean).length / n;
  const expected = pa * pb + (1 - pa) * (1 - pb);
  return expected === 1 ? null : (observed - expected) / (1 - expected);
}

/** Cohen's kappa for two coders' categorical judgements. */
export function cohensKappaNominal(a: string[], b: string[]): number | null {
  if (a.length !== b.length || a.length === 0) throw new Error("kappa needs two equal, non-empty lists");
  const n = a.length;
  const observed = a.filter((value, i) => value === b[i]).length / n;
  const categories = new Set([...a, ...b]);
  let expected = 0;
  for (const c of categories) {
    expected += (a.filter((v) => v === c).length / n) * (b.filter((v) => v === c).length / n);
  }
  return expected === 1 ? null : (observed - expected) / (1 - expected);
}

/**
 * Krippendorff's alpha with the ordinal metric, for two coders and no missing values.
 * null when the data has no variation at all.
 */
export function krippendorffAlphaOrdinal(a: number[], b: number[]): number | null {
  if (a.length !== b.length || a.length === 0) throw new Error("alpha needs two equal, non-empty lists");
  const values = [...new Set([...a, ...b])].sort((x, y) => x - y);
  const index = new Map(values.map((value, i) => [value, i]));
  const size = values.length;
  const coincidence = Array.from({ length: size }, () => new Array<number>(size).fill(0));
  a.forEach((value, i) => {
    const x = index.get(value)!;
    const y = index.get(b[i]!)!;
    coincidence[x]![y]! += 1;
    coincidence[y]![x]! += 1;
  });
  const marginals = coincidence.map((row) => row.reduce((sum, v) => sum + v, 0));
  const n = marginals.reduce((sum, v) => sum + v, 0);

  const delta2 = (c: number, k: number): number => {
    if (c === k) return 0;
    const [lo, hi] = c < k ? [c, k] : [k, c];
    let sum = 0;
    for (let g = lo; g <= hi; g++) sum += marginals[g]!;
    return (sum - (marginals[lo]! + marginals[hi]!) / 2) ** 2;
  };

  let disagreement = 0;
  let expected = 0;
  for (let c = 0; c < size; c++) {
    for (let k = 0; k < size; k++) {
      const d = delta2(c, k);
      disagreement += coincidence[c]![k]! * d;
      expected += marginals[c]! * marginals[k]! * d;
    }
  }
  if (expected === 0) return null;
  return 1 - ((n - 1) * disagreement) / expected;
}

export type KappaVerdict = "keep" | "revise" | "redefine";

/** Thresholds of docs/protocol.md, section 12. */
export function kappaVerdict(kappa: number): KappaVerdict {
  if (kappa >= 0.6) return "keep";
  if (kappa >= 0.4) return "revise";
  return "redefine";
}

export type AlphaVerdict = "reliable" | "tentative" | "insufficient";

export function alphaVerdict(alpha: number): AlphaVerdict {
  if (alpha >= 0.8) return "reliable";
  if (alpha >= 0.667) return "tentative";
  return "insufficient";
}
