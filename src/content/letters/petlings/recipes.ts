/** Recipes and tiers from the Petlings beginner guide. Anything else on the same tier is a surprise. */
const recipes: Record<string, string> = {
  "Bunny+Cat": "Arctic Fox",
  "Cat+Cat": "Tiger",
  "Arctic Fox+Tiger": "Snow Leopard",
  "Arctic Fox+Arctic Fox": "Wolf",
  "Chick+Chick": "Duck",
};

const tiers: Record<string, number> = {
  Bunny: 1,
  Cat: 1,
  Chick: 1,
  "Arctic Fox": 2,
  Tiger: 2,
  Duck: 2,
  Wolf: 3,
  "Snow Leopard": 3,
};

export type Pet = { id: number; name: string };

export const start: readonly Pet[] = ["Bunny", "Chick", "Cat", "Cat", "Chick", "Cat"].map((name, id) => ({
  id,
  name,
}));

const key = (a: string, b: string) => [a, b].sort().join("+");

export function merge(a: string, b: string): string | null {
  return recipes[key(a, b)] ?? null;
}

export const tier = (name: string) => tiers[name] ?? 1;

/** Every pet that can still end up inside `goal`. */
export function family(goal: string): ReadonlySet<string> {
  const found = new Set([goal]);
  for (const name of found) {
    for (const [parents, child] of Object.entries(recipes)) {
      if (child === name) parents.split("+").forEach((p) => found.add(p));
    }
  }
  return found;
}

/** Pets on the farm the held one can meet without leaving the path to `goal`. */
export function partners(held: Pet, farm: readonly Pet[], goal: string): readonly number[] {
  const wanted = family(goal);
  return farm
    .filter((p) => {
      const child = p.id === held.id ? null : merge(p.name, held.name);
      return child !== null && wanted.has(child);
    })
    .map((p) => p.id);
}
