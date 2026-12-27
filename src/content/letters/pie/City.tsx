"use client";

import { useState } from "react";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";

const cities = [
  { name: "Chicago", plans: 64, people: 0 },
  { name: "Milwaukee", plans: 3, people: 0 },
  { name: "Toronto", plans: 0, people: 212 },
];

/** The city comes first, and the answer is honest. Example numbers. */
export function City() {
  const [at, setAt] = useState(2);
  const city = cities[at] ?? cities[2]!;
  const kind = city.plans > 10 ? "busy" : city.plans ? "quiet" : "none";

  return (
    <>
      <Screen label="proposed: the first question. pick one">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Where do you want plans?</p>
        <div className="flex flex-col gap-2">
          {cities.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex min-h-12 items-center justify-between rounded-[14px] border-[1.5px] px-4 text-left focus-visible:outline-2 focus-visible:outline-black ${i === at ? "border-[#111] font-bold" : "border-[#d0d0d0]"}`}
            >
              <span>{c.name}</span>
              <span className="text-[13px] font-normal text-[#5c5c5c]">
                {c.plans ? `${c.plans} plans this week` : "not open yet"}
              </span>
            </button>
          ))}
        </div>
        <Small>Before the phone number, and before the profile.</Small>
      </Screen>
      <Screen label="and the answer. example numbers">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {kind === "busy"
            ? "64 plans this week"
            : kind === "quiet"
              ? "3 plans this week"
              : "Toronto isn't open yet"}
        </p>
        {kind === "busy" ? (
          <>
            <div>
              <Row>
                <span>Tonight</span>
                <span>Dumpling night</span>
              </Row>
              <Row>
                <span>Tomorrow</span>
                <span>Run club, slow group</span>
              </Row>
            </div>
            <Mock>Show me</Mock>
          </>
        ) : kind === "quiet" ? (
          <>
            <span>It&apos;s small, so you&apos;ll see the same people. That&apos;s kind of the point.</span>
            <Mock>See all 3</Mock>
            <Mock quiet>Post an idea</Mock>
          </>
        ) : (
          <>
            <div>
              <Row>
                <span>People waiting here</span>
                <span>212</span>
              </Row>
              <Row>
                <span>We open a city at</span>
                <span>300, with 5 hosts</span>
              </Row>
            </div>
            <Mock>Count me in</Mock>
            <Mock quiet>I&apos;d host something</Mock>
          </>
        )}
      </Screen>
    </>
  );
}
