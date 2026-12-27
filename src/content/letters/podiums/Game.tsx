"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";
import { nextRival, place, type Range, type Ranked } from "./rank";

const list: Ranked[] = [
  { name: "Popcorn", score: 9.2 },
  { name: "Chocolate", score: 8.8 },
  { name: "Chips", score: 8.1 },
  { name: "Cookies", score: 7.4 },
  { name: "Grapes", score: 6.6 },
  { name: "Pretzels", score: 5.2 },
  { name: "Rice crackers", score: 3.9 },
];
const start: Range = { lo: 0, hi: list.length, skipped: [] };

/** A working ranker. "Too tough" picks somebody else, and nobody's old score changes. */
export function Game() {
  const [range, setRange] = useState(start);
  const rival = nextRival(range);

  if (rival === null) {
    const { at, score } = place(list, range);
    const shown = [...list.slice(0, at), { name: "Mango", score }, ...list.slice(at)];
    return (
      <Screen label="proposed: play it. it really ranks">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          Mango&apos;s number {at + 1}
        </p>
        <div>
          {shown.map((s) => (
            <Row key={s.name} strong={s.name === "Mango"}>
              <span>{s.name}</span>
              <span>{s.score.toFixed(1)}</span>
            </Row>
          ))}
        </div>
        <Button quiet onClick={() => setRange(start)}>
          Play again
        </Button>
        <Small>No other score moved.</Small>
      </Screen>
    );
  }

  return (
    <Screen label="proposed: play it. it really ranks">
      <Small>Rating: Mango</Small>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Which is better?</p>
      <div className="grid grid-cols-2 gap-2" aria-live="polite">
        <button
          type="button"
          onClick={() => setRange({ ...range, hi: rival })}
          className="h-32 rounded-[12px] border border-[#111] p-2 font-bold"
        >
          Mango
        </button>
        <button
          type="button"
          onClick={() => setRange({ ...range, lo: rival + 1 })}
          className="h-32 rounded-[12px] border border-[#111] p-2 font-bold"
        >
          {list[rival]?.name}
        </button>
      </div>
      <Button quiet onClick={() => setRange({ ...range, skipped: [...range.skipped, rival] })}>
        Too tough, ask me another
      </Button>
      <Small>Two or three picks and you&apos;re done.</Small>
    </Screen>
  );
}
