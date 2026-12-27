"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const moments = [
  {
    name: "Sam's feeding Pengu",
    island: "Sam's feeding Pengu",
    why: "It's happening now, and it's over in a minute.",
  },
  {
    name: "The pass is on sale",
    island: null,
    why: "That's not Pengu. It goes on the shop's door, inside the app.",
  },
  { name: "Nothing", island: null, why: "Empty. So you look, the next time it isn't." },
] as const;

/** What's allowed at the top of somebody's phone. */
export function Island() {
  const [at, setAt] = useState(1);
  const m = moments[at];

  return (
    <Screen label="proposed: what gets the top of the phone">
      <div className="grid h-28 content-start justify-items-center rounded-[12px] bg-[#eee] p-3">
        <div
          className={`grid min-h-8 place-items-center rounded-full bg-[#111] px-4 text-[13px] text-white ${m?.island ? "w-full" : "w-24"}`}
          aria-live="polite"
        >
          {m?.island ?? ""}
        </div>
      </div>
      <div className="grid gap-2">
        {moments.map((x, i) => (
          <Button key={x.name} quiet={i !== at} onClick={() => setAt(i)}>
            {x.name}
          </Button>
        ))}
      </div>
      <Small>{m?.why}</Small>
    </Screen>
  );
}
