"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const levels = ["New", "Casual", "Played", "Serious"];
const signed = [3, 7, 4, 1];
const says = [
  "You won't be the only new one",
  "This is your game",
  "You'll be one of the better ones",
  "Probably too easy for you",
];

/** What "all levels" means today, for you. */
export function Level() {
  const [me, setMe] = useState(1);

  return (
    <Screen label="proposed: pick your level">
      <div className="grid grid-cols-2 gap-2">
        {levels.map((l, i) => (
          <Button key={l} quiet={i !== me} onClick={() => setMe(i)}>
            {l}
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {says[me]}
      </p>
      <div className="grid gap-2">
        {levels.map((l, i) => (
          <div key={l} className="grid grid-cols-[64px_1fr_24px] items-center gap-2">
            <Small>{l}</Small>
            <span
              className={`h-4 rounded-full ${i === me ? "bg-[#111]" : "bg-[#ccc]"}`}
              style={{ width: `${(signed[i] ?? 0) * 14}%` }}
            />
            <Small>{signed[i]}</Small>
          </div>
        ))}
      </div>
      <Small>15 signed up. After each game, one question: too easy, right, too hard?</Small>
    </Screen>
  );
}
