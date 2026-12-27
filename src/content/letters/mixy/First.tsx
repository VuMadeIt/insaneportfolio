"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Step = "pick" | "play" | "more";

/** The price comes after the first good one, not before it. */
export function First() {
  const [step, setStep] = useState<Step>("pick");

  return (
    <Screen label="proposed: the first one's free">
      <div aria-live="polite">
        <Small>
          {step === "pick" ? "First mix" : step === "play" ? "Playing, all of it" : "Mix number two"}
        </Small>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
          {step === "pick"
            ? "Pick two songs"
            : step === "play"
              ? "Mom's ballad, over a drill beat"
              : "You've made one. Want to keep going?"}
        </p>
      </div>
      {step === "pick" && (
        <>
          <div>
            <Row>
              <span>Vocal</span>
              <span>mom&apos;s ballad</span>
            </Row>
            <Row>
              <span>Beat</span>
              <span>that drill one</span>
            </Row>
          </div>
          <Button onClick={() => setStep("play")}>Mix them</Button>
        </>
      )}
      {step === "play" && (
        <>
          <span>It&apos;s saved. You can share it now.</span>
          <Button onClick={() => setStep("more")}>Make another</Button>
        </>
      )}
      {step === "more" && (
        <>
          <span>Pro is for making more. The one you made stays, and so does playing it.</span>
          <Button>See the price</Button>
          <Button quiet onClick={() => setStep("pick")}>
            Not now
          </Button>
        </>
      )}
    </Screen>
  );
}
