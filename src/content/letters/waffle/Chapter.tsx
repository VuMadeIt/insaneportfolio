"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

/** Chapter two is waiting on somebody. Say who, and give you something to do. */
export function Chapter() {
  const [did, setDid] = useState<"nothing" | "nudged" | "ahead">("nothing");

  return (
    <Screen label="proposed: you finished chapter 1">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {did === "ahead" ? "Chapter 2, question 1" : "Jake has 3 questions left"}
      </p>
      {did === "ahead" ? (
        <>
          <p>What did you think of me the first time we met?</p>
          <Small>Jake sees your answer when he gets here.</Small>
          <Button quiet onClick={() => setDid("nothing")}>
            Back
          </Button>
        </>
      ) : (
        <>
          <Small>Chapter 2 opens for both of you when he&apos;s done.</Small>
          <Button disabled={did === "nudged"} onClick={() => setDid("nudged")}>
            {did === "nudged" ? "Sent. He'll see your answer" : "Send him one of my answers"}
          </Button>
          <Button quiet onClick={() => setDid("ahead")}>
            Start without him
          </Button>
        </>
      )}
    </Screen>
  );
}
