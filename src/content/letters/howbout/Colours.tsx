"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const old = [
  { name: "Work", color: "#4b7bec", days: [6, 7, 8, 9, 10, 13, 14, 15, 16, 17] },
  { name: "Gym", color: "#2fb27a", days: [7, 9, 14, 16] },
  { name: "Football", color: "#87c540", days: [11, 18] },
  { name: "Friends", color: "#ff8a3d", days: [10, 12, 18] },
  { name: "Family", color: "#f5c33b", days: [12, 19] },
  { name: "Birthdays", color: "#ef6bb0", days: [15] },
  { name: "Doctor", color: "#d64545", days: [8] },
  { name: "Payday", color: "#7c5cff", days: [17] },
];

/** Eight colours to five, with the real month recolouring beside it. */
export function Colours() {
  const [into, setInto] = useState<Record<number, number>>({});
  const [picked, setPicked] = useState<number | null>(null);
  const kept = old.map((_, i) => i).filter((i) => into[i] === undefined);
  const left = kept.length - 5;
  const colorOf = (i: number) => old[into[i] ?? i]?.color;

  const tap = (i: number) => {
    if (picked === null) return setPicked(i);
    if (picked !== i && left > 0) {
      const next = { ...into, [picked]: i };
      for (const k of Object.keys(next)) if (next[Number(k)] === picked) next[Number(k)] = i;
      setInto(next);
    }
    setPicked(null);
  };

  return (
    <>
      <Screen label="tap a colour, then the one it joins">
        <div>
          <Small>Free now has 5 colours. You use 8.</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
            {left > 0 ? `${left} more to pair up` : "That's five. You're done."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {kept.map((i) => {
            const joined = old.filter((_, k) => into[k] === i).map((o) => o.name);
            return (
              <button
                key={i}
                type="button"
                aria-pressed={picked === i}
                onClick={() => tap(i)}
                className={`flex min-h-11 items-center gap-2 rounded-full border-[1.5px] px-3 text-left text-[14px] focus-visible:outline-2 focus-visible:outline-black ${picked === i ? "border-[#111]" : "border-[#dcdcdc]"}`}
              >
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: old[i]?.color }} />
                {[old[i]?.name, ...joined].join(", ")}
              </button>
            );
          })}
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <Button
            quiet
            disabled={!Object.keys(into).length}
            onClick={() => {
              setInto({});
              setPicked(null);
            }}
          >
            Start over
          </Button>
          <Small>Or keep all 8 with Howbout+.</Small>
        </div>
      </Screen>
      <Screen label="your real month, changing as you choose">
        <p className="text-[17px] font-bold">July</p>
        <div className="grid grid-cols-7 gap-1 text-center text-[12px]">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="text-[#5c5c5c]">
              {d}
            </span>
          ))}
          {Array.from({ length: 14 }, (_, k) => k + 6).map((day) => (
            <span key={day} className="flex h-[92px] flex-col gap-[3px] border-t border-[#e3e3e3] pt-1">
              {day}
              {old.map(
                (o, i) =>
                  o.days.includes(day) && (
                    <span
                      key={o.name}
                      title={o.name}
                      className="h-[14px] rounded-[4px] transition-colors duration-300"
                      style={{ background: colorOf(i) }}
                    />
                  ),
              )}
            </span>
          ))}
        </div>
      </Screen>
    </>
  );
}
