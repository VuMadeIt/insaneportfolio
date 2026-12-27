"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const parts = [
  {
    name: "Tomas",
    line: "You're late. The light won't wait for you.",
    takes: ["old, tired", "younger, drier", "quiet, a bit amused"],
  },
  {
    name: "Wren",
    line: "I wasn't late. I was watching you.",
    takes: ["bright, quick", "low, careful", "like she's smiling"],
  },
  {
    name: "The narrator",
    line: "Nobody had painted the stairs in years.",
    takes: ["warm, slow", "plain, close", "a little cold"],
  },
];

/** Three lines, three yeses, before chapter one. */
export function Cast() {
  const [at, setAt] = useState(0);
  const [take, setTake] = useState(0);
  const part = parts[at];

  return (
    <Screen label="proposed: a casting call, 20 seconds">
      {part ? (
        <>
          <Small>
            {at + 1} of {parts.length}
          </Small>
          <div aria-live="polite">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Is this {part.name}?</p>
            <Small>{part.takes[take]}</Small>
          </div>
          <span>&quot;{part.line}&quot;</span>
          <Button
            onClick={() => {
              setAt(at + 1);
              setTake(0);
            }}
          >
            That&apos;s them
          </Button>
          <Button quiet onClick={() => setTake((take + 1) % part.takes.length)}>
            Not them, try again
          </Button>
        </>
      ) : (
        <>
          <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">That&apos;s your cast</p>
          <div>
            {parts.map((p) => (
              <Row key={p.name}>
                <span>{p.name}</span>
                <span>yes</span>
              </Row>
            ))}
          </div>
          <Button quiet onClick={() => setAt(0)}>
            Do it again
          </Button>
        </>
      )}
      <Small>Everyone smaller gets cast without asking. Skipping is fine too.</Small>
    </Screen>
  );
}
