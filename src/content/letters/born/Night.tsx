"use client";

import { useState } from "react";
import { Row, Screen, Small } from "@/components/letter/lofi";
import { asleep, clock, localHour, sam, whoGets, you } from "./awake";

/** Drag through the day. The hungry message goes to whoever's up. */
export function Night() {
  const [hour, setHour] = useState(3);
  const up = whoGets(hour);
  const title =
    up.length === 2
      ? "You both get it"
      : up.length === 0
        ? "Pengu's asleep too"
        : up[0] === you
          ? "Only you get it"
          : "Only Sam gets it";

  return (
    <Screen label="proposed: pengu's hungry. drag the time">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {title}
      </p>
      <label className="grid gap-2">
        <Small>Your time: {clock(hour)}</Small>
        <input
          type="range"
          min={0}
          max={23}
          value={hour}
          onChange={(e) => setHour(Number(e.target.value))}
          aria-valuetext={clock(hour)}
          className="h-11 w-full accent-[#111]"
        />
      </label>
      <div>
        {[you, sam].map((p) => (
          <Row key={p.name} strong={up.includes(p)}>
            <span>
              {p.name}, {p === you ? "New York" : "Berlin"}
            </span>
            <span>
              {clock(localHour(p, hour))}, {asleep(p, hour) ? "asleep" : "up"}
            </span>
          </Row>
        ))}
      </div>
      <Small>
        {up.length === 0
          ? "Nobody's up, so nothing gets worse until morning."
          : "Asleep means 11 to 8. You can change it."}
      </Small>
    </Screen>
  );
}
