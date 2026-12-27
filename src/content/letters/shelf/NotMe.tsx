"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const shows = [
  { name: "Paw Patrol, season 9", mine: false },
  { name: "Bluey, season 3", mine: false },
  { name: "Severance, season 2", mine: true },
  { name: "The Bear, season 4", mine: true },
];

/** A result, what it's built on, and a way to say no to part of it. */
export function NotMe() {
  const [off, setOff] = useState<string[]>(["Paw Patrol, season 9"]);
  const [asked, setAsked] = useState(false);
  const kids = shows.filter((s) => !s.mine && !off.includes(s.name)).length;
  const left = shows.length - off.length;
  const result = !left
    ? "Not enough to say"
    : kids === 2
      ? "Cheerful one"
      : kids === 1
        ? "Mixed bag"
        : "Slow burn";

  return (
    <>
      <Screen label="the result shows what it's built on">
        <div>
          <Small>Which TV character are you?</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
            {result}
          </p>
          <Small>Because of {left} shows from Netflix</Small>
        </div>
        <div>
          {shows.map((s) => {
            const gone = off.includes(s.name);
            return (
              <Row key={s.name}>
                <span className={gone ? "text-[#767676] line-through" : ""}>{s.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setOff(gone ? off.filter((n) => n !== s.name) : [...off, s.name]);
                    setAsked(false);
                  }}
                  aria-label={gone ? `Put ${s.name} back` : `${s.name} isn't me`}
                  className="h-11 shrink-0 px-1 font-bold focus-visible:outline-2 focus-visible:outline-black"
                >
                  {gone ? "Undo" : "Not me"}
                </button>
              </Row>
            );
          })}
        </div>
      </Screen>
      <Screen label="then one question, so it stays fixed">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {!off.length
            ? "Nothing removed yet"
            : asked
              ? "Done. We won't add those again."
              : "Who watches that?"}
        </p>
        {off.length > 0 && !asked ? (
          <>
            <span>{off.join(" and ")}</span>
            <div className="flex flex-col gap-2">
              <Button onClick={() => setAsked(true)}>Someone else at home</Button>
              <Button quiet onClick={() => setAsked(true)}>
                Me, but leave it out
              </Button>
            </div>
            <Small>Someone else: we&apos;ll skip shows like it from this account.</Small>
          </>
        ) : (
          <Small>
            {asked
              ? "It's in Settings, Sources, Netflix if you change your mind."
              : "Tap \u201cNot me\u201d on a show in the result."}
          </Small>
        )}
      </Screen>
    </>
  );
}
