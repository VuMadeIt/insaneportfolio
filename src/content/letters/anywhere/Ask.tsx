"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

type Say = "today" | "days" | "no" | null;

const mine: Record<"today" | "days" | "no", { title: string; note: string }> = {
  today: { title: "Maya said yes, for today", note: "It turns itself off tonight." },
  days: { title: "Maya said yes, on work days", note: "She can stop it from her map. You'd both see that." },
  no: { title: "Maya would rather text you", note: "ChatGPT can't ask her this again. You still can." },
};

/** Both sides of "tell me when Maya leaves work". */
export function Ask() {
  const [say, setSay] = useState<Say>(null);

  return (
    <>
      <Screen label="proposed: maya's phone. answer for her">
        <Small>From Sam, through ChatGPT</Small>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
          Can I know when you leave work?
        </p>
        <div>
          <Row>
            <span>Sam gets</span>
            <span>one alert</span>
          </Row>
          <Row>
            <span>ChatGPT gets</span>
            <span>&ldquo;she left&rdquo;, no map</span>
          </Row>
        </div>
        {say === null ? (
          <>
            <Button onClick={() => setSay("today")}>Just today</Button>
            <Button quiet onClick={() => setSay("days")}>
              On work days
            </Button>
            <Button quiet onClick={() => setSay("no")}>
              No, I&apos;ll text Sam
            </Button>
          </>
        ) : (
          <Button quiet onClick={() => setSay(null)}>
            Change my answer
          </Button>
        )}
      </Screen>
      <Screen label="sam's phone">
        <Small>Tell me when Maya leaves work</Small>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {say ? mine[say].title : "Asking Maya"}
        </p>
        <span>{say ? mine[say].note : "You'll hear when she answers. Nothing is being watched yet."}</span>
      </Screen>
    </>
  );
}
