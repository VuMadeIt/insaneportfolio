"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

type Step = "map" | "why" | "in";

/** The map first. The number only when it does something for you. */
export function Door() {
  const [step, setStep] = useState<Step>("map");

  return (
    <>
      <Screen label="proposed: the first minute, no account">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
          You&apos;ve been to 9 cities
        </p>
        <Photo label="your map, from your photos" className="h-32" />
        <div>
          <Row>
            <span>Places</span>
            <span>214</span>
          </Row>
          <Row>
            <span>Kept on</span>
            <span>this phone</span>
          </Row>
        </div>
        <Button disabled={step !== "map"} onClick={() => setStep("why")}>
          See where Maya&apos;s been
        </Button>
      </Screen>
      <Screen
        label={step === "map" ? "nothing asked yet. tap see where maya's been" : "now there's a reason"}
      >
        <div aria-live="polite">
          <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
            {step === "map"
              ? "No number needed so far"
              : step === "why"
                ? "Maya needs a way to know it's you"
                : "Asked Maya. Your map is still yours"}
          </p>
        </div>
        {step === "why" && (
          <>
            <div>
              <Row>
                <span>Used for</span>
                <span>signing in, friends</span>
              </Row>
              <Row>
                <span>Who can find you</span>
                <span>people who have it</span>
              </Row>
            </div>
            <Button onClick={() => setStep("in")}>Add my number</Button>
            <Button quiet onClick={() => setStep("map")}>
              Keep it to myself
            </Button>
            <Small>Code didn&apos;t come? Get a call instead.</Small>
          </>
        )}
        {step === "in" && (
          <Button quiet onClick={() => setStep("map")}>
            Start over
          </Button>
        )}
      </Screen>
    </>
  );
}
