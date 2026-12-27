"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const options = {
  Tue: { title: "Noor's resting. Run this one alone", you: "Intervals, 5 mi", noor: "Rest" },
  Thu: { title: "Not this one. It's hills for Noor, easy for you", you: "Easy, 4 mi", noor: "Hills, 5 mi" },
  Sun: { title: "Sunday. The first 5 miles together", you: "Long run, 9 mi", noor: "Easy, 5 mi" },
} as const;

type Day = keyof typeof options;

/** Two plans, one run that works for both. */
export function Together() {
  const [day, setDay] = useState<Day>("Thu");
  const [asked, setAsked] = useState(false);
  const o = options[day];

  return (
    <Screen label="proposed: is there a run we could do together?">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {asked ? "Asked Noor. Sunday, 9 AM" : o.title}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(options) as Day[]).map((k) => (
          <Button
            key={k}
            quiet={k !== day}
            onClick={() => {
              setDay(k);
              setAsked(false);
            }}
          >
            {k}
          </Button>
        ))}
      </div>
      <Row>
        <span>You</span>
        <span>{o.you}</span>
      </Row>
      <Row>
        <span>Noor</span>
        <span>{o.noor}</span>
      </Row>
      <Button disabled={day !== "Sun"} quiet={asked} onClick={() => setAsked((a) => !a)}>
        {asked ? "Never mind" : "Ask Noor"}
      </Button>
      <Small>Noor can answer without opening the app, over WhatsApp or iMessage.</Small>
    </Screen>
  );
}
