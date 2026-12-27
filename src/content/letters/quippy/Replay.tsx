"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const tries = [
  { you: "Cool. I've never been.", heard: "That could be the end of it.", nina: "Yeah, it's nice." },
  {
    you: "Oh nice. Why Lisbon?",
    heard: "You want to know more.",
    nina: "My grandmother's there. I go every spring.",
  },
  {
    you: "You lit up when you said that.",
    heard: "You noticed me.",
    nina: "Did I? Okay, so, there's this tiny kitchen...",
  },
];

/** One line at a time: what she heard, then another go. */
export function Replay() {
  const [at, setAt] = useState(0);
  const line = tries[at] ?? tries[0]!;

  return (
    <Screen label="proposed: say it another way">
      <Small>First Date, one line from it</Small>
      <div className="grid gap-2">
        <span className="max-w-[85%] rounded-[14px] bg-[#ececec] px-3 py-2">
          I just got back from Lisbon!
        </span>
        <span className="ml-auto max-w-[85%] rounded-[14px] bg-[#111] px-3 py-2 text-white">{line.you}</span>
        <span className="max-w-[85%] rounded-[14px] bg-[#ececec] px-3 py-2">{line.nina}</span>
      </div>
      <div aria-live="polite">
        <Small>What Nina heard</Small>
        <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">{line.heard}</p>
      </div>
      <Button onClick={() => setAt((at + 1) % tries.length)}>
        {at === 0 ? "Ask about it" : at === 1 ? "Say what you noticed" : "Back to what I said"}
      </Button>
      <Small>No score. The difference is in how she answers.</Small>
    </Screen>
  );
}
