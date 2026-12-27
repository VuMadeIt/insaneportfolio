"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Goal = "clear" | "american";

const sounds = [
  { sound: "uh", clear: "fine", american: "fine" },
  { sound: "th", clear: "fix this one", american: "fix this one" },
  { sound: "AW", clear: "that's your accent", american: "work on it" },
  { sound: "R", clear: "fine", american: "fine" },
] as const;

/** Same recording, two goals. Only one of them minds your accent. */
export function Goal() {
  const [goal, setGoal] = useState<Goal>("clear");
  const work = sounds.filter((s) => s[goal] === "fix this one" || s[goal] === "work on it").length;

  return (
    <Screen label="proposed: you said 'authority'">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {goal === "clear" ? "They'll get it. One sound to fix" : `${work} sounds to go`}
      </p>
      <div className="grid gap-2">
        <Button quiet={goal !== "clear"} onClick={() => setGoal("clear")}>
          I want to be understood
        </Button>
        <Button quiet={goal !== "american"} onClick={() => setGoal("american")}>
          I want to sound American
        </Button>
      </div>
      <div>
        {sounds.map((s) => (
          <Row key={s.sound} strong={s[goal] === "fix this one" || s[goal] === "work on it"}>
            <span>{s.sound}</span>
            <span>{s[goal]}</span>
          </Row>
        ))}
      </div>
      <Small>You pick this once, and change it whenever you like.</Small>
    </Screen>
  );
}
