"use client";

import { useState } from "react";
import { Mock, Row, Screen, Small, Stepper } from "@/components/letter/lofi";

const maya = { from: 17, to: 25 };

/** A friend answers the link with two dates and finds the overlap without the app. */
export function Overlap() {
  const [from, setFrom] = useState(22);
  const [to, setTo] = useState(28);
  const start = Math.max(from, maya.from);
  const end = Math.min(to, maya.to);
  const days = end - start + 1;

  return (
    <>
      <Screen label="proposed: a friend answers. change the days">
        <div>
          <Small>Maya sent you her plans</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
            Toronto, Nov 17 to 25
          </p>
        </div>
        <b>When are you there?</b>
        <Stepper
          label="I get in"
          value={`Nov ${from}`}
          onLess={() => setFrom(Math.max(10, from - 1))}
          onMore={() => setFrom(Math.min(to, from + 1))}
        />
        <Stepper
          label="I leave"
          value={`Nov ${to}`}
          onLess={() => setTo(Math.max(from, to - 1))}
          onMore={() => setTo(Math.min(30, to + 1))}
        />
        <Small>No app, no account. Only Maya sees this.</Small>
      </Screen>
      <Screen label="and gets something back right away">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {days > 0 ? `You overlap for ${days} day${days === 1 ? "" : "s"}` : "You just miss each other"}
        </p>
        {days > 0 ? (
          <div>
            <Row>
              <span>Both in Toronto</span>
              <span>{days === 1 ? `Nov ${start}` : `Nov ${start} to ${end}`}</span>
            </Row>
            {start <= 23 && end >= 23 && (
              <Row>
                <span>Maya already has a plan</span>
                <span>Bagels, Nov 23</span>
              </Row>
            )}
          </div>
        ) : (
          <span>
            {from > maya.to
              ? `By ${from - maya.to} day${from - maya.to === 1 ? "" : "s"}. She leaves on the 25th.`
              : `By ${maya.from - to} day${maya.from - to === 1 ? "" : "s"}. She gets in on the 17th.`}
          </span>
        )}
        <Mock>{days > 0 ? "Text Maya" : "Tell Maya anyway"}</Mock>
        <Mock quiet>Tell me next time</Mock>
        <Small>This second button is where Mozi asks for an account.</Small>
      </Screen>
    </>
  );
}
