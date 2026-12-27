const DAY = 86_400_000;

/** US bank holidays the demo dates can touch. */
const holidays = new Set(["2027-01-01", "2027-01-18"]);

const iso = (d: Date) => d.toISOString().slice(0, 10);

export function isBusinessDay(d: Date) {
  const day = d.getUTCDay();
  return day !== 0 && day !== 6 && !holidays.has(iso(d));
}

/** Last business day to start a transfer so `days` full business days fit before the bill is due. */
export function startBy(due: string, days: number) {
  let d = new Date(`${due}T00:00:00Z`);
  let left = days;
  while (left > 0) {
    if (isBusinessDay(d)) left -= 1;
    d = new Date(d.getTime() - DAY);
  }
  while (!isBusinessDay(d)) d = new Date(d.getTime() - DAY);
  return iso(d);
}

export function say(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
