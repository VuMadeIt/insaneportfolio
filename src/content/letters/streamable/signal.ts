export type State = "good" | "low" | "gone";

export const LOW = 1500;
export const GONE = 300;

export function stateOf(kbps: number): State {
  return kbps < GONE ? "gone" : kbps < LOW ? "low" : "good";
}

/** The one thing worth saying, and the one thing worth pressing. */
export const says: Record<State, { title: string; see: string; next: string }> = {
  good: { title: "They see you", see: "IRL Cam 1", next: "Show be right back" },
  low: { title: "They see you, blurry", see: "IRL Cam 1, low quality", next: "Switch to clips now" },
  gone: { title: "They see your clips", see: "Clips Player", next: "Stay on clips when I'm back" },
};

/** Seconds of steady picture before a scene is safe to switch to. */
export const STEADY = 5;

export function handover(steadyFor: number): "waiting" | "checking" | "switched" {
  return steadyFor <= 0 ? "waiting" : steadyFor < STEADY ? "checking" : "switched";
}
