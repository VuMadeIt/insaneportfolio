"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const needs = [
  { name: "A tank of gas", cost: 35, had: 3, of: 6 },
  { name: "A night near the hospital", cost: 90, had: 1, of: 4 },
  { name: "A week of groceries", cost: 120, had: 0, of: 2 },
] as const;

/** Small, named needs next to the big total. */
export function Tank() {
  const [pick, setPick] = useState<number | null>(null);
  const need = pick === null ? null : needs[pick];

  return (
    <Screen label="proposed: on the fundraiser, under the total">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {need ? `$${need.cost} is ${need.name.toLowerCase()}` : "What would help this week"}
      </p>
      {needs.map((n, i) => (
        <Row key={n.name} strong={i === pick}>
          <span>{n.name}</span>
          <span>
            {n.had + (i === pick ? 1 : 0)} of {n.of}
          </span>
        </Row>
      ))}
      <div className="grid grid-cols-3 gap-2">
        {needs.map((n, i) => (
          <Button key={n.name} quiet={i !== pick} onClick={() => setPick(i === pick ? null : i)}>
            ${n.cost}
          </Button>
        ))}
      </div>
      <Small>It&apos;s still one pot. The family can spend it on whatever comes up.</Small>
    </Screen>
  );
}
