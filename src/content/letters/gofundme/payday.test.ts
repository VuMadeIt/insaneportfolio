import { expect, it } from "vitest";
import { say, startBy } from "./payday";

it("skips new year's day and the weekend", () => {
  expect(startBy("2027-01-08", 5)).toBe("2026-12-31");
});

it("counts back five plain business days", () => {
  expect(startBy("2027-01-15", 5)).toBe("2027-01-08");
});

it("treats a sunday bill as due the friday before", () => {
  expect(startBy("2027-01-31", 5)).toBe("2027-01-22");
});

it("says dates plainly", () => {
  expect(say("2026-12-31")).toBe("Thu, Dec 31");
});
