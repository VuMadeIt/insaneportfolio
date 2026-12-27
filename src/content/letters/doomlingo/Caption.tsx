"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

/** A caption that admits which word it isn't sure about. */
export function Caption() {
  const [step, setStep] = useState<"watch" | "ask" | "done">("watch");
  const [word, setWord] = useState("hermana");

  return (
    <Screen label="proposed: tap the dotted word">
      <Photo label="somebody's video" className="h-44" />
      <p className="text-center text-[20px] font-bold leading-[1.3]" lang="es">
        Mi{" "}
        {step === "done" ? (
          <span>{word}</span>
        ) : (
          <button
            type="button"
            onClick={() => setStep("ask")}
            className="min-h-11 border-b-[3px] border-dotted border-[#111] font-bold"
          >
            hermana
          </button>
        )}{" "}
        viene mañana
      </p>
      <div className="grid min-h-28 content-start gap-2" aria-live="polite">
        {step === "watch" && <Small>We&apos;re not sure about the dotted one.</Small>}
        {step === "ask" && (
          <>
            <b>Playing it slower. What did you hear?</b>
            <div className="grid grid-cols-2 gap-2">
              {["hermana", "hermano"].map((w) => (
                <Button
                  key={w}
                  onClick={() => {
                    setWord(w);
                    setStep("done");
                  }}
                >
                  {w}
                </Button>
              ))}
            </div>
          </>
        )}
        {step === "done" && (
          <>
            <b>4 of 5 people heard hermano</b>
            <span>
              {word === "hermano"
                ? "Same as you. We fixed it for everyone."
                : "Listen for the o at the end. We'll bring it back later."}
            </span>
            <Button
              quiet
              onClick={() => {
                setStep("watch");
                setWord("hermana");
              }}
            >
              Again
            </Button>
          </>
        )}
      </div>
    </Screen>
  );
}
