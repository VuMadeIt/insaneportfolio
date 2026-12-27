"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const days = ["Friday", "Saturday", "Sunday"];
const after = ["Saturday", "Sunday", "Monday"];

/** Ask when they'll wear it. The app works out the rest, and says no before the lender has to. */
export function Dates() {
  const [day, setDay] = useState(1);
  const [ship, setShip] = useState(false);
  const late = ship && day < 2;

  return (
    <Screen label="proposed: instead of start and end dates">
      <p className="font-bold">When are you wearing it?</p>
      <div className="grid grid-cols-3 gap-2">
        {days.map((d, i) => (
          <Button key={d} quiet={i !== day} onClick={() => setDay(i)}>
            {d.slice(0, 3)}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button quiet={ship} onClick={() => setShip(false)}>
          Courier
        </Button>
        <Button quiet={!ship} onClick={() => setShip(true)}>
          Shipped
        </Button>
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {late ? `Shipping won't make it by ${days[day]}` : `It's yours ${days[day]} to ${after[day]}`}
      </p>
      <div>
        <Row>
          <span>Free from</span>
          <span>Friday, 10 AM</span>
        </Row>
        <Row>
          <span>You get it</span>
          <span>{ship ? "Sunday, 11 AM" : `${days[day]}, by 2 PM`}</span>
        </Row>
        <Row>
          <span>It goes back</span>
          <span>{late ? "pick a courier" : `${after[day]}, by noon`}</span>
        </Row>
      </div>
      <Small>Somebody else has it until Friday, so nobody can ask for Thursday.</Small>
    </Screen>
  );
}
