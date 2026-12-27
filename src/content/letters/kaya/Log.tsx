"use client";

import { useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const near = [
  { name: "Easy in an Easy Chair", grade: "v4" },
  { name: "Slingshot", grade: "v2" },
  { name: "Titanic", grade: "v3" },
  { name: "Superfly", grade: "v4" },
];
const next: Record<string, string> = { "": "sent", sent: "tried", tried: "" };

/** One list for the whole day, with the date already right. */
export function Log() {
  const [day, setDay] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const sent = near.filter((c) => day[c.name] === "sent").length;
  const tried = near.filter((c) => day[c.name] === "tried").length;

  return (
    <Screen label="proposed: back at the car. tap what you climbed">
      <Small>Today, Grand Wall, outside</Small>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {saved ? `Logged. ${sent} sent, ${tried} tried` : "What did you get on?"}
      </p>
      <div className="grid gap-2">
        {near.map((c) => (
          <button
            key={c.name}
            type="button"
            disabled={saved}
            onClick={() => setDay({ ...day, [c.name]: next[day[c.name] ?? ""] ?? "" })}
            className={`flex min-h-11 items-center justify-between rounded-[12px] border px-3 text-left ${day[c.name] === "sent" ? "border-[#111] bg-[#111] text-white" : "border-[#bbb]"}`}
          >
            <span>
              {c.name} {c.grade}
            </span>
            <span>{day[c.name]}</span>
          </button>
        ))}
      </div>
      <Button quiet={saved} disabled={!saved && sent + tried === 0} onClick={() => setSaved(!saved)}>
        {saved ? "Change it" : "Log the day"}
      </Button>
      <Small>Tap once for sent, twice for tried. Stars and grades can wait until you&apos;re home.</Small>
    </Screen>
  );
}
