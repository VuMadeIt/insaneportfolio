"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Step = "closed" | "open" | "filled" | "looked";

/** Closing the lid asks one question, so a peek doesn't count as a refill. */
export function Lid() {
  const [step, setStep] = useState<Step>("closed");
  const level = step === "filled" ? "full" : "about a fifth";

  return (
    <Screen label="proposed: open the lid, then close it">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {step === "closed"
          ? "Waiting at the sink"
          : step === "open"
            ? "Did you fill me up?"
            : step === "filled"
              ? "Thanks. Back to the kitchen"
              : "Okay. Still nearly empty"}
      </p>
      <Row strong>
        <span>Water</span>
        <span>{level}</span>
      </Row>
      {step === "closed" ? (
        <Button onClick={() => setStep("open")}>Open and close the lid</Button>
      ) : step === "open" ? (
        <div className="grid gap-2">
          <Button onClick={() => setStep("filled")}>Yes</Button>
          <Button quiet onClick={() => setStep("looked")}>
            Just looking
          </Button>
        </div>
      ) : (
        <Button quiet onClick={() => setStep("closed")}>
          Start over
        </Button>
      )}
      <Small>Matic says it out loud too, so you can answer with wet hands.</Small>
    </Screen>
  );
}
