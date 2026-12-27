"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";
import { merge } from "./recipes";

const guesses = ["Bunny", "Cat", "Chick"] as const;

/** Share the pet without the recipe. A friend taps two parents. */
export function Riddle() {
  const [picks, setPicks] = useState<readonly string[]>([]);
  const [a, b] = picks;
  const child = a && b ? merge(a, b) : null;
  const done = picks.length === 2;

  return (
    <Screen label="proposed: what your friend gets">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {!done
          ? "Maya made a Tiger. How?"
          : child === "Tiger"
            ? "Yes! Two cats. You both get an egg"
            : child
              ? `That's how you get ${child}. So close`
              : "Not a Tiger. Try again?"}
      </p>
      <Photo label={done ? picks.join(" + ") : picks.length ? `${picks[0]} + ?` : "? + ?"} className="h-24" />
      <div className="grid grid-cols-3 gap-2">
        {guesses.map((g) => (
          <Button key={g} quiet disabled={done} onClick={() => setPicks((p) => [...p, g])}>
            {g}
          </Button>
        ))}
      </div>
      <Button quiet disabled={picks.length === 0} onClick={() => setPicks([])}>
        Guess again
      </Button>
      <Small>It works in the browser, before they&apos;ve downloaded anything.</Small>
    </Screen>
  );
}
