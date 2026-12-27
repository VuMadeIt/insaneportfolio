"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const people = 23;
const photos = 560;
const lengths = [15, 30, 60];

/** Pick a length. Half a second a photo, and nobody gets left out. */
export function Recap() {
  const [length, setLength] = useState(30);
  const used = length * 2;
  const each = Math.floor(used / people);

  return (
    <Screen label="proposed: the morning after">
      <div className="grid grid-cols-3 gap-2">
        {lengths.map((l) => (
          <Button key={l} quiet={l !== length} onClick={() => setLength(l)}>
            {l}s
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        Every guest&apos;s in it at least {each === 1 ? "once" : each === 2 ? "twice" : `${each} times`}
      </p>
      <div>
        <Row>
          <span>Photos in the film</span>
          <span>{photos}</span>
        </Row>
        <Row>
          <span>In the recap</span>
          <span>{used}</span>
        </Row>
        <Row>
          <span>Order</span>
          <span>as it happened</span>
        </Row>
      </div>
      <Small>
        {length === 15
          ? "Good for a story."
          : length === 30
            ? "Good for the group chat."
            : "Good for your parents."}
      </Small>
    </Screen>
  );
}
