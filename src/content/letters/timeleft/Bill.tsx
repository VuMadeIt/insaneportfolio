"use client";

import { useState } from "react";
import { Screen, Small } from "@/components/letter/lofi";

const items = [
  { name: "Margherita", price: 19, ways: 1 },
  { name: "Glass of red", price: 14, ways: 1 },
  { name: "Olives for the table", price: 10, ways: 5 },
  { name: "Tiramisu, shared", price: 12, ways: 2 },
];

/** Tap what you had, pay for what you had. */
export function Bill() {
  const [mine, setMine] = useState<string[]>(["Margherita"]);
  const sum = items.filter((i) => mine.includes(i.name)).reduce((t, i) => t + i.price / i.ways, 0);
  // Toronto: 13% tax, and an 18% tip on the food.
  const total = sum * 1.31;

  return (
    <Screen label="proposed: one bill. tap what you had">
      <Small>Your share, with tax and tip</Small>
      <p className="text-[34px] font-bold leading-none tracking-[-0.03em]" aria-live="polite">
        ${total.toFixed(2)}
      </p>
      <div className="grid gap-2">
        {items.map((i) => {
          const on = mine.includes(i.name);
          return (
            <button
              key={i.name}
              type="button"
              aria-pressed={on}
              onClick={() => setMine(on ? mine.filter((m) => m !== i.name) : [...mine, i.name])}
              className={`flex min-h-11 items-center justify-between rounded-[12px] border px-3 text-left ${on ? "border-[#111] bg-[#111] text-white" : "border-[#bbb]"}`}
            >
              <span>{i.name}</span>
              <span>{i.ways > 1 ? `$${i.price} / ${i.ways}` : `$${i.price}`}</span>
            </button>
          );
        })}
      </div>
      <Small>No drinks? Then you don&apos;t pay for drinks.</Small>
    </Screen>
  );
}
