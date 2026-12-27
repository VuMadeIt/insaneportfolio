"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const photos = ["Mon, coffee", "Tue, dog", "Tue, bridge", "Thu, soup", "Fri, gig", "Sat, market"];
const people = ["Mom", "Ravi", "June", "Theo"];

/** Sign up in the other order: a week first, then who it's for. */
export function FirstWeek() {
  const [mine, setMine] = useState([1, 4]);
  const [to, setTo] = useState([0]);
  const flip = (list: number[], i: number) =>
    list.includes(i) ? list.filter((n) => n !== i) : [...list, i].sort();
  const names = to.map((i) => people[i]).join(", ");
  const count = `${mine.length} photo${mine.length === 1 ? "" : "s"}`;

  return (
    <>
      <Screen label="first: pick from your week">
        <div>
          <Small>This week, from your camera roll</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
            {mine.length ? `${count} picked` : "Pick a few"}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {photos.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-pressed={mine.includes(i)}
              onClick={() => setMine(flip(mine, i))}
              className={`relative grid h-20 place-items-center rounded-[14px] bg-[#e6e6e6] text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${mine.includes(i) ? "font-bold outline-2 outline-[#111]" : "text-[#5c5c5c]"}`}
            >
              {p}
              {mine.includes(i) && (
                <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#111] text-[11px] text-white">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </Screen>
      <Screen label="then: who's it for?">
        <div>
          <Small>{mine.length ? `Your week, ${count}` : "Your week is empty"}</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
            Who would like these?
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {people.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-pressed={to.includes(i)}
              onClick={() => setTo(flip(to, i))}
              className={`h-11 rounded-full border-[1.5px] px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${to.includes(i) ? "border-[#111] bg-[#111] text-white" : "border-[#cfcfcf]"}`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="rounded-[14px] bg-[#f1f1f1] p-3">
          <Small>{names ? `Text to ${names}` : "Nobody yet, that's fine"}</Small>
          <p className="mt-1">
            {!names
              ? "Your week is saved. The four spots stay open on your home screen."
              : mine.length
                ? `my week so far (${mine.map((i) => photos[i]?.split(", ")[1]).join(", ")})`
                : "Pick a photo first, so they have something to open."}
          </p>
        </div>
        <Button
          quiet
          onClick={() => {
            setMine([1, 4]);
            setTo([0]);
          }}
        >
          Start over
        </Button>
      </Screen>
    </>
  );
}
