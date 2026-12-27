"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const plans = {
  month: { name: "Monthly", charge: "$6", after: "Then $6 every month" },
  year: { name: "Yearly", charge: "$50", after: "Then $50 every year" },
};

/** Both plans on the first screen, and the exact charge with its date. */
export function Trial() {
  const [plan, setPlan] = useState<keyof typeof plans>("month");
  const { charge, after } = plans[plan];

  return (
    <Screen label="proposed: before you start the trial">
      <div className="grid grid-cols-2 gap-2">
        {(["month", "year"] as const).map((key) => (
          <Button key={key} quiet={key !== plan} onClick={() => setPlan(key)}>
            {plans[key].name}
          </Button>
        ))}
      </div>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        You pay {charge} on January 3
      </p>
      <div>
        <Row>
          <span>Today</span>
          <span>$0</span>
        </Row>
        <Row>
          <span>January 1</span>
          <span>we remind you</span>
        </Row>
        <Row strong>
          <span>January 3</span>
          <span>{charge}</span>
        </Row>
      </div>
      <Small>{after}, until you cancel.</Small>
    </Screen>
  );
}
