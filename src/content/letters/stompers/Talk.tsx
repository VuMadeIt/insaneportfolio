"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const gives = [
  { name: "Bat", did: "hit you with a bat", lines: ["Nap time", "It's not personal", "Check your knees"] },
  { name: "Banana", did: "left you a banana", lines: ["Mind the gap", "Potassium", "You dropped this"] },
  { name: "Cheer", did: "is cheering for you", lines: ["Go go go", "Look at you", "One more lap"] },
];

/** Every bat comes with a line. So does being nice. */
export function Talk() {
  const [give, setGive] = useState(0);
  const [line, setLine] = useState(0);
  const g = gives[give] ?? gives[0]!;

  return (
    <Screen label="proposed: pick one, then say something">
      <div className="grid grid-cols-3 gap-2">
        {gives.map((x, i) => (
          <Button
            key={x.name}
            quiet={i !== give}
            onClick={() => {
              setGive(i);
              setLine(0);
            }}
          >
            {x.name}
          </Button>
        ))}
      </div>
      <div className="grid gap-2">
        {g.lines.map((l, i) => (
          <button
            key={l}
            type="button"
            aria-pressed={i === line}
            onClick={() => setLine(i)}
            className={`min-h-11 rounded-[12px] border px-3 text-left ${i === line ? "border-[#111] font-bold" : "border-[#bbb]"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="rounded-[12px] bg-[#eee] p-3" aria-live="polite">
        <Small>What Josh gets</Small>
        <p>
          Lucas {g.did}: &quot;{g.lines[line]}&quot;
        </p>
      </div>
    </Screen>
  );
}
