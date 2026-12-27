"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

/** The lender finishes the handoff. The renter only has to turn up. */
export function Handoff() {
  const [step, setStep] = useState<"door" | "paid" | "left">("door");

  return (
    <Screen label="proposed: the lender's phone, at the door">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {step === "door"
          ? "Ask Maya for her number"
          : step === "paid"
            ? "Done. $59 is on its way"
            : "You'll be paid tonight at 9"}
      </p>
      {step === "door" ? (
        <>
          <Small>It&apos;s on her screen. Tap the one she says.</Small>
          <div className="grid grid-cols-3 gap-2">
            {[27, 48, 93].map((n) => (
              <Button key={n} quiet onClick={() => n === 48 && setStep("paid")}>
                {n}
              </Button>
            ))}
          </div>
          <Small>(She says 48.)</Small>
          <Button onClick={() => setStep("left")}>She already left with it</Button>
        </>
      ) : (
        <>
          <p>
            {step === "paid"
              ? "Nobody has to remember to confirm anything."
              : "We've asked Maya if she has it. If she says nothing by 9, that counts as a yes."}
          </p>
          <Button quiet onClick={() => setStep("door")}>
            Start over
          </Button>
        </>
      )}
    </Screen>
  );
}
