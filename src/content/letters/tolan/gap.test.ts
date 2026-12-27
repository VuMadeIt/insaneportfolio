import { describe, expect, it } from "vitest";
import { ago, gaps, hello } from "./gap";

describe("tolan: how long it's been", () => {
  it("says something different at each gap", () => {
    expect(new Set(gaps.map(hello)).size).toBe(gaps.length);
  });

  it("only treats a real gap as a gap", () => {
    expect(hello(14)).toContain("already");
    expect(hello(15)).not.toContain("already");
    expect(gaps.map(ago)).toEqual(["5 minutes", "6 hours", "16 hours", "4 days"]);
  });
});
