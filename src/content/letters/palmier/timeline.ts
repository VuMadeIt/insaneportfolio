export type Clip = { id: number; from: number; to: number };

export const clips: Clip[] = [
  { id: 1, from: 0, to: 20 },
  { id: 2, from: 20, to: 45 },
  { id: 3, from: 45, to: 65 },
  { id: 4, from: 65, to: 100 },
];

/** Which clip is on screen right now. */
export function under(playhead: number): number {
  return clips.find((c) => playhead >= c.from && playhead < c.to)?.id ?? clips.length;
}

/** Only an edit to the clip you're watching has to wait. Everything else can land while it plays. */
export function lands(edit: number | "read", playhead: number): "now" | "after" {
  return edit !== "read" && edit === under(playhead) ? "after" : "now";
}
