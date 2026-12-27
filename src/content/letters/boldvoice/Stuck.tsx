"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const heard = ["autority", "autority", "authority, nearly"];

/** Three tries, then it stops marking and lets your own ears decide. */
export function Stuck() {
  const [tries, setTries] = useState(1);
  const [end, setEnd] = useState<"tomorrow" | "right" | null>(null);
  const stop = tries >= heard.length;

  return (
    <Screen label="proposed: the third time you miss it">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {end === "tomorrow"
          ? "It's first up tomorrow"
          : end === "right"
            ? "Okay, we'll believe you"
            : stop
              ? "You've moved. Hear it?"
              : "Authority"}
      </p>
      <div>
        {heard.slice(0, tries).map((h, i) => (
          <Row key={i} strong={i === tries - 1}>
            <span>Take {i + 1}</span>
            <span>we heard &quot;{h}&quot;</span>
          </Row>
        ))}
      </div>
      {end ? (
        <>
          <p>
            {end === "tomorrow"
              ? "Mouths learn overnight. You're on to the next word."
              : "A coach will listen to take 3. If we got it wrong, we'll fix our side."}
          </p>
          <Button
            quiet
            onClick={() => {
              setTries(1);
              setEnd(null);
            }}
          >
            Start over
          </Button>
        </>
      ) : stop ? (
        <div className="grid gap-2">
          <Button onClick={() => setEnd("tomorrow")}>Leave it for tomorrow</Button>
          <Button quiet onClick={() => setEnd("right")}>
            I think I said it right
          </Button>
        </div>
      ) : (
        <>
          <p>Put your tongue between your teeth, and blow.</p>
          <Button onClick={() => setTries((t) => t + 1)}>Say it again</Button>
        </>
      )}
      <Small>{stop ? "No score after three. Just your takes, side by side." : "One tip at a time."}</Small>
    </Screen>
  );
}
