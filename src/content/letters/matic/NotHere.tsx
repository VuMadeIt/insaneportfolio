"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const lengths = {
  "Until I say": "stays on your map",
  Tonight: "gone by 8 AM",
  "While it's wet": "gone in 2 hours",
} as const;
type Length = keyof typeof lengths;

/** Point and say it. The map is where you check, not where you start. */
export function NotHere() {
  const [length, setLength] = useState<Length | null>(null);
  const [said, setSaid] = useState(false);

  return (
    <Screen label="proposed: point at the puzzle on the floor">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {length ? "Got it. I'll go around" : said ? "This bit? For how long?" : '"Hey Matic, not here"'}
      </p>
      <Photo
        label={said ? "the puzzle, outlined" : "a puzzle on the rug"}
        className={`h-28 ${said ? "outline-2 outline-dashed outline-[#111]" : ""}`}
      />
      {!said ? (
        <Button onClick={() => setSaid(true)}>Point and say it</Button>
      ) : length ? (
        <>
          <Row strong>
            <span>{length}</span>
            <span>{lengths[length]}</span>
          </Row>
          <Button
            quiet
            onClick={() => {
              setSaid(false);
              setLength(null);
            }}
          >
            Undo
          </Button>
        </>
      ) : (
        <div className="grid gap-2">
          {(Object.keys(lengths) as Length[]).map((l) => (
            <Button key={l} quiet onClick={() => setLength(l)}>
              {l}
            </Button>
          ))}
        </div>
      )}
      <Small>It drives the edge once, so you can see what it understood.</Small>
    </Screen>
  );
}
