"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const facts = ["Lost the job", "Rent is due", "The amount"] as const;

/** You choose who asks and what they can say. They do the asking. */
export function Handoff() {
  const [okay, setOkay] = useState<readonly string[]>(["Rent is due"]);
  const [sent, setSent] = useState(false);

  return (
    <Screen label="proposed: hand the asking to a friend">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {sent ? "Dana's got it. You can put your phone down" : "Dana can ask for you"}
      </p>
      {sent ? (
        <>
          <Row strong>
            <span>Dana can mention</span>
            <span className="text-right">
              {okay.length ? okay.join(", ").toLowerCase() : "only that you need a hand"}
            </span>
          </Row>
          <Row>
            <span>You&apos;ll hear from us</span>
            <span>once a day</span>
          </Row>
          <Button quiet onClick={() => setSent(false)}>
            Change what Dana can say
          </Button>
        </>
      ) : (
        <>
          <p>What&apos;s okay to mention?</p>
          <div className="grid gap-2">
            {facts.map((f) => {
              const on = okay.includes(f);
              return (
                <Button
                  key={f}
                  quiet={!on}
                  onClick={() => setOkay((o) => (on ? o.filter((x) => x !== f) : [...o, f]))}
                >
                  {on ? `${f}: okay` : `${f}: keep private`}
                </Button>
              );
            })}
          </div>
          <Button onClick={() => setSent(true)}>Ask Dana</Button>
        </>
      )}
      <Small>Dana gets the link, a short message to edit, and five people to start with.</Small>
    </Screen>
  );
}
