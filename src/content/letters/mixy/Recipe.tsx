"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

/** A mix is two songs and four numbers. Send those. */
export function Recipe() {
  const [has, setHas] = useState(true);
  const [mine, setMine] = useState(false);

  return (
    <>
      <Screen label="proposed: what gets sent">
        <Small>Mom&apos;s ballad, over a drill beat</Small>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">No audio in here</p>
        <div>
          <Row>
            <span>Vocal starts</span>
            <span>1:04</span>
          </Row>
          <Row>
            <span>Beat starts</span>
            <span>0:32</span>
          </Row>
          <Row>
            <span>Vocal</span>
            <span>1 lower, a touch early</span>
          </Row>
          <Row>
            <span>Mixed by</span>
            <span>lucas</span>
          </Row>
        </div>
        <Small>Both artists are named on it.</Small>
      </Screen>
      <Screen label="your friend's phone">
        <div className="grid grid-cols-2 gap-2">
          <Button quiet={!has} onClick={() => setHas(true)}>
            Has both
          </Button>
          <Button
            quiet={has}
            onClick={() => {
              setHas(false);
              setMine(false);
            }}
          >
            Has one
          </Button>
        </div>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {mine ? "Your turn. Swap a song" : has ? "Same mix, from your copies" : "You have the vocal"}
        </p>
        <Button onClick={() => setMine(!mine)}>
          {mine ? "Back" : has ? "Make your version" : "Put it on a beat you have"}
        </Button>
        <Small>
          {mine
            ? 'It\'ll say "after lucas" on it.'
            : has
              ? "Nothing was uploaded."
              : "Or add the missing song."}
        </Small>
      </Screen>
    </>
  );
}
