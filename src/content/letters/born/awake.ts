export type Parent = { name: string; ahead: number };

export const you: Parent = { name: "You", ahead: 0 };
export const sam: Parent = { name: "Sam", ahead: 6 };

/** The hour where they are, when it's `hour` where you are. */
export function localHour(parent: Parent, hour: number): number {
  return (hour + parent.ahead) % 24;
}

/** Asleep from 11 at night to 8 in the morning, wherever they are. */
export function asleep(parent: Parent, hour: number): boolean {
  const h = localHour(parent, hour);
  return h >= 23 || h < 8;
}

/** Whoever's up gets the message. If nobody is, Pengu sleeps too. */
export function whoGets(hour: number): Parent[] {
  return [you, sam].filter((p) => !asleep(p, hour));
}

export function clock(hour: number): string {
  return `${hour % 12 === 0 ? 12 : hour % 12} ${hour < 12 ? "AM" : "PM"}`;
}
