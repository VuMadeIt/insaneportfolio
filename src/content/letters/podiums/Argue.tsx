"use client";

import { useState } from "react";
import { Row, Screen, Small } from "@/components/letter/lofi";

/** The one thing two friends disagree on most. You answer with a pick. */
export function Argue() {
  const [side, setSide] = useState<"cart" | "sam" | null>(null);
  const votes = { cart: 4 + (side === "cart" ? 1 : 0), sam: 3 + (side === "sam" ? 1 : 0) };

  return (
    <Screen label="proposed: at the top of your feed">
      <Small>Cart and Sam agree on 41 things. Not this one.</Small>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Popcorn</p>
      <div>
        <Row>
          <span>Cart</span>
          <span>1st, 9.2</span>
        </Row>
        <Row>
          <span>Sam</span>
          <span>last, 2.1</span>
        </Row>
      </div>
      <p className="font-bold">Who&apos;s right?</p>
      <div className="grid grid-cols-2 gap-2" aria-live="polite">
        {(["cart", "sam"] as const).map((who) => (
          <button
            key={who}
            type="button"
            aria-pressed={side === who}
            onClick={() => setSide(who)}
            className={`min-h-14 rounded-[12px] border ${side === who ? "border-[#111] bg-[#111] text-white" : "border-[#bbb]"}`}
          >
            <span className="capitalize">{who}</span>
            {side ? `, ${votes[who]}` : ""}
          </button>
        ))}
      </div>
      <Small>Only people who follow both of them see this.</Small>
    </Screen>
  );
}
