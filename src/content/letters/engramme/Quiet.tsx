"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const rules = {
  "Bring it up": { title: "Sam can come up on their own", example: '"Sam\'s birthday is Friday"' },
  "Only if I ask": {
    title: "Sam won't come up unless you ask",
    example: "nothing, until you search for Sam",
  },
  Forget: {
    title: "Everything about Sam goes in 30 days",
    example: "nothing. You can undo until January 26",
  },
} as const;

type Rule = keyof typeof rules;

/** The middle setting is the point: kept, but never volunteered. */
export function Quiet() {
  const [rule, setRule] = useState<Rule>("Bring it up");
  const r = rules[rule];

  return (
    <Screen label="proposed: someone you'd rather not be reminded of">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {r.title}
      </p>
      <Row strong>
        <span>Sam</span>
        <span>214 memories</span>
      </Row>
      <div className="grid gap-2">
        {(Object.keys(rules) as Rule[]).map((k) => (
          <Button key={k} quiet={k !== rule} onClick={() => setRule(k)}>
            {k}
          </Button>
        ))}
      </div>
      <p>You&apos;d see: {r.example}</p>
      <Small>Works for a person, a place or a stretch of time.</Small>
    </Screen>
  );
}
