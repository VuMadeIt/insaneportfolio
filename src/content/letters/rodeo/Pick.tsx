"use client";

import { useState } from "react";
import { Screen, Small } from "@/components/letter/lofi";

const friends = ["Mia", "Dev", "Noor", "Kai"];
const options = ["Dumplings, Thursday", "Comedy, Friday"];

/** Two options, four friends. Three yeses and it's a plan. */
export function Pick() {
  const [votes, setVotes] = useState<Record<string, number>>({ Mia: 0 });
  const counts = options.map((_, i) => Object.values(votes).filter((v) => v === i).length);
  const won = counts.findIndex((c) => c >= 3);

  return (
    <Screen label="proposed: what the group chat gets. tap to vote for them">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {won >= 0 ? `It's on. ${options[won]}` : "This or that?"}
      </p>
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2">
        <span />
        <Small>Dumplings</Small>
        <Small>Comedy</Small>
        {friends.map((f) => (
          <div key={f} className="contents">
            <span>{f}</span>
            {options.map((o, i) => {
              const on = votes[f] === i;
              return (
                <button
                  key={o}
                  type="button"
                  aria-label={`${f} votes for ${o}`}
                  aria-pressed={on}
                  onClick={() => setVotes({ ...votes, [f]: i })}
                  className={`h-11 w-16 rounded-full border ${on ? "border-[#111] bg-[#111] text-white" : "border-[#bbb]"}`}
                >
                  {on ? "yes" : ""}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <Small>
        {won >= 0
          ? "In everyone's calendar. The table's held for 10 minutes."
          : "Closes at 6 pm. First to three wins. No app needed."}
      </Small>
    </Screen>
  );
}
