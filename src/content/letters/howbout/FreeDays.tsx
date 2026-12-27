"use client";

import { useState } from "react";
import { Screen, Small } from "@/components/letter/lofi";

/** Busy days read off Howbout's own store screenshot. */
const people = [
  { name: "You", busy: [11, 15, 20, 29] },
  { name: "Ivy", busy: [7, 9, 15, 17, 22, 23] },
  { name: "Priya", busy: [17, 18] },
  { name: "Antonio", busy: [31] },
];
const names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const weekday = (d: number) => names[(d + 2) % 7] ?? "";

export function FreeDays() {
  const [asked, setAsked] = useState([true, true, true, true]);
  const [day, setDay] = useState(17);
  const group = people.filter((_, i) => asked[i]);
  const away = (d: number) => group.filter((p) => p.busy.includes(d));
  const best = Array.from({ length: 25 }, (_, i) => i + 7)
    .filter((d) => ["Fri", "Sat"].includes(weekday(d)) && !away(d).length)
    .slice(0, 3);
  const missing = away(day).map((p) => (p.name === "You" ? "you" : p.name));

  return (
    <Screen label="proposed: say which days work">
      <div className="flex flex-wrap gap-1.5">
        {people.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={asked[i]}
            onClick={() =>
              (group.length > 1 || !asked[i]) && setAsked(asked.map((a, k) => (k === i ? !a : a)))
            }
            className={`h-10 rounded-full border-[1.5px] px-3 text-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${asked[i] ? "border-[#111] bg-[#111] text-white" : "border-[#cfcfcf] text-[#5c5c5c]"}`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div>
        <Small>{group.length === 1 ? "You're free" : `All ${group.length} free`}</Small>
        <p className="mt-0.5 text-[20px] font-bold leading-[1.2] tracking-[-0.02em]" aria-live="polite">
          {best.map((d) => `${weekday(d)} ${d}`).join(", ") || "No Friday or Saturday"}
        </p>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[13px]">
        {names.map((n) => (
          <span key={n} className="text-[12px] text-[#5c5c5c]">
            {n[0]}
          </span>
        ))}
        {Array.from({ length: 27 }, (_, i) => i + 5).map((d) => {
          const free = group.length - away(d).length;
          const all = free === group.length;
          return (
            <button
              key={d}
              type="button"
              disabled={d < 7}
              aria-pressed={day === d}
              aria-label={`July ${d}, ${free} of ${group.length} free`}
              onClick={() => setDay(d)}
              className={`flex h-11 flex-col items-center justify-center rounded-[10px] leading-[1.15] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-black ${all ? "bg-[#e4e4e4] font-bold" : ""} ${day === d ? "outline-[1.5px] outline-[#111]" : ""}`}
            >
              {d}
              {d > 6 && !all && (
                <span className="text-[11px] font-normal text-[#5c5c5c]">
                  {free}/{group.length}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="rounded-[14px] bg-[#f1f1f1] p-3" aria-live="polite">
        <b>
          {weekday(day)} {day}.
        </b>{" "}
        {missing.length ? `Works without ${missing.join(" and ")}.` : "Everyone can make it."}
      </p>
    </Screen>
  );
}
