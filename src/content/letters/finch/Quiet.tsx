"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

const gifts = ["A blanket", "A worm", "A bad drawing"];

/** A buddy's gone quiet. Leave something that doesn't ask for anything. */
export function Quiet() {
  const [left, setLeft] = useState<string[]>([]);
  const [back, setBack] = useState(false);

  return (
    <Screen label="proposed: sam hasn't been around">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {back ? "Hi Sam. Somebody's been here" : "Leave something in Sam's nest?"}
      </p>
      {back ? (
        <>
          <Photo label={left.map((g) => g.toLowerCase()).join(", ")} className="h-28" />
          <p>From you. Nothing to catch up on.</p>
          <Button
            quiet
            onClick={() => {
              setLeft([]);
              setBack(false);
            }}
          >
            Start over
          </Button>
        </>
      ) : (
        <>
          <div className="grid gap-2">
            {gifts.map((g) => (
              <Button
                key={g}
                quiet={!left.includes(g)}
                onClick={() => setLeft((l) => (l.includes(g) ? l.filter((x) => x !== g) : [...l, g]))}
              >
                {g}
              </Button>
            ))}
          </div>
          <Button disabled={left.length === 0} onClick={() => setBack(true)}>
            See what Sam sees
          </Button>
        </>
      )}
      <Small>
        {back
          ? "No streak, no list of what they missed."
          : "Sam doesn't get a notification. It's just there."}
      </Small>
    </Screen>
  );
}
