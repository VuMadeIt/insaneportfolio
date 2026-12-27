"use client";

import { useState } from "react";
import { Row, Screen, Small } from "@/components/letter/lofi";

/** The items and prices in Doji's own store screenshot. */
const items = [
  { name: "Oak + Fort ankle boot", price: 21 },
  { name: "Nike sunglasses", price: 57 },
  { name: "Moncler skirt", price: 281 },
  { name: "Balenciaga sunglasses", price: 573 },
  { name: "Dolce & Gabbana skirt", price: 1795 },
  { name: "Prada bag", price: 3000 },
];
const steps = [50, 100, 300, 600, 2000, 3000];
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function Budget() {
  const [at, setAt] = useState(2);
  const max = steps[at] ?? 300;
  const buy = items.filter((i) => i.price <= max);
  const play = items.filter((i) => i.price > max);
  const list = (rows: typeof items) =>
    rows.map((i) => (
      <Row key={i.name}>
        <span>{i.name}</span>
        <span>{money(i.price)}</span>
      </Row>
    ));

  return (
    <Screen label="proposed: one budget, everywhere">
      <label className="flex flex-col gap-1">
        <Small>I&apos;d spend up to</Small>
        <span className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">{money(max)} a piece</span>
        <input
          type="range"
          min={0}
          max={steps.length - 1}
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-valuetext={`${money(max)} a piece`}
          className="h-8 w-full accent-[#111]"
        />
      </label>
      <div>
        <b>To buy</b>
        {list(buy)}
      </div>
      {play.length > 0 && (
        <div className="rounded-[14px] bg-[#f1f1f1] p-3">
          <b>Just to try on</b>
          {list(play)}
        </div>
      )}
    </Screen>
  );
}
