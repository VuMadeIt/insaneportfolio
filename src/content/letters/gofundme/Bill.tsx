"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";
import { say, startBy } from "./payday";

const bills = [
  { name: "Car", due: "2027-01-08" },
  { name: "Clinic", due: "2027-01-15" },
  { name: "Rent", due: "2027-01-31" },
] as const;

/** Put the bill's date and the bank's delay on the same screen. */
export function Bill() {
  const [pick, setPick] = useState(0);
  const bill = bills[pick] ?? bills[0];

  return (
    <Screen label="proposed: what's this for, and when's it due?">
      <div className="grid grid-cols-3 gap-2">
        {bills.map((b, i) => (
          <Button key={b.name} quiet={i !== pick} onClick={() => setPick(i)}>
            {b.name}
          </Button>
        ))}
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        Start the transfer by {say(startBy(bill.due, 5))}
      </p>
      <Row strong>
        <span>Due</span>
        <span>{say(bill.due)}</span>
      </Row>
      <Row>
        <span>Slowest case</span>
        <span>5 business days</span>
      </Row>
      <Small>Weekends and bank holidays are counted. You get a reminder two days before.</Small>
    </Screen>
  );
}
