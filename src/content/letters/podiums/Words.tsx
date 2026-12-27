"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

/** Words get their own button. The score stays where it was. */
export function Words() {
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState("");

  return (
    <Screen label="proposed: a month later">
      <div className="flex items-baseline justify-between">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Mango</p>
        <p className="text-[24px] font-bold">9.7</p>
      </div>
      {writing ? (
        <>
          <label className="grid gap-1">
            <Small>Your review</Small>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              maxLength={200}
              placeholder="Type something"
              className="w-full resize-none rounded-[12px] border border-[#111] bg-white p-3 text-[16px]"
            />
          </label>
          <Button onClick={() => setWriting(false)}>Save</Button>
        </>
      ) : (
        <>
          <p className="min-h-[24px] break-words" aria-live="polite">
            {text.trim() || "No words yet."}
          </p>
          <Button onClick={() => setWriting(true)}>{text.trim() ? "Edit words" : "Add words"}</Button>
        </>
      )}
      <Button quiet>Rate it again</Button>
      <Small>Two buttons, because they&apos;re two different jobs.</Small>
    </Screen>
  );
}
