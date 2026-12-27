"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const next = {
  bigger: { title: "Okay. Walk to the corner and back", was: "Go outside", now: "5 min walk" },
  same: { title: "Then it stays. It's still a win", was: "Go outside", now: "Go outside" },
  done: { title: "You just do this now. Put it on the wall?", was: "Go outside", now: "a photo in the nest" },
} as const;

type Pick = keyof typeof next;

/** After two weeks of the same tick, the bird asks one honest question. */
export function Grow() {
  const [pick, setPick] = useState<Pick | null>(null);
  const n = pick && next[pick];

  return (
    <Screen label="proposed: two weeks of the same tick">
      <p className="min-h-[84px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {n ? n.title : "You've gone outside 14 days in a row. Is it still hard?"}
      </p>
      {n ? (
        <>
          <Row>
            <span>Before</span>
            <span>{n.was}</span>
          </Row>
          <Row strong>
            <span>From tomorrow</span>
            <span>{n.now}</span>
          </Row>
          <Button quiet onClick={() => setPick(null)}>
            Ask me again
          </Button>
        </>
      ) : (
        <div className="grid gap-2">
          <Button onClick={() => setPick("bigger")}>Not really. Make it bigger</Button>
          <Button quiet onClick={() => setPick("same")}>
            Yes, still hard
          </Button>
          <Button quiet onClick={() => setPick("done")}>
            I don&apos;t even think about it
          </Button>
        </div>
      )}
      <Small>No wrong answer. Nobody checks.</Small>
    </Screen>
  );
}
