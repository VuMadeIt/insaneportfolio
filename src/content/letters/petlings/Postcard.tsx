"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Answer = "asked" | "yes" | "later";

/** New places knock first. The farm stays as small as you like it. */
export function Postcard() {
  const [answer, setAnswer] = useState<Answer>("asked");
  const places = answer === "yes" ? "Farm, Sea, Space" : "Farm, Sea";

  return (
    <Screen label="proposed: a postcard, not a new button">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {answer === "asked"
          ? "The Space Farm says hi. Want to visit?"
          : answer === "yes"
            ? "Space is open"
            : "Okay. It'll stay in your mailbox"}
      </p>
      <Row strong>
        <span>On your farm</span>
        <span>{places}</span>
      </Row>
      <Row>
        <span>In your mailbox</span>
        <span>{answer === "yes" ? "nothing" : "Space Farm"}</span>
      </Row>
      {answer === "asked" ? (
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={() => setAnswer("yes")}>Let&apos;s go</Button>
          <Button quiet onClick={() => setAnswer("later")}>
            Not now
          </Button>
        </div>
      ) : (
        <Button quiet onClick={() => setAnswer(answer === "yes" ? "later" : "yes")}>
          {answer === "yes" ? "Put it back in the mailbox" : "Open the postcard"}
        </Button>
      )}
      <Small>No red dots and no timer. Putting it away keeps everything you&apos;ve earned.</Small>
    </Screen>
  );
}
