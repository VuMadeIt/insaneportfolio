"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const days = [
  { day: "Tue", was: "Intervals, 5 mi", now: "Easy run, 30 min", why: "You said the baby was up all night" },
  { day: "Thu", was: "Legs", now: "Moved to Wednesday", why: "Your flight was at 7 AM" },
  {
    day: "Sun",
    was: "Long run, 9 mi",
    now: "Long run, 9 mi",
    why: "Nothing changed. You ran it in the rain",
  },
] as const;

/** What was planned, what happened, and why. In your words. */
export function Diary() {
  const [open, setOpen] = useState(0);
  const d = days[open] ?? days[0];

  return (
    <Screen label="proposed: last week, as it went">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {d.why}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {days.map((x, i) => (
          <Button key={x.day} quiet={i !== open} onClick={() => setOpen(i)}>
            {x.day}
          </Button>
        ))}
      </div>
      <Row>
        <span>Planned</span>
        <span>{d.was}</span>
      </Row>
      <Row strong>
        <span>Happened</span>
        <span>{d.now}</span>
      </Row>
      <Small>On race day you get the whole thing: every week, including the messy ones.</Small>
    </Screen>
  );
}
