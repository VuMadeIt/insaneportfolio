"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const start: [string, number][] = [
  ["mom", 0],
  ["amy", 0],
  ["jo", 1],
  ["priya", 2],
  ["sam", 0],
  ["eli", 5],
  ["dev", 71],
  ["nana", 3],
  ["kit", 12],
  ["zoe", 1],
  ["leo", 0],
  ["ana", 44],
  ["ben", 6],
  ["ruth", 2],
  ["omar", 19],
  ["ivy", 0],
  ["cam", 118],
  ["lena", 4],
  ["theo", 9],
  ["max", 1],
];
const ago = (d: number) => (d === 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`);

/** Twenty stays twenty. Friend 21 gets in because somebody rests, not because somebody's removed. */
export function Rest() {
  const [resting, setResting] = useState<string | null>(null);
  const [pick, setPick] = useState("cam");
  const days = start.find(([n]) => n === pick)?.[1] ?? 0;

  return (
    <>
      <Screen label="friend 21 asks. tap who could rest">
        <div>
          <Small>{resting ? "20 of 20" : "20 of 20, and mei wants to add you"}</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
            {resting ? "mei is in" : "Who could rest a while?"}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {start.map(([n]) => {
            const swapped = resting === n;
            return (
              <button
                key={n}
                type="button"
                disabled={resting !== null}
                aria-pressed={!resting && pick === n}
                onClick={() => setPick(n)}
                className={`h-11 rounded-[10px] text-[14px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-black ${swapped || (!resting && pick === n) ? "bg-[#111] font-bold text-white" : "bg-[#ededed]"}`}
              >
                {swapped ? "mei" : n}
              </button>
            );
          })}
        </div>
      </Screen>
      <Screen label="resting isn't removing">
        <div>
          <Small>{pick === "mom" ? "Are you sure about this one?" : `Last photo ${ago(days)}`}</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
            {resting ? `${resting} is resting` : `Rest ${pick}?`}
          </p>
        </div>
        <div>
          <Row>
            <span>Nobody gets told</span>
          </Row>
          <Row>
            <span>Your old photos together stay</span>
          </Row>
          <Row>
            <span>If {pick} sends one, you still get it, and can swap them back in</span>
          </Row>
        </div>
        {resting ? (
          <Button quiet onClick={() => setResting(null)}>
            Wake {resting} up
          </Button>
        ) : (
          <Button onClick={() => setResting(pick)}>Rest {pick}, add mei</Button>
        )}
      </Screen>
    </>
  );
}
