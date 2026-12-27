"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Pick = "home" | "trip" | null;

/** The city is something you set. The phone can only suggest. */
export function City() {
  const [pick, setPick] = useState<Pick>(null);
  const trip = pick === "trip";

  return (
    <Screen label="proposed: the phone asks, you decide">
      <div>
        <Small>{trip ? "Until Sunday, then back to Toronto" : "Your city"}</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {trip ? "Montreal" : "Toronto"}
        </p>
      </div>
      {pick === null ? (
        <div className="grid gap-2 rounded-[14px] bg-[#f1f1f1] p-3">
          <b>Your phone thinks you&apos;re in Montreal.</b>
          <Button onClick={() => setPick("home")}>No, keep Toronto</Button>
          <Button quiet onClick={() => setPick("trip")}>
            Yes, until Sunday
          </Button>
        </div>
      ) : (
        <>
          <div>
            {(trip
              ? ["Figure drawing, tonight", "Run club, Saturday", "Demo night, Saturday"]
              : ["Holiday social, tonight", "Reading night, Tuesday", "Ask me why, Tuesday"]
            ).map((e) => (
              <Row key={e}>
                <span>{e}</span>
              </Row>
            ))}
          </div>
          <Small>{trip ? "We'll switch back on our own." : "We won't ask again on this network."}</Small>
          <Button quiet onClick={() => setPick(null)}>
            Start again
          </Button>
        </>
      )}
    </Screen>
  );
}
