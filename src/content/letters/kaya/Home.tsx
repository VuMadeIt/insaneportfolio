"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const places = [
  {
    at: "Gym",
    big: "New set on the cave wall",
    rows: ["Your project comes down Friday", "Log a climb", "Who's here"],
  },
  {
    at: "Crag",
    big: "Slingshot, 4 minutes that way",
    rows: ["Your list for today", "Saved beta", "Way back to the car"],
  },
  {
    at: "Couch",
    big: "Three friends got out today",
    rows: ["Watch their videos", "Your pyramid", "Plan a trip"],
  },
];

/** The same app, three first screens. */
export function Home() {
  const [at, setAt] = useState(0);
  const place = places[at] ?? places[0]!;

  return (
    <Screen label="proposed: open the app at">
      <div className="grid grid-cols-3 gap-2">
        {places.map((p, i) => (
          <Button key={p.at} quiet={i !== at} onClick={() => setAt(i)}>
            {p.at}
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {place.big}
      </p>
      <div>
        {place.rows.map((r, i) => (
          <Row key={r} strong={i === 0}>
            <span>{r}</span>
          </Row>
        ))}
      </div>
      <Small>Everything else is one tap away, where it always was.</Small>
    </Screen>
  );
}
