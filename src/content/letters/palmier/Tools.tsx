"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const asks = [
  {
    ask: "Add a title",
    did: "Added a title at 0:03.",
    tool: "T",
    next: "Next time, press T above the timeline. It's quicker than asking me.",
  },
  {
    ask: "Put my logo in",
    did: "Added logo.png, top right.",
    tool: "Import",
    next: "You can also drop a picture straight on the media panel.",
  },
  {
    ask: "Cut every um",
    did: "Cut 14 ums.",
    tool: null,
    next: "No button for this one. This is what I'm for.",
  },
] as const;

/** The agent does the job, then points at the tool if there's a faster way. */
export function Tools() {
  const [at, setAt] = useState<number | null>(null);
  const picked = at === null ? null : asks[at];

  return (
    <Screen label="proposed: ask for something small">
      <div className="flex gap-2">
        {["T", "Import", "Cut"].map((tool) => (
          <span
            key={tool}
            className={`rounded-[8px] border px-3 py-1 text-[14px] ${picked?.tool === tool ? "border-[#111] bg-[#111] font-bold text-white" : "border-[#bbb]"}`}
          >
            {tool}
          </span>
        ))}
      </div>
      <div className="grid min-h-32 content-center gap-1 rounded-[12px] bg-[#eee] p-3" aria-live="polite">
        {picked ? (
          <>
            <p className="font-bold">{picked.did}</p>
            <p>{picked.next}</p>
          </>
        ) : (
          <Small>The agent answers here.</Small>
        )}
      </div>
      <div className="grid gap-2">
        {asks.map((a, i) => (
          <Button key={a.ask} quiet={i !== at} onClick={() => setAt(i)}>
            {a.ask}
          </Button>
        ))}
      </div>
    </Screen>
  );
}
