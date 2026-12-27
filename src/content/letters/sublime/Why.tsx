"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const reasons = ["The color", "The first line", "It made me jealous"] as const;

/** One tap when you save, so the card can tell you why later. */
export function Why() {
  const [why, setWhy] = useState<string | null>(null);
  const [later, setLater] = useState(false);

  return (
    <Screen label="proposed: right after you save something">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {later
          ? why
            ? `You saved this for: ${why.toLowerCase()}`
            : "You saved this in December"
          : "What made you go whoa?"}
      </p>
      <Photo label="a sign outside a restaurant" className="h-28" />
      {later ? (
        <>
          <Row>
            <span>Same reason, other cards</span>
            <span>{why ? "6" : "can't tell"}</span>
          </Row>
          <Button
            quiet
            onClick={() => {
              setLater(false);
              setWhy(null);
            }}
          >
            Start over
          </Button>
        </>
      ) : (
        <>
          <div className="grid gap-2">
            {reasons.map((r) => (
              <Button key={r} quiet={r !== why} onClick={() => setWhy(r === why ? null : r)}>
                {r}
              </Button>
            ))}
          </div>
          <Button onClick={() => setLater(true)}>{why ? "See it in March" : "Skip, see it in March"}</Button>
        </>
      )}
      <Small>Or type your own. Skipping is always fine, it&apos;s saved already.</Small>
    </Screen>
  );
}
