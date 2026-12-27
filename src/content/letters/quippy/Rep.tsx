"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const reps = [
  "Say hi to someone you see every week",
  "Ask someone how their weekend was",
  "Ask one more question after they answer",
  "Say something nice you'd normally only think",
  "Ask someone to get lunch",
];

type Told = "did" | "not" | null;

/** Practice ends with one real person. Not doing it is an answer too. */
export function Rep() {
  const [size, setSize] = useState(2);
  const [told, setTold] = useState<Told>(null);
  const next = told === "did" ? Math.min(size + 1, reps.length - 1) : Math.max(size - 1, 0);

  return (
    <>
      <Screen label="proposed: the last step isn't in the app">
        <div>
          <Small>You practised First Date. Now one for real</Small>
          <p
            className="mt-1 min-h-[84px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]"
            aria-live="polite"
          >
            {reps[size]}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            quiet
            disabled={size === 0}
            onClick={() => {
              setSize(size - 1);
              setTold(null);
            }}
          >
            Smaller
          </Button>
          <Button
            quiet
            disabled={size === reps.length - 1}
            onClick={() => {
              setSize(size + 1);
              setTold(null);
            }}
          >
            Bigger
          </Button>
        </div>
        <Small>Any time this week. Nobody sees this but you.</Small>
      </Screen>
      <Screen label="two days later">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {told === "did"
            ? "How did they take it?"
            : told === "not"
              ? "Okay. What stopped you?"
              : "Did you get to it?"}
        </p>
        {told === null ? (
          <>
            <Button onClick={() => setTold("did")}>I did it</Button>
            <Button quiet onClick={() => setTold("not")}>
              I couldn&apos;t
            </Button>
          </>
        ) : (
          <>
            <div>
              {(told === "did"
                ? ["Better than I thought", "About what I thought", "Badly"]
                : ["I didn't see anyone", "I froze", "It felt too big"]
              ).map((a) => (
                <Row key={a}>
                  <span>{a}</span>
                </Row>
              ))}
            </div>
            <Small>Next one: {reps[next]?.toLowerCase()}.</Small>
            <Button
              quiet
              onClick={() => {
                setSize(next);
                setTold(null);
              }}
            >
              Okay
            </Button>
          </>
        )}
      </Screen>
    </>
  );
}
