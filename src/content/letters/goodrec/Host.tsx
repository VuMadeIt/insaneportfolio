"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

/** Ten minutes before kickoff, with and without a host. */
export function Host() {
  const [step, setStep] = useState<"waiting" | "asked" | "running">("waiting");

  return (
    <Screen label="proposed: 10:20, you're at the field">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {step === "waiting"
          ? "Is Omar there yet?"
          : step === "asked"
            ? "Omar's not coming. Want to run it?"
            : "You're the host. Three things"}
      </p>
      {step === "waiting" ? (
        <>
          <Small>Your host, 212 games. Yellow bib.</Small>
          <Button>Yes, all good</Button>
          <Button quiet onClick={() => setStep("asked")}>
            Nobody&apos;s here
          </Button>
        </>
      ) : step === "asked" ? (
        <>
          <Small>Your next game&apos;s free. First to say yes gets it.</Small>
          <Button onClick={() => setStep("running")}>I&apos;ll do it</Button>
          <Button quiet onClick={() => setStep("waiting")}>
            Not me
          </Button>
        </>
      ) : (
        <>
          <div>
            <Row strong>
              <span>Teams</span>
              <span>picked, friends split up</span>
            </Row>
            <Row>
              <span>Keepers</span>
              <span>swap every 5 min</span>
            </Row>
            <Row>
              <span>Finish</span>
              <span>11:25, we&apos;ll buzz you</span>
            </Row>
          </div>
          <Button quiet onClick={() => setStep("waiting")}>
            Start over
          </Button>
        </>
      )}
    </Screen>
  );
}
