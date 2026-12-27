"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const goals = [
  "Drink water",
  "Brush teeth",
  "Wash my face",
  "Stretch",
  "Reply to mom",
  "Laundry",
  "Read 10 pages",
];
const sizes = { Good: 7, Okay: 4, Bad: 1 } as const;
type Mood = keyof typeof sizes;

/** The mood check already happens. This lets it change the list. */
export function Today() {
  const [mood, setMood] = useState<Mood>("Bad");
  const shown = goals.slice(0, sizes[mood]);
  const resting = goals.length - shown.length;

  return (
    <Screen label="proposed: how are you today?">
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(sizes) as Mood[]).map((m) => (
          <Button key={m} quiet={m !== mood} onClick={() => setMood(m)}>
            {m}
          </Button>
        ))}
      </div>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {mood === "Bad" ? "One thing. That's the day" : `${shown.length} things today`}
      </p>
      <div>
        {shown.map((g) => (
          <Row key={g} strong={mood === "Bad"}>
            <span>{g}</span>
          </Row>
        ))}
      </div>
      <Small>{resting > 0 ? `${resting} resting. They don't count as missed.` : "Everything's awake."}</Small>
    </Screen>
  );
}
