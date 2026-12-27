"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const orders = [
  {
    name: "On Dec 27",
    rows: [
      ["Galentine's Glam + Glow", "Feb 11, Lockport NY"],
      ["Wellness Puppy Yoga", "Saturdays, $55"],
      ["Runners' S&C Part One", "Today 8:45, free"],
      ["Wellness Puppy Yoga", "Today, $55"],
    ],
    small: "Your Trending row, with the location set to Toronto.",
  },
  {
    name: "This week",
    rows: [
      ["Runners' S&C Part One", "Today 8:45, free"],
      ["Wellness Puppy Yoga", "Today, $55"],
      ["Dupont Run Club, 8k", "Wed 6:45, free"],
      ["Sculpt Year's Eve", "Thu 11:00, $45"],
    ],
    small: "Same day, same listings. This week first, one card for each host.",
  },
];

/** The same Sunday in Toronto, sorted two ways. */
export function Order() {
  const [at, setAt] = useState(1);
  const order = orders[at] ?? orders[1]!;

  return (
    <Screen label="proposed: same listings, new order">
      <div className="grid grid-cols-2 gap-2">
        {orders.map((o, i) => (
          <Button key={o.name} quiet={i !== at} onClick={() => setAt(i)}>
            {o.name}
          </Button>
        ))}
      </div>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Toronto</p>
      <div aria-live="polite">
        {order.rows.map(([what, when], i) => (
          <Row key={`${what}${i}`} strong={i === 0}>
            <span>{what}</span>
            <span className="shrink-0 text-right text-[12px]">{when}</span>
          </Row>
        ))}
      </div>
      <Small>{order.small}</Small>
    </Screen>
  );
}
