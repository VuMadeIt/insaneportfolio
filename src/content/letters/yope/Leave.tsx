"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

const things = ["A lemon", "A chair", "A bad photo"];

/** Nobody's home. Leave something, then see it from the other side. */
export function Leave() {
  const [thing, setThing] = useState<string | null>(null);
  const [home, setHome] = useState(false);

  return (
    <Screen label={home ? "proposed: sabrina, three hours later" : "proposed: you, in sabrina's room"}>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {home
          ? "Somebody's been in here"
          : thing
            ? "Left it. She'll find it"
            : "Sabrina's out. Leave her something"}
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Photo label="Couch" className="h-20" />
        <Photo label="Cat" className="h-20" />
        <div
          className={`grid h-20 place-items-center rounded-[12px] border border-dashed border-[#111] p-1 text-center text-[13px] ${thing ? "font-bold" : ""}`}
        >
          {thing ?? "Empty spot"}
        </div>
      </div>
      {home ? (
        <>
          <Button
            onClick={() => {
              setHome(false);
              setThing(null);
            }}
          >
            Keep it, and go to yours
          </Button>
          <Small>{thing}, from you. She can keep it or put it back in your room.</Small>
        </>
      ) : thing ? (
        <Button onClick={() => setHome(true)}>See it from her side</Button>
      ) : (
        <div className="grid gap-2">
          {things.map((t) => (
            <Button key={t} quiet onClick={() => setThing(t)}>
              {t}
            </Button>
          ))}
        </div>
      )}
    </Screen>
  );
}
