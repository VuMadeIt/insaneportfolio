import { describe, expect, it } from "vitest";
import { lands, under } from "./timeline";

describe("palmier timeline", () => {
  it("knows which clip is on screen, edges included", () => {
    expect([0, 19.9, 20, 64, 65, 100].map(under)).toEqual([1, 1, 2, 3, 4, 4]);
  });

  it("only holds back an edit to the clip being watched", () => {
    expect(lands("read", 30)).toBe("now");
    expect(lands(4, 30)).toBe("now");
    expect(lands(2, 30)).toBe("after");
  });
});
