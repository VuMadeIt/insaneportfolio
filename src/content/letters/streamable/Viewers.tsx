"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import { says, stateOf } from "./signal";

/** Drag the signal. The top line always answers the same question. */
export function Viewers() {
  const [kbps, setKbps] = useState(8000);
  const [pressed, setPressed] = useState(false);
  const state = stateOf(kbps);
  const s = says[state];
  const after = {
    good: { title: "They see be right back", see: "BRB" },
    low: says.gone,
    gone: { title: "They see your clips, until you say", see: "Clips Player" },
  };
  const shown = pressed ? after[state] : s;

  return (
    <Screen label="proposed: drag your signal down">
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {shown.title}
      </p>
      <Photo label={shown.see} className={`h-32 ${state === "low" && !pressed ? "opacity-50" : ""}`} />
      <label className="grid gap-1">
        <Small>Your phone&apos;s sending {kbps.toLocaleString("en-US")} kbps</Small>
        <input
          type="range"
          min={0}
          max={8000}
          step={100}
          value={kbps}
          onChange={(e) => {
            setKbps(Number(e.target.value));
            setPressed(false);
          }}
          className="h-11 w-full accent-[#111]"
        />
      </label>
      <Row>
        <span>Still live on</span>
        <span>Twitch, Kick, YouTube</span>
      </Row>
      <Button quiet={state === "good"} onClick={() => setPressed((p) => !p)}>
        {pressed ? "Undo" : s.next}
      </Button>
    </Screen>
  );
}
