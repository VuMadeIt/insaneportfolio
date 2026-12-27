"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const plans = {
  Standard: { price: "$149", line: "Every lesson and every drill. AI Chat has a daily limit." },
  Super: { price: "$199", line: "The same lessons, plus AI Chat with no limit." },
} as const;

type Plan = keyof typeof plans;

/** The date and the amount, before the button. */
export function Trial() {
  const [plan, setPlan] = useState<Plan>("Standard");
  const [on, setOn] = useState(false);
  const p = plans[plan];

  return (
    <Screen label="proposed: before the free week">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {on ? "You're in. We'll remind you on day 5" : `Free for 7 days, then ${p.price} for the year`}
      </p>
      {!on && (
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(plans) as Plan[]).map((name) => (
            <Button key={name} quiet={name !== plan} onClick={() => setPlan(name)}>
              {name}
            </Button>
          ))}
        </div>
      )}
      <p>{p.line}</p>
      <div>
        <Row>
          <span>Today</span>
          <span>$0</span>
        </Row>
        <Row>
          <span>Day 5</span>
          <span>a reminder, with a cancel link</span>
        </Row>
        <Row strong>
          <span>Day 7</span>
          <span>{p.price}</span>
        </Row>
      </div>
      <Button quiet={on} onClick={() => setOn((o) => !o)}>
        {on ? "Go back" : "Start the free week"}
      </Button>
      <Small>Cancel before day 7 and you pay nothing.</Small>
    </Screen>
  );
}
