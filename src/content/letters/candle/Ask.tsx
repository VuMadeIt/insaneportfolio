"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

/** Write one for them. It turns up as an ordinary card, on a day you don't pick. */
export function Ask() {
  const [text, setText] = useState("What did you think when you first saw my room?");
  const [step, setStep] = useState<"write" | "sent" | "theirs">("write");

  return (
    <Screen label="proposed: a question only you'd ask">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {step === "write" ? "Ask Maya something" : step === "sent" ? "It's in the deck" : text}
      </p>
      {step === "write" ? (
        <>
          <textarea
            aria-label="Your question for Maya"
            value={text}
            maxLength={90}
            rows={3}
            onChange={(e) => setText(e.target.value)}
            className="w-full resize-none rounded-[12px] border border-[#111] bg-white p-3 text-[16px]"
          />
          <Button disabled={!text.trim()} onClick={() => setStep("sent")}>
            Slip it in
          </Button>
        </>
      ) : step === "sent" ? (
        <>
          <p>
            It&apos;ll come up some day this week. Maya won&apos;t know it&apos;s coming, and neither will
            you.
          </p>
          <Button onClick={() => setStep("theirs")}>See Maya&apos;s Thursday</Button>
        </>
      ) : (
        <>
          <p>From Leo. This one isn&apos;t ours.</p>
          <Button quiet onClick={() => setStep("write")}>
            Ask Leo one back
          </Button>
        </>
      )}
      <Small>One a week each, so it stays a surprise.</Small>
    </Screen>
  );
}
