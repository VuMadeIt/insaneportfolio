"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

/** One free reply on every entry. The long conversation is the paid part. */
export function Reply() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <Screen label="proposed: free, on every entry">
      <Small>Jake, last night</Small>
      <p>Rough day. The good part was the cat on the bench.</p>
      {sent ? (
        <div className="rounded-[12px] bg-[#eee] p-3" aria-live="polite">
          <Small>You</Small>
          <p className="break-words">{text}</p>
        </div>
      ) : (
        <>
          <label className="grid gap-1">
            <Small>Write back</Small>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              maxLength={160}
              placeholder="Type something"
              className="w-full resize-none rounded-[12px] border border-[#111] bg-white p-3 text-[16px]"
            />
          </label>
          <Button disabled={!text.trim()} onClick={() => setSent(true)}>
            Send
          </Button>
        </>
      )}
      <Small>{sent ? "Keep talking under this entry with Plus." : "One reply each is free."}</Small>
    </Screen>
  );
}
