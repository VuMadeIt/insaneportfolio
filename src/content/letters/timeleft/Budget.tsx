"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const levels = [
  { sign: "$", range: "$20 to $35", was: ["Noodles", "Tacos", "Pizza"] },
  { sign: "$$", range: "$35 to $60", was: ["Italian", "Thai", "Bistro"] },
  { sign: "$$$", range: "$60 to $100", was: ["Seafood", "Steak", "Tasting menu"] },
];

/** What a dollar sign costs, before you pick one. */
export function Budget() {
  const [at, setAt] = useState(0);
  const level = levels[at] ?? levels[0]!;

  return (
    <Screen label="proposed: when you book">
      <div className="grid grid-cols-3 gap-2">
        {levels.map((l, i) => (
          <Button key={l.sign} quiet={i !== at} onClick={() => setAt(i)}>
            {l.sign}
          </Button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">{level.range}</p>
        <Small>A main, a drink, tax and tip, in Toronto</Small>
      </div>
      <div>
        {level.was.map((w) => (
          <Row key={w}>
            <span>{w}</span>
            <span>last month</span>
          </Row>
        ))}
      </div>
      <Small>If we book you above this, you can cancel free until you sit down.</Small>
    </Screen>
  );
}
