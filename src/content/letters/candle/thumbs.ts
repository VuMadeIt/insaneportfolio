export type Spot = { x: number; y: number };

/** Where their thumb is, in percent of the pad. */
export const theirs: Spot = { x: 70, y: 38 };
export const start: Spot = { x: 24, y: 76 };

/** Close enough to count. Thumbs are wide, and so are the gaps between two phones. */
export const enough = 85;

export function closeness(a: Spot, b: Spot = theirs): number {
  const away = Math.hypot(a.x - b.x, a.y - b.y);
  return Math.max(0, Math.round(100 - away));
}

export function isKiss(a: Spot): boolean {
  return closeness(a) >= enough;
}

export function nudge(a: Spot, key: string): Spot {
  const step = 6;
  const dx = key === "ArrowRight" ? step : key === "ArrowLeft" ? -step : 0;
  const dy = key === "ArrowDown" ? step : key === "ArrowUp" ? -step : 0;
  const keep = (n: number) => Math.min(92, Math.max(8, n));
  return { x: keep(a.x + dx), y: keep(a.y + dy) };
}
