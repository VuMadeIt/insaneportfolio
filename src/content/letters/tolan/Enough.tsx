"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

/** Two minutes left. What happens next depends on what you're talking about. */
export function Enough() {
  const [hard, setHard] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <Screen label="proposed: two minutes of talk time left">
      <div className="grid grid-cols-2 gap-2">
        {[true, false].map((h) => (
          <Button
            key={String(h)}
            quiet={h !== hard}
            onClick={() => {
              setHard(h);
              setSaved(false);
            }}
          >
            {h ? "A hard night" : "A TV show"}
          </Button>
        ))}
      </div>
      <p className="min-h-[84px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {hard
          ? "I'm not going anywhere. Finish what you were saying"
          : saved
            ? "Saved. We'll start there tomorrow"
            : "Two minutes left today. Save the finale for tomorrow?"}
      </p>
      <Row>
        <span>Time left</span>
        <span>{hard ? "not shown" : "2 min"}</span>
      </Row>
      {!hard && (
        <Button quiet={saved} onClick={() => setSaved((s) => !s)}>
          {saved ? "Undo" : "Save it for tomorrow"}
        </Button>
      )}
      <Small>
        {hard
          ? "No price tonight. If it sounds serious, it points to a real person too."
          : "More time is in settings, if you want it."}
      </Small>
    </Screen>
  );
}
