"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Say = "keep" | "voice" | "down" | null;

const after: Record<"keep" | "voice" | "down", { title: string; note: string; page: string }> = {
  keep: {
    title: "It's yours now",
    note: "From here on you get your share of every listen.",
    page: "Claimed by the writer",
  },
  voice: {
    title: "Who's wrong?",
    note: "Pick a character and say how you hear them. New listeners get the new one.",
    page: "Voices picked by the writer",
  },
  down: {
    title: "It's gone",
    note: "Taken down today. It won't come back on its own.",
    page: "Not here anymore",
  },
};

/** The writer's side of a story that readers already press play on. */
export function Claim() {
  const [say, setSay] = useState<Say>(null);

  return (
    <>
      <Screen label="proposed: to the writer. answer for her">
        <Small>About The Lighthouse Keeper&apos;s Son</Small>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {say ? after[say].title : "312 people heard your story this week"}
        </p>
        {say ? (
          <>
            <span>{after[say].note}</span>
            <Button quiet onClick={() => setSay(null)}>
              Go back
            </Button>
          </>
        ) : (
          <>
            <span>You shared it under CC BY, so we gave it voices. Hear chapter one first.</span>
            <Button onClick={() => setSay("keep")}>I love it, it&apos;s mine</Button>
            <Button quiet onClick={() => setSay("voice")}>
              He doesn&apos;t sound like that
            </Button>
            <Button quiet onClick={() => setSay("down")}>
              Please take it down
            </Button>
          </>
        )}
      </Screen>
      <Screen label="what readers see on the book">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
          The Lighthouse Keeper&apos;s Son
        </p>
        <div>
          <Row strong>
            <span>{say ? after[say].page : "The writer hasn't heard this yet"}</span>
          </Row>
          <Row>
            <span>{say === "down" ? "Read the original" : "31 parts, full cast"}</span>
          </Row>
        </div>
        <Small>{say ? "Changes when she answers." : "Know her? Send her chapter one."}</Small>
      </Screen>
    </>
  );
}
