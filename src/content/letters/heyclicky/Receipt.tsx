"use client";

import { useState } from "react";
import { Screen, Small } from "@/components/letter/lofi";

const changes = [
  { id: "labels", what: "Moved 41 emails to Receipts", back: true },
  { id: "archive", what: "Archived 12 newsletters", back: true },
  { id: "reply", what: "Sent 1 reply, to Priya", back: false },
];

/** What an agent changed, and what can still be put back. */
export function Receipt() {
  const [undone, setUndone] = useState<string[]>([]);

  return (
    <Screen label="proposed: put one back">
      <div>
        <Small>Clean up my inbox, 4 minutes ago</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">I changed 3 things</p>
      </div>
      <div>
        {changes.map((c) => {
          const off = undone.includes(c.id);
          return (
            <div
              key={c.id}
              className="flex min-h-14 items-center justify-between gap-3 border-b border-[#dcdcdc] last:border-0"
            >
              <span className={off ? "text-[#6b6b6b] line-through" : ""}>{c.what}</span>
              {c.back ? (
                <button
                  type="button"
                  onClick={() => setUndone(off ? undone.filter((u) => u !== c.id) : [...undone, c.id])}
                  className="min-h-11 shrink-0 underline underline-offset-4"
                  aria-label={`${off ? "Redo" : "Put back"}: ${c.what}`}
                >
                  {off ? "Redo" : "Put back"}
                </button>
              ) : (
                <Small>can&apos;t undo</Small>
              )}
            </div>
          );
        })}
      </div>
      <Small>Or hold the keys and say &ldquo;put the newsletters back&rdquo;.</Small>
    </Screen>
  );
}
