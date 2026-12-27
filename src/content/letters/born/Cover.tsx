"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const jobs = ["Feed", "Cuddle", "Put to bed"];

/** Sam's away. You can do Sam's half, and Sam finds out what happened. */
export function Cover() {
  const [covering, setCovering] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const finished = done.length === jobs.length;

  return (
    <Screen label="proposed: sam has exams this week">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {finished
          ? "What Sam sees tonight"
          : covering
            ? "You're doing Sam's half"
            : "Sam's away until Friday"}
      </p>
      {finished ? (
        <>
          <Photo label="Pengu in bed, with Sam's scarf" className="h-24" />
          <p>Fed, cuddled and asleep. Pengu asked where you were.</p>
          <Button
            quiet
            onClick={() => {
              setDone([]);
              setCovering(false);
            }}
          >
            Start over
          </Button>
        </>
      ) : covering ? (
        <div className="grid gap-2">
          {jobs.map((j) => (
            <Button
              key={j}
              quiet={!done.includes(j)}
              onClick={() => setDone((d) => (d.includes(j) ? d : [...d, j]))}
            >
              {done.includes(j) ? `${j}, done` : j}
            </Button>
          ))}
        </div>
      ) : (
        <>
          <div>
            <Row>
              <span>Your cuddles today</span>
              <span>used up</span>
            </Row>
            <Row>
              <span>Sam&apos;s cuddles</span>
              <span>still there</span>
            </Row>
          </div>
          <Button onClick={() => setCovering(true)}>Cover for Sam</Button>
        </>
      )}
      <Small>Sam said yes to this. Up to seven days, then Pengu misses them.</Small>
    </Screen>
  );
}
