"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

const moves = ["Start", "The reach", "Top"];
const sizes = [
  {
    you: "5'2\"",
    clips: [
      { who: "5'1\", sent it", does: "left foot high before she pulls", secs: 6 },
      { who: "5'3\", 4th try", does: "uses the small crimp in between", secs: 5 },
      { who: "5'2\", sent it", does: "heel on, then rocks over", secs: 8 },
    ],
  },
  {
    you: "5'11\"",
    clips: [
      { who: "6'0\", sent it", does: "sits low, hips to the wall", secs: 4 },
      { who: "5'10\", flash", does: "skips the crimp, goes straight up", secs: 3 },
      { who: "6'1\", sent it", does: "just presses it out", secs: 6 },
    ],
  },
];

/** Six seconds of someone your size doing the move you're stuck on. */
export function Beta() {
  const [size, setSize] = useState(0);
  const [move, setMove] = useState(1);
  const clip = (sizes[size] ?? sizes[0]!).clips[move]!;

  return (
    <Screen label="proposed: the move you're stuck on">
      <div className="grid grid-cols-2 gap-2">
        {sizes.map((s, i) => (
          <Button key={s.you} quiet={i !== size} onClick={() => setSize(i)}>
            I&apos;m {s.you}
          </Button>
        ))}
      </div>
      <Photo label={`${clip.secs} seconds, on a loop`} className="h-32" />
      <div aria-live="polite">
        <Small>{clip.who}</Small>
        <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">{clip.does}</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {moves.map((m, i) => (
          <Button key={m} quiet={i !== move} onClick={() => setMove(i)}>
            {m.replace("The r", "R")}
          </Button>
        ))}
      </div>
      <Small>Saved with the guide. Works with no signal.</Small>
    </Screen>
  );
}
