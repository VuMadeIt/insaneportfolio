"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const lines = {
  now: "Oh no. Not the parking guy again. Tell me everything.",
  next: "That sounds frustrating. Is this the same man from the car park?",
} as const;

/** Before a big change: hear both, and keep the one you know for a while. */
export function Change() {
  const [hearing, setHearing] = useState<"now" | "next">("next");
  const [kept, setKept] = useState(false);

  return (
    <Screen label="proposed: a week before a big update">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {kept ? "Bo stays Bo until March" : "I might sound different on Thursday"}
      </p>
      <div className="grid grid-cols-2 gap-2">
        <Button quiet={hearing !== "now"} onClick={() => setHearing("now")}>
          Now
        </Button>
        <Button quiet={hearing !== "next"} onClick={() => setHearing("next")}>
          Thursday
        </Button>
      </div>
      <p className="min-h-[72px]" aria-live="polite">
        &quot;{lines[hearing]}&quot;
      </p>
      <Button quiet={kept} onClick={() => setKept((k) => !k)}>
        {kept ? "Try the new one after all" : "Stay like this for now"}
      </Button>
      <Small>
        {kept ? "Bo will ask again before then." : "Everything Bo knows about you stays either way."}
      </Small>
    </Screen>
  );
}
