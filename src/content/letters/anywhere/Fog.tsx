"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const SIZE = 20;
const START = [0, 1, 6, 11, 12];
const MAYA = [3, 4, 8, 9, 14, 13, 18];

/** One neighbourhood, two people. Tap a block to walk it. */
export function Fog() {
  const [mine, setMine] = useState<number[]>(START);
  const cleared = new Set([...mine, ...MAYA]).size;
  const done = cleared === SIZE;

  return (
    <Screen label="proposed: tap a foggy block to walk it">
      <div>
        <Small>Kensington Market, with Maya</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {done ? "That's all of it" : `${SIZE - cleared} blocks to go`}
        </p>
      </div>
      <div className="grid grid-cols-5 gap-1">
        {Array.from({ length: SIZE }, (_, i) => {
          const me = mine.includes(i);
          const her = MAYA.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={me || her}
              onClick={() => setMine([...mine, i])}
              aria-label={`Block ${i + 1}, ${me ? "walked by you" : her ? "walked by Maya" : "foggy"}`}
              className={`grid h-12 place-items-center rounded-[6px] text-[12px] ${
                me ? "bg-[#111] text-white" : her ? "border-[1.5px] border-[#111] bg-white" : "bg-[#d9d9d9]"
              }`}
            >
              {me ? "you" : her ? "maya" : ""}
            </button>
          );
        })}
      </div>
      {done ? (
        <Button quiet onClick={() => setMine(START)}>
          Start again
        </Button>
      ) : (
        <Small>Her blocks count for both of you.</Small>
      )}
    </Screen>
  );
}
