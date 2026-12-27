"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const PADS = [
  "Browser",
  "Pattern",
  "Tempo",
  "Mixer",
  "Piano roll",
  "Playlist",
  "Drums",
  "Bass",
  "Vocals",
  "Mute",
  "Louder",
  "Export",
];
const STEPS = ["Mixer", "Drums", "Louder"];
const ROUNDS = [
  { name: "First time", says: "Follow the ring." },
  { name: "Second time", says: "It's somewhere in the dark row." },
  { name: "Third time", says: "Your turn. I'll wait." },
];

/** The same three clicks, with less help each time. */
export function Teach() {
  const [round, setRound] = useState(0);
  const [step, setStep] = useState(0);
  const [slips, setSlips] = useState(0);
  const [hint, setHint] = useState(false);
  const target = PADS.indexOf(STEPS[step] ?? "");
  const done = step === STEPS.length;
  const last = round === ROUNDS.length - 1;
  const ring = round === 0 || hint;

  function start(next: number) {
    setRound(next);
    setStep(0);
    setSlips(0);
    setHint(false);
  }

  function press(i: number) {
    if (done) return;
    if (i === target) {
      setStep(step + 1);
      setHint(false);
    } else {
      setSlips(slips + 1);
      setHint(true);
    }
  }

  return (
    <Screen label="proposed: make the drums louder, three times">
      <div>
        <Small>{ROUNDS[round]?.name}</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {done
            ? last
              ? slips
                ? "Nearly. Once more tomorrow"
                : "You know this one now"
              : "Done. Again, with less help"
            : hint && round > 0
              ? "Here, this one"
              : ROUNDS[round]?.says}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-1.5 rounded-[14px] bg-[#e6e6e6] p-2">
        {PADS.map((pad, i) => {
          const here = !done && i === target;
          const near = !done && round === 1 && Math.floor(i / 3) === Math.floor(target / 3);
          return (
            <button
              key={pad}
              type="button"
              onClick={() => press(i)}
              className={`min-h-11 rounded-[8px] text-[13px] ${near ? "bg-[#bdbdbd]" : "bg-white"} ${
                here && ring ? "outline outline-[3px] outline-offset-1 outline-[#111]" : ""
              }`}
            >
              {pad}
            </button>
          );
        })}
      </div>
      {done ? (
        <Button onClick={() => start(last ? 0 : round + 1)}>{last ? "Start again" : "Next time"}</Button>
      ) : (
        <Button quiet disabled={ring} onClick={() => setHint(true)}>
          Just show me
        </Button>
      )}
      <Small>
        Step {Math.min(step + 1, STEPS.length)} of {STEPS.length}
      </Small>
    </Screen>
  );
}
