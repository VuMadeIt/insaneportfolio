"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const games = [
  { at: "10:30", mins: 55, price: 18.99 },
  { at: "12:00", mins: 85, price: 22.99 },
  { at: "12:30", mins: 85, price: 22.99 },
  { at: "2:00", mins: 55, price: 18.99 },
];
const hourly = (g: (typeof games)[number]) => (g.price / g.mins) * 60;

/** Real games from one Sunday, with the length on the card. */
export function List() {
  const [byValue, setByValue] = useState(false);
  const shown = byValue ? [...games].sort((a, b) => hourly(a) - hourly(b)) : games;

  return (
    <Screen label="proposed: how long, on the card">
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Central Tech, Sunday</p>
      <div className="grid grid-cols-2 gap-2">
        <Button quiet={byValue} onClick={() => setByValue(false)}>
          By time
        </Button>
        <Button quiet={!byValue} onClick={() => setByValue(true)}>
          Most play
        </Button>
      </div>
      <div className="grid gap-2" aria-live="polite">
        {shown.map((g) => (
          <div
            key={g.at}
            className="flex items-center justify-between rounded-[12px] border border-[#bbb] px-3 py-2"
          >
            <div>
              <p className="font-bold">
                {g.at}, {g.mins} min
              </p>
              <Small>8v8, all levels</Small>
            </div>
            <div className="text-right">
              <p className="font-bold">${g.price}</p>
              <Small>${hourly(g).toFixed(0)} an hour</Small>
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
