"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const days = [
  {
    head: "Two hosts asked",
    homes: ["Asked today", "Asked today", "Next in line", "After that"],
    note: "If nobody answers in a day, we ask the next home for you.",
  },
  {
    head: "Asked one more",
    homes: ["No answer yet, can still say yes", "Said no", "Asked today", "Asked today"],
    note: "Fort Greene was quiet for 24 hours and Astoria said no, so two more got asked.",
  },
  {
    head: "Crown Heights said yes",
    homes: ["Cancelled for you", "Said no", "Yes, waiting for you to confirm", "Cancelled for you"],
    note: "The other hosts got told right away. Nobody's dates are held.",
  },
];
const homes = ["Fort Greene, 1 bed", "Astoria, studio", "Crown Heights, 1 bed", "Harlem, 2 bed"];

/** Still two at a time for hosts, but the list keeps moving without the guest. */
export function Requests() {
  const [day, setDay] = useState(0);
  const now = days[day] ?? days[0]!;
  return (
    <Screen label="press the button to pass a day">
      <div>
        <Small>New York, May 8 to 12. Day {day + 1}</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {now.head}
        </p>
      </div>
      <div>
        {homes.map((h, i) => (
          <Row key={h} strong={now.homes[i]?.startsWith("Yes")}>
            <span className="min-h-[42px]">
              {h}
              <Small>{now.homes[i]}</Small>
            </span>
          </Row>
        ))}
      </div>
      <p className="rounded-[14px] bg-[#f1f1f1] p-3">{now.note}</p>
      <Button onClick={() => setDay((day + 1) % days.length)}>
        {day === 2 ? "Start over" : "A day later"}
      </Button>
    </Screen>
  );
}
