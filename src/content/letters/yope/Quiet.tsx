"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const events = [
  { name: "Nothing", push: null },
  { name: "Olivia posted", push: "Olivia, in the kitchen with a cake" },
  { name: "Zoe left a lemon", push: "Zoe was in your room. She left a lemon" },
] as const;

/** Pick what happened today. The lock screen only speaks if a person did something. */
export function Quiet() {
  const [at, setAt] = useState(0);
  const push = events[at]?.push ?? null;

  return (
    <Screen label="proposed: what happened today?">
      <div className="grid gap-2">
        {events.map((e, i) => (
          <Button key={e.name} quiet={i !== at} onClick={() => setAt(i)}>
            {e.name}
          </Button>
        ))}
      </div>
      <div
        className="grid min-h-36 content-center gap-3 rounded-[12px] bg-[#eee] p-3 text-center"
        aria-live="polite"
      >
        <p className="text-[24px] font-bold leading-[1.15]">16:20</p>
        {push ? (
          <p className="rounded-[12px] bg-white p-3 text-left">{push}</p>
        ) : (
          <Small>Your lock screen. We don&apos;t say a word.</Small>
        )}
      </div>
    </Screen>
  );
}
