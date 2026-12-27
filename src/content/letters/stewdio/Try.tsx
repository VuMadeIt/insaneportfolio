"use client";

import { useState } from "react";
import { Button, Mock, Screen, Small } from "@/components/letter/lofi";

/** Put your own words in a block before anybody asks for an account. */
export function Try() {
  const [words, setWords] = useState("HELLO WORLD");
  const [bend, setBend] = useState(40);
  const [kept, setKept] = useState(false);
  const letters = [...(words || " ")];
  const mid = (letters.length - 1) / 2;
  const size = Math.min(34, 330 / Math.max(letters.length, 1));

  return (
    <>
      <Screen label="proposed: open a block, make it yours">
        <div className="grid h-40 place-items-center overflow-hidden rounded-[14px] bg-[#e6e6e6]">
          <p className="flex font-bold leading-none" style={{ fontSize: size }} aria-label={words}>
            {letters.map((c, i) => {
              const t = mid ? (i - mid) / mid : 0;
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  className="whitespace-pre"
                  style={{ transform: `translateY(${t * t * bend * 0.7}px) rotate(${t * bend * 0.6}deg)` }}
                >
                  {c}
                </span>
              );
            })}
          </p>
        </div>
        <label className="flex flex-col gap-1">
          <Small>Your words</Small>
          <input
            value={words}
            maxLength={16}
            onChange={(e) => {
              setWords(e.target.value);
              setKept(false);
            }}
            className="min-h-11 rounded-[10px] border-[1.5px] border-[#111] px-3 text-[16px] focus-visible:outline-2 focus-visible:outline-black"
          />
        </label>
        <label className="flex flex-col gap-1">
          <Small>Bend</Small>
          <input
            type="range"
            min={-60}
            max={60}
            value={bend}
            onChange={(e) => {
              setBend(Number(e.target.value));
              setKept(false);
            }}
            className="h-8 w-full accent-[#111]"
          />
        </label>
        <Button disabled={!words.trim() || kept} onClick={() => setKept(true)}>
          {kept ? "Next screen" : "Keep this"}
        </Button>
      </Screen>
      <Screen label="then ask, with their thing on the page">
        <Small>{kept ? "Your file is ready" : "Nothing to save yet"}</Small>
        <p className="break-words text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {kept ? `Where should we keep \u201c${words.trim()}\u201d?` : "Change something first"}
        </p>
        {kept ? (
          <>
            <Mock>Continue with Google</Mock>
            <Mock quiet>Just download it</Mock>
            <Small>The download has the small Stewdio mark, like free exports do now.</Small>
          </>
        ) : (
          <span>No account needed to play with it.</span>
        )}
      </Screen>
    </>
  );
}
