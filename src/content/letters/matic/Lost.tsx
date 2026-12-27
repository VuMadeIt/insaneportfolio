"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const why = {
  same: {
    button: "Plain hallway",
    title: "This hallway all looks the same to me",
    ask: "Put anything here. A shoe works.",
    photo: "hallway, with a spot marked",
  },
  dark: {
    button: "Lights off",
    title: "I can't see much in here",
    ask: "Turn a light on, or I'll try again in the morning.",
    photo: "hallway, very dark",
  },
} as const;

type Why = keyof typeof why;

/** The help article's two fixes, said by the robot, where it's stuck. */
export function Lost() {
  const [reason, setReason] = useState<Why>("same");
  const [fixed, setFixed] = useState(false);
  const w = why[reason];

  return (
    <Screen label="proposed: matic's lost in the hallway">
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(why) as Why[]).map((k) => (
          <Button
            key={k}
            quiet={k !== reason}
            onClick={() => {
              setReason(k);
              setFixed(false);
            }}
          >
            {why[k].button}
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {fixed ? "Oh, I'm by the bathroom. Thanks" : w.title}
      </p>
      {!fixed && <Photo label={w.photo} className="h-24" />}
      <p>{fixed ? "Carrying on from where I stopped." : w.ask}</p>
      <Row>
        <span>Left to clean</span>
        <span>hallway, bedroom</span>
      </Row>
      <Button quiet={fixed} onClick={() => setFixed((f) => !f)}>
        {fixed ? "Get lost again" : reason === "same" ? "I put a shoe down" : "Light's on"}
      </Button>
      <Small>If it happens twice in one spot, it offers to send the recording.</Small>
    </Screen>
  );
}
