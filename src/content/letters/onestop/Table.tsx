"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const people = ["nia, picks the spot", "jae, moved in august", "ana", "ana's roommate, also new", "you"];

/** 47 replies become one table of five, then a second one. */
export function Table() {
  const [going, setGoing] = useState(false);
  const seats = going ? 5 : 4;

  return (
    <Screen label="proposed: a table, not a thread">
      <Small>Cheap dinner, Thursday 7:30</Small>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {going ? "This table's full. You're in" : "One seat left"}
      </p>
      <div>
        {people.slice(0, seats).map((p) => (
          <Row key={p} strong={p === "you"}>
            <span>{p}</span>
          </Row>
        ))}
      </div>
      <Button quiet={going} onClick={() => setGoing(!going)}>
        {going ? "Give my seat back" : "Take the seat"}
      </Button>
      <Small>
        {going
          ? "The next person who says they're in starts table two, and picks the spot."
          : "Five at most, somewhere public. Nia can say no to anyone."}
      </Small>
    </Screen>
  );
}
