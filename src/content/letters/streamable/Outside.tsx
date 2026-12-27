"use client";

import { useEffect, useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import { handover, STEADY } from "./signal";

/** Press it and pick up your phone. The switch waits for a steady picture. */
export function Outside() {
  const [seconds, setSeconds] = useState<number | null>(null);
  const step = seconds === null ? null : handover(seconds);

  useEffect(() => {
    if (seconds === null || seconds >= STEADY) return;
    const t = setTimeout(() => setSeconds((s) => (s === null ? s : s + 1)), 900);
    return () => clearTimeout(t);
  }, [seconds]);

  const out = step === "switched";
  return (
    <Screen label="proposed: from your desk to the street">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {step === null
          ? "You're at your desk"
          : out
            ? "You're outside. Nobody missed a second"
            : "Go on, we'll switch"}
      </p>
      <Photo label={out ? "Phone, the street" : "Desk, still on air"} className="h-28" />
      <div>
        <Row strong={!out}>
          <span>Desk</span>
          <span>{out ? "ready for later" : "on air"}</span>
        </Row>
        <Row strong={out}>
          <span>Phone</span>
          <span>
            {step === null
              ? "not sending"
              : step === "waiting"
                ? "waiting for it"
                : out
                  ? "on air"
                  : `steady for ${seconds}s`}
          </span>
        </Row>
      </div>
      <Button quiet={step !== null} onClick={() => setSeconds((s) => (s === null ? 0 : null))}>
        {step === null ? "I'm heading out" : out ? "Back to my desk" : "Never mind"}
      </Button>
      <Small>It needs {STEADY} steady seconds before viewers see it.</Small>
    </Screen>
  );
}
