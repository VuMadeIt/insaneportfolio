"use client";

import { useState } from "react";
import { Row, Screen, Small } from "@/components/letter/lofi";

/** Tap the number, see the sum. */
export function Score() {
  const [open, setOpen] = useState(true);

  return (
    <Screen label="proposed: tap your score">
      <Small>Steps today</Small>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="min-h-14 text-left"
      >
        <span className="text-[44px] font-bold leading-none tracking-[-0.03em]">8,428</span>
        <span className="ml-2 underline">{open ? "close" : "why?"}</span>
      </button>
      {open ? (
        <div>
          <Row>
            <span>You walked</span>
            <span>9,428</span>
          </Row>
          <Row>
            <span>Josh, baseball bat</span>
            <span>-1,500</span>
          </Row>
          <Row>
            <span>Your boost</span>
            <span>+500</span>
          </Row>
          <Row strong>
            <span>In this game</span>
            <span>8,428</span>
          </Row>
          <Row>
            <span>Raffi&apos;s banana</span>
            <span>lands at 7 pm</span>
          </Row>
        </div>
      ) : null}
      <Small>Checked with Apple Health 2 minutes ago.</Small>
    </Screen>
  );
}
