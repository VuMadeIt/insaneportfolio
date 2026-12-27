"use client";

import { useEffect, useState } from "react";
import { Button, Screen } from "@/components/letter/lofi";
import { clips, lands, under } from "./timeline";

/** A small timeline that keeps playing while the agent works around you. */
export function Play() {
  const [playing, setPlaying] = useState(false);
  const [head, setHead] = useState(4);
  const [edited, setEdited] = useState<number[]>([]);
  const [waiting, setWaiting] = useState<number | null>(null);
  const [note, setNote] = useState("Press play, then let the agent work.");

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setHead((h) => (h >= 99 ? 0 : h + 0.5)), 80);
    return () => clearInterval(id);
  }, [playing]);

  const on = under(head);
  // The held edit lands as soon as you've moved on to another clip, or paused.
  const landed = waiting !== null && (!playing || on !== waiting) ? [...edited, waiting] : edited;
  const held = landed === edited ? waiting : null;

  function agent(edit: number | "read") {
    setEdited(landed);
    setWaiting(held);
    if (edit === "read") {
      setNote("It read the timeline. You didn't notice.");
      return;
    }
    if (playing && lands(edit, head) === "after") {
      setWaiting(edit);
      setNote(`You're watching clip ${edit}, so it waits until you're past it.`);
      return;
    }
    setEdited([...landed.filter((c) => c !== edit), edit]);
    setNote(`Clip ${edit} is shorter now. The preview kept going.`);
  }

  return (
    <Screen label="proposed: play it, then use the agent">
      <div className="grid h-24 place-items-center rounded-[12px] bg-[#eee]">
        <p className="text-[24px] font-bold">Clip {on}</p>
      </div>
      <div className="relative flex h-12 gap-1">
        {clips.map((c) => (
          <div key={c.id} style={{ width: `${c.to - c.from}%` }}>
            <div
              className={`grid h-full place-items-center rounded-[6px] border text-[13px] ${
                held === c.id
                  ? "border-dashed border-[#111]"
                  : landed.includes(c.id)
                    ? "w-3/4 border-[#111] bg-[#111] text-white"
                    : "border-[#bbb]"
              }`}
            >
              {c.id}
            </div>
          </div>
        ))}
        <span className="absolute -inset-y-1 w-0.5 bg-[#d33]" style={{ left: `${head}%` }} />
      </div>
      <Button onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play"}</Button>
      <div className="grid grid-cols-3 gap-2">
        <Button quiet onClick={() => agent("read")}>
          Read
        </Button>
        <Button quiet onClick={() => agent(4)}>
          Trim 4
        </Button>
        <Button quiet onClick={() => agent(on)}>
          Trim it
        </Button>
      </div>
      <p className="min-h-10 text-[13px] text-[#555]" aria-live="polite">
        {note}
      </p>
    </Screen>
  );
}
