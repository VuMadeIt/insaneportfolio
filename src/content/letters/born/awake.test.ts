import { describe, expect, it } from "vitest";
import { asleep, clock, localHour, sam, whoGets, you } from "./awake";

const names = (hour: number) => whoGets(hour).map((p) => p.name);

describe("born: who's up", () => {
  it("wraps the time difference past midnight", () => {
    expect(localHour(sam, 20)).toBe(2);
    expect([0, 12, 23].map(clock)).toEqual(["12 AM", "12 PM", "11 PM"]);
  });

  it("sleeps from 11 to 8", () => {
    expect([22, 23, 0, 7, 8].map((h) => asleep(you, h))).toEqual([false, true, true, true, false]);
  });

  it("sends it to whoever's awake, and to nobody if both are asleep", () => {
    expect(names(12)).toEqual(["You", "Sam"]);
    expect(names(20)).toEqual(["You"]);
    expect(names(4)).toEqual(["Sam"]);
    expect(names(0)).toEqual([]);
  });
});
