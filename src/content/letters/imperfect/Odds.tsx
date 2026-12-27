"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const stages = [
  { title: "Under two hours is on", range: "1:57 to 2:00", note: "Every hard session's in the bank." },
  {
    title: "Still on. Two quiet weeks is normal",
    range: "1:58 to 2:01",
    note: "Nothing to make up. Sunday's long run matters most.",
  },
  {
    title: "It's a coin flip now",
    range: "1:59 to 2:04",
    note: "Two tempo runs before April would tip it back.",
  },
  {
    title: "I'd aim for 2:05, or a race in June",
    range: "2:03 to 2:08",
    note: "Same training. A finish you'll enjoy, or more time.",
  },
] as const;

/** Each eased session moves the honest range, and the coach says when to talk about it. */
export function Odds() {
  const [eased, setEased] = useState(0);
  const s = stages[Math.min(stages.length - 1, Math.floor(eased / 2))] ?? stages[0];

  return (
    <Screen label="proposed: half marathon under 2:00, 8 weeks out">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {s.title}
      </p>
      <Row strong>
        <span>Likely finish</span>
        <span>{s.range}</span>
      </Row>
      <Row>
        <span>Hard sessions swapped for easy</span>
        <span>{eased}</span>
      </Row>
      <p>{s.note}</p>
      <div className="grid grid-cols-2 gap-2">
        <Button disabled={eased === 6} onClick={() => setEased((n) => n + 1)}>
          Rough night
        </Button>
        <Button quiet disabled={eased === 0} onClick={() => setEased((n) => n - 1)}>
          Undo
        </Button>
      </div>
      <Small>Example times. The real range would come from your own runs.</Small>
    </Screen>
  );
}
