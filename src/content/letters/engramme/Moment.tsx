"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const moments = {
  Cooking: {
    hint: "Last time you halved the salt",
    how: "on your kitchen screen, and it stays there",
    more: 'From your note on March 2: "way too salty"',
  },
  Travelling: {
    hint: "You parked on level 3, by the lift",
    how: "on your lock screen, when you walk back",
    more: "From a photo at 9:14 AM",
  },
  "With people": {
    hint: "One thing about Dana, when you're ready",
    how: "as one tap on the wrist, nothing on screen",
    more: "Dana's sister was moving to Halifax. You talked in October",
  },
} as const;

type Moment = keyof typeof moments;

/** Same memory system, three volumes. Around people it only taps you. */
export function Moment() {
  const [now, setNow] = useState<Moment>("Cooking");
  const [open, setOpen] = useState(false);
  const m = moments[now];

  return (
    <Screen label="proposed: pick what you're doing">
      <div className="grid gap-2">
        {(Object.keys(moments) as Moment[]).map((k) => (
          <Button
            key={k}
            quiet={k !== now}
            onClick={() => {
              setNow(k);
              setOpen(false);
            }}
          >
            {k}
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {m.hint}
      </p>
      <p>{open ? m.more : `Shows up ${m.how}.`}</p>
      <Button onClick={() => setOpen((o) => !o)}>{open ? "Close" : "Tell me more"}</Button>
      <Row>
        <span>Ignore it twice</span>
        <span>it stops</span>
      </Row>
      <Small>One hint at a time. If it isn&apos;t sure, it stays quiet.</Small>
    </Screen>
  );
}
