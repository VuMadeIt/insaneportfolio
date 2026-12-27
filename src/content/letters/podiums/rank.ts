export type Ranked = { name: string; score: number };
export type Range = { lo: number; hi: number; skipped: number[] };

/** The next thing to compare against: closest to the middle of what's left, and not one you skipped. */
export function nextRival({ lo, hi, skipped }: Range): number | null {
  const middle = (lo + hi - 1) / 2;
  let best: number | null = null;
  for (let i = lo; i < hi; i++) {
    if (skipped.includes(i)) continue;
    if (best === null || Math.abs(i - middle) < Math.abs(best - middle)) best = i;
  }
  return best;
}

/** Where it lands, with a score between its neighbours, so nothing else has to move. */
export function place(list: Ranked[], { lo, hi }: Range): { at: number; score: number } {
  const at = Math.ceil((lo + hi) / 2);
  const above = list[at - 1]?.score ?? 10;
  const below = list[at]?.score ?? 0;
  return { at, score: Math.round(((above + below) / 2) * 10) / 10 };
}
