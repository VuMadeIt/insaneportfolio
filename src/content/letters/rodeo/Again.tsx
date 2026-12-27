"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const hints = ["It's on the flyer", "They say it out loud", "It's in the comments"];

/** A save that shows its doubts, and takes a hint. */
export function Again() {
  const [hint, setHint] = useState<number | null>(null);
  const found = hint !== null;

  return (
    <Screen label="proposed: right after you save a reel">
      <Photo label={found ? "found at 0:14" : "the reel you saved"} className="h-24" />
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {found ? "Got it. Thursday, 8 pm" : "Got the place. Not sure when"}
      </p>
      <div>
        <Row strong>
          <span>Jazz in the back room</span>
          <span>sure</span>
        </Row>
        <Row strong={found}>
          <span>{found ? "Thu Jan 14, 8 pm" : "Thursday?"}</span>
          <span>{found ? "sure" : "a guess"}</span>
        </Row>
      </div>
      {found ? (
        <Button quiet onClick={() => setHint(null)}>
          Start over
        </Button>
      ) : (
        <div className="grid gap-2">
          <Small>Where should it look?</Small>
          {hints.map((h, i) => (
            <Button key={h} quiet onClick={() => setHint(i)}>
              {h}
            </Button>
          ))}
        </div>
      )}
    </Screen>
  );
}
