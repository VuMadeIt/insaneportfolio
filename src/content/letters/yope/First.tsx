"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

/** Make the room first. Then one invite that shows what's waiting. */
export function First() {
  const [step, setStep] = useState<"room" | "who" | "sent">("room");

  return (
    <Screen label="proposed: the first two minutes">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {step === "room"
          ? "Here's your room"
          : step === "who"
            ? "Who'd you show it to first?"
            : "What Zoe gets"}
      </p>
      {step === "room" ? (
        <>
          <Photo label="Your room, with your cat in it" className="h-28" />
          <Button onClick={() => setStep("who")}>Show somebody</Button>
        </>
      ) : step === "who" ? (
        <>
          <div>
            <Row>
              <span>Zoe</span>
              <span>your best friend</span>
            </Row>
            <Row>
              <span>Kyle</span>
              <span>already on Yope</span>
            </Row>
          </div>
          <Button onClick={() => setStep("sent")}>Zoe</Button>
          <Button quiet onClick={() => setStep("room")}>
            Nobody yet
          </Button>
        </>
      ) : (
        <>
          <Photo label="Your room. A chair with her name on it" className="h-28" />
          <p>I saved you a chair.</p>
          <Button quiet onClick={() => setStep("room")}>
            Start over
          </Button>
        </>
      )}
      <Small>One is enough. You can skip it, too.</Small>
    </Screen>
  );
}
