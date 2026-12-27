"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const things = ["Canvas", "Daily photo", "Questions", "Thumb kiss", "Games"];

/** Pick the two things you do every day. They stay on top through every update. */
export function Home() {
  const [ours, setOurs] = useState(["Canvas", "Questions"]);
  const [updated, setUpdated] = useState(false);
  const rest = things.filter((t) => !ours.includes(t));
  const below = updated ? ["New: Quizzes", ...[...rest].reverse()] : rest;

  return (
    <Screen label="proposed: your two, then ours">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {updated ? "We moved things. Not these two." : "What do you two do every day?"}
      </p>
      <div>
        {ours.map((t) => (
          <Row key={t} strong>
            <span>{t}</span>
            <span>stays here</span>
          </Row>
        ))}
        {below.map((t) => (
          <Row key={t}>
            <span>{t}</span>
            {t.startsWith("New") ? (
              <span>added</span>
            ) : (
              <button
                type="button"
                aria-label={`Put ${t} on top`}
                className="-my-2 min-h-11 underline"
                onClick={() => setOurs((o) => [...o.slice(1), t])}
              >
                Put on top
              </button>
            )}
          </Row>
        ))}
      </div>
      <Button quiet={updated} onClick={() => setUpdated((u) => !u)}>
        {updated ? "Go back" : "Ship a redesign"}
      </Button>
      <Small>Starts with the two you already open most.</Small>
    </Screen>
  );
}
