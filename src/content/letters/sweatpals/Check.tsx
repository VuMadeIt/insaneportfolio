"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const checks = [
  { wrong: "It's called Tuesday Run, but it's on a Monday", fix: "Move it to Tuesday" },
  { wrong: "It's free, but it says no refunds", fix: "Hide the refund line" },
  { wrong: 'The text still says "add if your venue has this"', fix: "Delete that bit" },
];

/** Three real slips, caught before anyone turns up on the wrong day. */
export function Check() {
  const [fixed, setFixed] = useState<number[]>([]);
  const left = checks.length - fixed.length;

  return (
    <Screen label="proposed: before a host publishes">
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {left ? `${left} ${left === 1 ? "thing" : "things"} to look at` : "Looks good"}
      </p>
      <div className="grid gap-3">
        {checks.map((c, i) => {
          const done = fixed.includes(i);
          return (
            <div key={c.fix} className="grid gap-2 rounded-[12px] border border-[#bbb] p-3">
              <p className={done ? "text-[#666] line-through" : ""}>{c.wrong}</p>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => setFixed(done ? fixed.filter((f) => f !== i) : [...fixed, i])}
                className="min-h-11 justify-self-start font-bold underline"
              >
                {done ? "Undo" : c.fix}
              </button>
            </div>
          );
        })}
      </div>
      <Button quiet={left > 0}>{left ? "Publish anyway" : "Publish"}</Button>
      <Small>It asks. It never blocks.</Small>
    </Screen>
  );
}
