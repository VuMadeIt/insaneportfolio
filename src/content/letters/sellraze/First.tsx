"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const steps = [
  {
    title: "Point it at something you'd sell",
    button: "Take a photo",
    photo: "camera, pointed at some headphones",
  },
  { title: "Those go for about $210", button: "Write the listing", photo: "headphones, front" },
  {
    title: "Done. Want to post it?",
    button: "See plans, from $44.99 a year",
    photo: "headphones, front, with title and details",
  },
] as const;

/** Value first. The questions wait until they'd help, and the price comes before the last tap. */
export function First() {
  const [i, setI] = useState(0);
  const s = steps[i] ?? steps[0];
  const last = i === steps.length - 1;

  return (
    <Screen label="proposed: the first minute">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {s.title}
      </p>
      <Photo label={s.photo} className="h-28" />
      <Row>
        <span>Looking up prices</span>
        <span>free</span>
      </Row>
      <Row>
        <span>Posting it for you</span>
        <span>needs a plan</span>
      </Row>
      <Button disabled={last} onClick={() => setI((n) => n + 1)}>
        {s.button}
      </Button>
      <Button quiet disabled={i === 0} onClick={() => setI(0)}>
        {last ? "Save it for later" : "Start over"}
      </Button>
      <Small>No questions yet. It asks what you sell after your first listing.</Small>
    </Screen>
  );
}
