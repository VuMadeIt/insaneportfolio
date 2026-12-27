"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const times = [
  {
    at: "8:50",
    big: "Ten minutes left",
    rows: [
      ["1st, Torie", "8,402"],
      ["2nd, You", "8,059"],
      ["3rd, Sam", "7,583"],
    ],
    small: "Sam's phone hasn't checked in since 6. Sam gets a nudge now, not at 9.",
  },
  {
    at: "9:00",
    big: "Stop! Counting the last steps",
    rows: [
      ["Torie", "in"],
      ["You", "in"],
      ["Sam", "still counting"],
    ],
    small: "No winner yet. That's the fun part.",
  },
  {
    at: "9:10",
    big: "Sam takes it, by 31",
    rows: [
      ["1st, Sam", "8,433"],
      ["2nd, Torie", "8,402"],
      ["3rd, You", "8,059"],
    ],
    small: "Final means final. Steps that turn up later go on your own total.",
  },
];

/** The last twenty minutes of a race, one tap at a time. */
export function Finish() {
  const [at, setAt] = useState(0);
  const now = times[at] ?? times[0]!;

  return (
    <Screen label="proposed: tap through the finish">
      <div className="grid grid-cols-3 gap-2">
        {times.map((t, i) => (
          <Button key={t.at} quiet={i !== at} onClick={() => setAt(i)}>
            {t.at}
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {now.big}
      </p>
      <div>
        {now.rows.map(([who, what], i) => (
          <Row key={who} strong={at === 2 && i === 0}>
            <span>{who}</span>
            <span>{what}</span>
          </Row>
        ))}
      </div>
      <div className="min-h-[34px]">
        <Small>{now.small}</Small>
      </div>
    </Screen>
  );
}
