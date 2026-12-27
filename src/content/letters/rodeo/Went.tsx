"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const answers = [
  { name: "Better", line: "Mia went. It's better than the video." },
  { name: "Same", line: "Mia went. It's what the video says." },
  { name: "Worse", line: "Mia went. The video's doing a lot of work." },
];

/** One question the morning after, and what a friend sees because of it. */
export function Went() {
  const [at, setAt] = useState(0);

  return (
    <Screen label="proposed: the morning after">
      <Small>Dumplings, last night</Small>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Was it as good as the video?</p>
      <div className="grid grid-cols-3 gap-2">
        {answers.map((a, i) => (
          <Button key={a.name} quiet={i !== at} onClick={() => setAt(i)}>
            {a.name}
          </Button>
        ))}
      </div>
      <div className="rounded-[12px] bg-[#eee] p-3" aria-live="polite">
        <Small>When Kai saves the same place</Small>
        <p>{(answers[at] ?? answers[0]!).line}</p>
      </div>
    </Screen>
  );
}
