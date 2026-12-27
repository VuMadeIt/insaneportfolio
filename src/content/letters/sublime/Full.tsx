"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const LIMIT = 50;

/** The free plan stops new saves. It never hides old ones. */
export function Full() {
  const [cards, setCards] = useState(LIMIT);
  const full = cards >= LIMIT;

  return (
    <Screen label="proposed: the free plan is full">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {full ? "You're full. Everything here is still yours" : `Room for ${LIMIT - cards} more`}
      </p>
      <Row strong>
        <span>Cards</span>
        <span>
          {cards} of {LIMIT}
        </span>
      </Row>
      <Row>
        <span>Read, search, export</span>
        <span>always</span>
      </Row>
      <Button disabled={full} onClick={() => setCards((c) => c + 1)}>
        Save something new
      </Button>
      <Button quiet disabled={cards === 0} onClick={() => setCards((c) => Math.max(0, c - 5))}>
        Let go of 5 old ones
      </Button>
      <Button quiet disabled>
        Go unlimited, $75 a year
      </Button>
      <Small>You&apos;d hear about this at 40 cards, not at 50.</Small>
    </Screen>
  );
}
