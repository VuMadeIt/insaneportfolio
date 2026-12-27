import { describe, expect, it } from "vitest";
import { closeness, isKiss, nudge, start, theirs } from "./thumbs";

describe("candle: thumb kiss", () => {
  it("is 100 on top of each other, and not a kiss from the start", () => {
    expect(closeness(theirs)).toBe(100);
    expect(isKiss(start)).toBe(false);
  });

  it("counts a near miss", () => {
    expect(isKiss({ x: theirs.x + 10, y: theirs.y })).toBe(true);
    expect(isKiss({ x: theirs.x + 20, y: theirs.y })).toBe(false);
  });

  it("can be reached with arrow keys, and stays on the pad", () => {
    let at = start;
    for (const key of [...Array(7).fill("ArrowRight"), ...Array(6).fill("ArrowUp")]) at = nudge(at, key);
    expect(isKiss(at)).toBe(true);
    expect(nudge({ x: 92, y: 92 }, "ArrowRight").x).toBe(92);
  });
});
