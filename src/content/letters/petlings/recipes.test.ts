import { expect, it } from "vitest";
import { family, merge, partners, start } from "./recipes";

it("merges in either order", () => {
  expect(merge("Cat", "Bunny")).toBe("Arctic Fox");
  expect(merge("Tiger", "Arctic Fox")).toBe("Snow Leopard");
  expect(merge("Bunny", "Chick")).toBeNull();
});

it("knows who can become a snow leopard", () => {
  expect([...family("Snow Leopard")].sort()).toEqual(["Arctic Fox", "Bunny", "Cat", "Snow Leopard", "Tiger"]);
});

it("only lights up useful partners", () => {
  const bunny = start[0]!;
  expect(partners(bunny, start, "Snow Leopard")).toEqual([2, 3, 5]);
  expect(partners(start[1]!, start, "Snow Leopard")).toEqual([]);
});

it("doesn't light up a merge that leads somewhere else", () => {
  const foxes = [
    { id: 1, name: "Arctic Fox" },
    { id: 2, name: "Arctic Fox" },
  ];
  expect(partners(foxes[0]!, foxes, "Snow Leopard")).toEqual([]);
});
