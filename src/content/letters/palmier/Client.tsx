"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

/** A client leaves a note with a name. The account comes later, if ever. */
export function Client() {
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <Screen label={sent ? "proposed: what the editor sees" : "proposed: the link, opened by a client"}>
      <Photo label="0:07" className="h-24" />
      {sent ? (
        <>
          <div className="rounded-[12px] bg-[#eee] p-3" aria-live="polite">
            <Small>{name}, at 0:07. Guest</Small>
            <p className="break-words">{text}</p>
          </div>
          <Button quiet onClick={() => setSent(false)}>
            Back to the client
          </Button>
        </>
      ) : (
        <>
          <label className="grid gap-1">
            <Small>What about this bit?</Small>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={120}
              placeholder="The logo's too small"
              className="min-h-11 w-full rounded-[12px] border border-[#111] bg-white px-3 text-[16px]"
            />
          </label>
          <label className="grid gap-1">
            <Small>Your name</Small>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              placeholder="So they know who said it"
              className="min-h-11 w-full rounded-[12px] border border-[#111] bg-white px-3 text-[16px]"
            />
          </label>
          <Button disabled={!text.trim() || !name.trim()} onClick={() => setSent(true)}>
            Send
          </Button>
          <Small>No account. Sign in if you want an email when it&apos;s fixed.</Small>
        </>
      )}
    </Screen>
  );
}
