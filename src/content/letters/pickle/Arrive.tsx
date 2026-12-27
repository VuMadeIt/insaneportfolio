"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

/** Ten seconds on arrival, so nobody argues about a mark afterwards. */
export function Arrive() {
  const [marks, setMarks] = useState(0);
  const [done, setDone] = useState(false);

  return (
    <Screen label="proposed: when you open the bag">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {done ? (marks ? `${marks} saved. Not your fault` : "Noted. Looks good") : "Any marks on it already?"}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {Array.from({ length: Math.max(marks, 1) }, (_, i) => (
          <Photo
            key={i}
            label={marks ? `Mark ${i + 1}, 6:42 PM` : "No marks yet"}
            className={marks ? "h-20" : "col-span-2 h-20"}
          />
        ))}
      </div>
      {done ? (
        <Button
          quiet
          onClick={() => {
            setDone(false);
            setMarks(0);
          }}
        >
          Start over
        </Button>
      ) : (
        <>
          <Button quiet disabled={marks === 2} onClick={() => setMarks((n) => n + 1)}>
            Take a photo of one
          </Button>
          <Button onClick={() => setDone(true)}>{marks ? "That's all of them" : "No, it's perfect"}</Button>
        </>
      )}
      <Small>
        Don&apos;t wash it. The lender does the cleaning, and small stains that wash out are fine.
      </Small>
    </Screen>
  );
}
