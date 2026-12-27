import { describe, expect, it } from "vitest";
import { nextRival, place } from "./rank";

const list = [9, 8, 7, 6, 5].map((score) => ({ name: `s${score}`, score }));

describe("podiums ranker", () => {
  it("starts in the middle and moves to a neighbour when you skip", () => {
    expect(nextRival({ lo: 0, hi: 5, skipped: [] })).toBe(2);
    expect(nextRival({ lo: 0, hi: 5, skipped: [2] })).toBe(1);
  });

  it("stops when there's nothing left to ask", () => {
    expect(nextRival({ lo: 2, hi: 2, skipped: [] })).toBeNull();
    expect(nextRival({ lo: 2, hi: 3, skipped: [2] })).toBeNull();
  });

  it("finds the right place for every answer in at most three questions", () => {
    for (let target = 0; target <= list.length; target++) {
      let range = { lo: 0, hi: list.length, skipped: [] as number[] };
      let asked = 0;
      for (let rival = nextRival(range); rival !== null; rival = nextRival(range)) {
        range = target <= rival ? { ...range, hi: rival } : { ...range, lo: rival + 1 };
        asked++;
      }
      expect(place(list, range).at).toBe(target);
      expect(asked).toBeLessThanOrEqual(3);
    }
  });

  it("scores it between its neighbours", () => {
    expect(place(list, { lo: 1, hi: 1, skipped: [] })).toEqual({ at: 1, score: 8.5 });
    expect(place(list, { lo: 0, hi: 0, skipped: [] }).score).toBe(9.5);
  });
});
