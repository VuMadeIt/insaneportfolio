import { describe, expect, it } from "vitest";
import { handover, says, stateOf } from "./signal";

describe("streamable: what viewers see", () => {
  it("turns a bitrate into one of three answers", () => {
    expect([8000, 1500, 1499, 300, 299, 0].map(stateOf)).toEqual([
      "good",
      "good",
      "low",
      "low",
      "gone",
      "gone",
    ]);
    expect(says[stateOf(0)].see).toBe("Clips Player");
  });

  it("only leaves the desk once the phone's been steady", () => {
    expect([0, 1, 4, 5, 9].map(handover)).toEqual([
      "waiting",
      "checking",
      "checking",
      "switched",
      "switched",
    ]);
  });
});
