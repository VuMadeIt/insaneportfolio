"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const heard = [
  { name: "Tomas", met: "He opened the door in chapter 1", since: "you're in chapter 6" },
  { name: "Wren's aunt", met: "She sold the boat in chapter 2", since: "she's been gone for four" },
  { name: "Nobody you know yet", met: "First time you've heard him", since: "keep listening" },
];

/** A cast is only good if you can tell who's who with your phone in your pocket. */
export function Who() {
  const [n, setN] = useState(0);
  const now = heard[n % heard.length] ?? heard[0]!;

  return (
    <Screen label="proposed: tap your headphones twice">
      <Small>Paused. A voice says</Small>
      <div aria-live="polite">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">{now.name}</p>
      </div>
      <div>
        <Row>
          <span>{now.met}</span>
        </Row>
        <Row>
          <span>{now.since}</span>
        </Row>
      </div>
      <Button onClick={() => setN(n + 1)}>Who&apos;s that?</Button>
      <Small>Only what you&apos;ve already heard. Never what&apos;s coming.</Small>
    </Screen>
  );
}
