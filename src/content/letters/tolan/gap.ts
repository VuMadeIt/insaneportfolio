/** What a friend would say, given how long you've been gone. Minutes in, words out. */
export function hello(minutes: number): string {
  if (minutes < 15) return "Back already? Go on, you were saying.";
  if (minutes < 60 * 8) return "How did the interview go?";
  if (minutes < 60 * 24 * 2) return "Morning. Did you sleep any better?";
  return "It's been a few days. No need to catch me up unless you want to.";
}

export function ago(minutes: number): string {
  if (minutes < 60) return `${minutes} minutes`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)} hours`;
  return `${Math.round(minutes / 60 / 24)} days`;
}

export const gaps = [5, 360, 960, 5760];
