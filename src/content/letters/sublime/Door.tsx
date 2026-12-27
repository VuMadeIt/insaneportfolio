"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const doors = {
  Shut: { title: "Only you can see this", sees: "you" },
  Ajar: { title: "You and the people you send it to", sees: "you, Noor, Eli" },
  Open: { title: "Anyone can wander in", sees: "everyone on sublime" },
} as const;

type Door = keyof typeof doors;

/** New collections start shut, on every plan. */
export function Door() {
  const [door, setDoor] = useState<Door>("Shut");
  const d = doors[door];

  return (
    <Screen label="proposed: a new collection, on the free plan">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {d.title}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(doors) as Door[]).map((k) => (
          <Button key={k} quiet={k !== door} onClick={() => setDoor(k)}>
            {k}
          </Button>
        ))}
      </div>
      <Row strong>
        <span>half-formed video ideas</span>
        <span>12</span>
      </Row>
      <Row>
        <span>Who sees it</span>
        <span>{d.sees}</span>
      </Row>
      <Small>Your first three collections can be shut for free.</Small>
    </Screen>
  );
}
