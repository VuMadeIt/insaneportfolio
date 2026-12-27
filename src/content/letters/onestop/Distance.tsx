"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const SIZE = 13;
const BLOCK = 0.05; // miles
const poster = { x: 8, y: 4 };
const spots = [
  { x: 1, y: 11 },
  { x: 11, y: 12 },
  { x: 2, y: 1 },
];
const miles = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.hypot(a.x - b.x, a.y - b.y) * BLOCK;
const tenth = (m: number) => Math.round(m * 10);
const cells = Array.from({ length: SIZE * SIZE }, (_, i) => ({ x: i % SIZE, y: Math.floor(i / SIZE) }));

/** Every square that fits the distances seen so far. The sums are real, the map is made up. */
export function Distance() {
  const [seen, setSeen] = useState(1);
  const [exact, setExact] = useState(true);
  const used = spots.slice(0, seen);
  const fits = cells.filter((c) =>
    used.every((s) =>
      exact
        ? tenth(miles(c, s)) === tenth(miles(poster, s))
        : miles(c, s) <= 0.75 === miles(poster, s) <= 0.75,
    ),
  );
  const key = new Set(fits.map((c) => `${c.x},${c.y}`));

  return (
    <Screen label="try it: where could she be?">
      <div className="grid grid-cols-2 gap-2">
        <Button quiet={!exact} onClick={() => setExact(true)}>
          To a tenth{" "}
        </Button>
        <Button quiet={exact} onClick={() => setExact(false)}>
          Nearby
        </Button>
      </div>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {fits.length} of {cells.length} blocks
      </p>
      <div
        role="img"
        aria-label={`${fits.length} of ${cells.length} blocks fit`}
        className="grid gap-[2px]"
        style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}
      >
        {cells.map((c) => {
          const me = used.some((s) => s.x === c.x && s.y === c.y);
          const on = key.has(`${c.x},${c.y}`);
          return (
            <span
              key={`${c.x},${c.y}`}
              className={`aspect-square rounded-[2px] ${me ? "border-2 border-[#111] bg-white" : on ? "bg-[#111]" : "bg-[#e4e4e4]"}`}
            />
          );
        })}
      </div>
      <Button onClick={() => setSeen(seen === 3 ? 1 : seen + 1)}>
        {seen === 3 ? "Start again" : "Look from another corner"}
      </Button>
      <Small>
        Seen from {seen} {seen === 1 ? "place" : "places"}. Black is where she could be. The map is made up,
        the maths isn&apos;t.
      </Small>
    </Screen>
  );
}
