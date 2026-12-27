"use client";

import { useState } from "react";
import { Button, Mock, Screen, Small } from "@/components/letter/lofi";

type Move = "push" | "pull";
const doors: { plate: boolean; opens: Move }[] = [
  { plate: true, opens: "push" },
  { plate: false, opens: "pull" },
  { plate: false, opens: "push" },
];

/** Three doors before any reading. The third one lies. */
export function Doors() {
  const [at, setAt] = useState(0);
  const [tried, setTried] = useState<Move | null>(null);
  const door = doors[at] ?? doors[0]!;
  const open = tried === door.opens;
  const last = at === doors.length - 1;
  const done = last && tried !== null;

  return (
    <>
      <Screen label="proposed: the first screen. open the doors">
        <Small>Door {at + 1} of 3</Small>
        <div className="grid h-48 place-items-center rounded-[14px] bg-[#e6e6e6]">
          <div
            className="relative h-40 w-24 rounded-[4px] border-[1.5px] border-[#111] bg-white transition-transform duration-300 motion-reduce:transition-none"
            style={{
              transformOrigin: "left",
              transform: open
                ? `perspective(500px) rotateY(${door.opens === "push" ? 38 : -38}deg)`
                : undefined,
            }}
          >
            <span
              className={`absolute right-2 top-1/2 -translate-y-1/2 bg-[#111] ${door.plate ? "h-14 w-5 rounded-[3px]" : "h-16 w-1.5 rounded-full"}`}
            />
          </div>
        </div>
        <p className="min-h-10" aria-live="polite">
          {tried === null
            ? door.plate
              ? "It has a flat plate."
              : "It has a long handle."
            : open
              ? "It opens."
              : "It doesn't move."}
        </p>
        {tried === null ? (
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={() => setTried("push")}>Push</Button>
            <Button onClick={() => setTried("pull")}>Pull</Button>
          </div>
        ) : last ? (
          <Button
            quiet
            onClick={() => {
              setAt(0);
              setTried(null);
            }}
          >
            Start again
          </Button>
        ) : (
          <Button
            onClick={() => {
              setAt(at + 1);
              setTried(null);
            }}
          >
            Next door
          </Button>
        )}
      </Screen>
      <Screen label="then the reading, about what just happened">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {done
            ? tried === "pull"
              ? "You weren't wrong. The door was"
              : "Lucky. Most hands would pull"
            : "Open three doors first"}
        </p>
        {done ? (
          <>
            <span>
              A handle says pull. This one opens the other way, so somebody has to put a sign on it.
            </span>
            <span>
              That&apos;s called a <b>Norman door</b>. What it&apos;s missing is <b>discoverability</b>.
            </span>
            <Mock>Find one on my phone</Mock>
          </>
        ) : (
          <span>No words to learn yet.</span>
        )}
      </Screen>
    </>
  );
}
