"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const parts = [
  { id: "hair", drew: "Short black hair", said: "short black hair", ok: true },
  { id: "scarf", drew: "Blue scarf", said: "red scarf", ok: false },
  { id: "sky", drew: "Sunny", said: "raining", ok: false },
  { id: "line", drew: "\u201cEspérame\u201d", said: "\u201cWait for me\u201d", ok: false },
];

/** Tap what's wrong. The script decides who pays for the fix. */
export function Fix() {
  const [fixed, setFixed] = useState<string[]>([]);
  const [last, setLast] = useState("scarf");
  const [dragon, setDragon] = useState(false);
  const part = parts.find((p) => p.id === last);
  const isDragon = last === "dragon";
  const done = part ? fixed.includes(part.id) : dragon;

  return (
    <>
      <Screen label="the scene. tap what looks wrong">
        <div>
          <Small>Your script</Small>
          Rin, short black hair, red scarf, runs for the last train{dragon ? ", which is a dragon" : ""}.
          It&apos;s raining. &ldquo;Wait for me!&rdquo;
        </div>
        <div className="grid grid-cols-2 gap-2 rounded-[14px] bg-[#e6e6e6] p-3">
          {parts.map((p) => {
            const right = p.ok || fixed.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={last === p.id}
                onClick={() => setLast(p.id)}
                className={`min-h-14 rounded-[10px] bg-white px-2 text-[14px] leading-[1.25] focus-visible:outline-2 focus-visible:outline-black ${last === p.id ? "outline-2 outline-[#111]" : ""}`}
              >
                {right && !p.ok ? p.said.replace(/^./, (c) => c.toUpperCase()) : p.drew}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setLast("dragon")}
          className="self-start py-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-black"
        >
          Make the train a dragon
        </button>
      </Screen>
      <Screen label="who pays for it">
        <div className="flex justify-between">
          <Small>Checked against your script</Small>
          <Small>{dragon ? 42 : 50} gems</Small>
        </div>
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {isDragon
            ? done
              ? "One dragon, coming up"
              : "That's a new idea"
            : part?.ok
              ? "This one matches"
              : done
                ? "Fixed"
                : "That's on us"}
        </p>
        <div>
          {isDragon ? (
            "Nobody wrote a dragon in the script."
          ) : (
            <>
              You wrote {part?.said}.<br />
              {part?.ok || done
                ? "Mochi drew the same."
                : `Mochi drew ${part?.drew.replace(/^[A-Z]/, (c) => c.toLowerCase())}.`}
            </>
          )}
        </div>
        <Button
          disabled={done || part?.ok}
          onClick={() => (isDragon ? setDragon(true) : part && setFixed([...fixed, part.id]))}
        >
          {isDragon ? "Add it, 8 gems" : part?.ok ? "Nothing to fix" : "Fix it, free"}
        </Button>
        <Small>{fixed.length} of 3 mistakes fixed. You paid 0 gems for them.</Small>
      </Screen>
    </>
  );
}
