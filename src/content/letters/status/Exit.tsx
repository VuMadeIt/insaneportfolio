"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const exits = [
  {
    say: "Say nothing",
    news: [
      ["setlistleaks", "hour 1 of no comment from the drummer"],
      ["oldrummer", "i never said they were guilty. i said count to four"],
      ["juno", "why is my phone like this"],
    ],
    after: "+52k followers",
  },
  {
    say: "Post a blurry photo",
    news: [
      ["setlistleaks", "is that a second drum kit"],
      ["oldrummer", "that's MY drum kit"],
      ["juno", "delete that. actually don't, we're trending"],
    ],
    after: "+88k followers",
  },
  {
    say: "Text juno \u201cwe need to talk\u201d",
    news: [
      ["juno", "about WHAT"],
      ["juno", "hello??"],
      ["juno", "ok i told the whole band we need to talk"],
    ],
    after: "-11% aura",
  },
];

/** The last bit of energy buys a way out, and the way out writes the morning. */
export function Exit() {
  const [pick, setPick] = useState<number | null>(1);
  const out = pick === null ? null : exits[pick];
  return (
    <>
      <Screen label="last energy: pick how you walk out">
        <div>
          <Small>You&apos;re the new drummer in Wet Cement</Small>
          <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
            How do you leave tonight?
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {exits.map((e, i) => (
            <Button key={e.say} quiet={pick !== i} onClick={() => setPick(i)}>
              {e.say}
            </Button>
          ))}
        </div>
        <Small>This one&apos;s free. You&apos;re back at 9 AM.</Small>
      </Screen>
      <Screen label="the notification at 9 AM">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {out ? `${out.news[2]?.[0]}: ${out.news[2]?.[1]}` : "Your energy is full"}
        </p>
        {out ? (
          <div>
            {out.news.slice(0, 2).map(([who, text]) => (
              <Row key={text}>
                <span>
                  <Small>{who}</Small>
                  {text}
                </span>
              </Row>
            ))}
            <Row strong>
              <span>{out.after}</span>
            </Row>
          </div>
        ) : (
          <Small>What it could say with no exit. Pick one to change it.</Small>
        )}
      </Screen>
    </>
  );
}
