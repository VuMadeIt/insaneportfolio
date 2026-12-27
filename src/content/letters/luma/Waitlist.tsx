"use client";

import { useState } from "react";
import { Button, Mock, Row, Screen, Small } from "@/components/letter/lofi";

const limits = [
  { label: "The night before", until: "10:00 PM tonight" },
  { label: "2 hours before", until: "7:15 AM" },
  { label: "30 minutes before", until: "8:45 AM" },
];

/** A waitlist that ends when the guest says it does. */
export function Waitlist() {
  const [at, setAt] = useState(1);
  const [joined, setJoined] = useState(false);
  const limit = limits[at] ?? limits[1]!;

  return (
    <>
      <Screen label="proposed: say how late you'd still come">
        <div>
          <Small>Shut Up &amp; Code, tomorrow 9:15 AM</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
            {joined ? `You'll know by ${limit.until}` : "You'd be 3rd in line"}
          </p>
        </div>
        {joined ? (
          <>
            <div>
              <Row strong>
                <span>Your place</span>
                <span>3rd</span>
              </Row>
              <Row>
                <span>If a spot opens</span>
                <span>held 20 min</span>
              </Row>
              <Row>
                <span>After {limit.until}</span>
                <span>you&apos;re off the list</span>
              </Row>
            </div>
            <Button quiet onClick={() => setJoined(false)}>
              Change it
            </Button>
          </>
        ) : (
          <>
            <b>Until when would you still say yes?</b>
            <div className="grid gap-2" role="group" aria-label="Latest time to hear back">
              {limits.map((l, i) => (
                <button
                  key={l.label}
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => setAt(i)}
                  className={`min-h-11 rounded-[12px] border-[1.5px] px-3 text-left ${i === at ? "border-[#111] font-bold" : "border-[#d0d0d0]"}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <Button onClick={() => setJoined(true)}>Join waitlist</Button>
          </>
        )}
      </Screen>
      <Screen label="if no spot opens">
        <div>
          <Small>{limit.until}</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">No spot this time</p>
        </div>
        <span>You&apos;re off the list. The same group has another one with room:</span>
        <div>
          <Row strong>
            <span>Shut Up &amp; Code, downtown</span>
          </Row>
          <Row>
            <span>Sunday, 10:00 AM</span>
            <span>6 spots</span>
          </Row>
        </div>
        <Mock>Take a spot</Mock>
        <Small>Picked from the host&apos;s own calendar, so it can&apos;t go out of date.</Small>
      </Screen>
    </>
  );
}
