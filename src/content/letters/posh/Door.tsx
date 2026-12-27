"use client";

import { useState } from "react";
import { Button, Mock, Row, Screen, Small } from "@/components/letter/lofi";

const reasons = [
  {
    says: "They don't know this event",
    title: "That's not your fault",
    body: "The door hasn't scanned anyone from Posh tonight.",
    next: "Money back, no questions",
    who: "Posh decides",
  },
  {
    says: "My code won't scan",
    title: "Try this one",
    body: "New code, made right now. Show them your name on the list too.",
    next: "If it fails again, money back",
    who: "Posh decides",
  },
  {
    says: "It's my clothes",
    title: "The page said no shorts",
    body: "It was there when you paid, so this one goes to the organizer.",
    next: "They answer by Sunday, 6 PM",
    who: "Organizer decides",
  },
  {
    says: "It's full",
    title: "They sold too many",
    body: "240 tickets for a room of 180. We can see that too.",
    next: "Money back, no questions",
    who: "Posh decides",
  },
];

/** On the ticket, only on the night: what happened, and who decides. */
export function Door() {
  const [at, setAt] = useState(0);
  const [sent, setSent] = useState(false);
  const r = reasons[at] ?? reasons[0]!;

  return (
    <>
      <Screen label="proposed: on the ticket, that night only">
        <div>
          <Small>Friday, 11:42 PM. You&apos;re at the venue</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
            They won&apos;t let me in
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {reasons.map((x, i) => (
            <button
              key={x.says}
              type="button"
              aria-pressed={i === at}
              onClick={() => {
                setAt(i);
                setSent(false);
              }}
              className={`min-h-12 rounded-[14px] border-[1.5px] px-4 text-left focus-visible:outline-2 focus-visible:outline-black ${i === at ? "border-[#111] font-bold" : "border-[#d0d0d0]"}`}
            >
              {x.says}
            </button>
          ))}
        </div>
      </Screen>
      <Screen label="what they hear back. example numbers">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {r.title}
        </p>
        <span>{r.body}</span>
        <div>
          <Row>
            <span>{r.next}</span>
          </Row>
          <Row>
            <span>{r.who}</span>
          </Row>
        </div>
        <Button disabled={sent} onClick={() => setSent(true)}>
          {sent ? "Sent at 11:42 PM" : "Send it"}
        </Button>
        <Mock quiet>Text the organizer</Mock>
        <Small>The time and place are saved, so nobody has to argue about it later.</Small>
      </Screen>
    </>
  );
}
