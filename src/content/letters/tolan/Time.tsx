"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";
import { ago, gaps, hello } from "./gap";

/** Same friend, same news. The first line depends on how long you've been gone. */
export function Time() {
  const [gap, setGap] = useState(360);

  return (
    <Screen label="proposed: how long were you gone?">
      <p className="min-h-[84px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {hello(gap)}
      </p>
      <Small>Last time: you had an interview at 3.</Small>
      <div className="grid grid-cols-2 gap-2">
        {gaps.map((g) => (
          <Button key={g} quiet={g !== gap} onClick={() => setGap(g)}>
            {ago(g)}
          </Button>
        ))}
      </div>
      <Small>It never counts the days at you.</Small>
    </Screen>
  );
}
