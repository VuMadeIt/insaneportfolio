"use client";

import { type PointerEvent, useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";
import { closeness, isKiss, nudge, start, theirs, type Spot } from "./thumbs";

function Thumb({ at, mine, touching }: { at: Spot; mine?: boolean; touching: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-16 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#111] ${mine ? "bg-[#111]/80" : "bg-white"} ${touching ? "scale-110" : ""} transition-transform motion-reduce:transition-none`}
      style={{ left: `${at.x}%`, top: `${at.y}%` }}
    />
  );
}

/** Move your thumb to theirs. Near enough counts, and it says so. */
export function Kiss() {
  const [at, setAt] = useState(start);
  const [kissed, setKissed] = useState(false);

  function move(next: Spot) {
    if (kissed) return;
    setAt(next);
    if (isKiss(next)) setKissed(true);
  }

  function follow(e: PointerEvent<HTMLButtonElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    move({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 });
  }

  return (
    <Screen label="proposed: move your thumb to maya's">
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {kissed ? "That's a kiss" : "Find Maya's thumb"}
      </p>
      <button
        type="button"
        aria-label="Your thumb. Drag it, or use the arrow keys"
        onPointerDown={follow}
        onPointerMove={follow}
        onKeyDown={(e) => {
          if (!e.key.startsWith("Arrow")) return;
          e.preventDefault();
          move(nudge(at, e.key));
        }}
        className="relative h-48 w-full touch-none overflow-hidden rounded-[12px] bg-[#eee]"
      >
        <Thumb at={theirs} touching={kissed} />
        <Thumb at={at} mine touching={kissed} />
      </button>
      {kissed ? (
        <Button
          quiet
          onClick={() => {
            setAt(start);
            setKissed(false);
          }}
        >
          Again
        </Button>
      ) : (
        <Small>{closeness(at) > 60 ? "Warmer." : "Drag, or use the arrow keys."}</Small>
      )}
      <Small>
        {kissed
          ? "You weren't lined up exactly. Nobody ever is."
          : "No number on screen, so there's nothing to fail by 1%."}
      </Small>
    </Screen>
  );
}
