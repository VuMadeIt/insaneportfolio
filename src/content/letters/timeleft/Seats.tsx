"use client";

import { useState } from "react";
import { Screen, Small } from "@/components/letter/lofi";

const people = ["You", "Ana", "Theo", "Priya", "Sam", "Jo"];

/** Tap people out and watch the table fix itself while there's still time. */
export function Seats() {
  const [out, setOut] = useState<string[]>([]);
  const coming = people.length - out.length;
  const state =
    coming >= 4
      ? { big: `${coming} of you tonight`, small: "Four or more, so nothing changes." }
      : coming > 1
        ? {
            big: `Two tables became one. Now you're ${coming + 4}`,
            small: "Same time, same street. The new address is in the app.",
          }
        : {
            big: "Tonight's off. Stay home, it's on us",
            small: "Your ticket moves to next Wednesday. You found out at 3, not at the table.",
          };

  return (
    <Screen label="proposed: 3 pm. tap someone to drop them out">
      <Small>Wednesday, 7:00 pm</Small>
      <p className="min-h-[84px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {state.big}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {people.map((p) => {
          const gone = out.includes(p);
          return (
            <button
              key={p}
              type="button"
              disabled={p === "You"}
              aria-pressed={!gone}
              onClick={() => setOut(gone ? out.filter((o) => o !== p) : [...out, p])}
              className={`min-h-14 rounded-[12px] border ${gone ? "border-dashed border-[#bbb] text-[#666] line-through" : "border-[#111] bg-[#111] text-white"}`}
            >
              {p}
            </button>
          );
        })}
      </div>
      <Small>{state.small}</Small>
    </Screen>
  );
}
