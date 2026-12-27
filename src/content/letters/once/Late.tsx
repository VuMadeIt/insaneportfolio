"use client";

import { useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

/** The host decides if guests can bring in photos from their own camera. */
export function Late() {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(0);

  return (
    <Screen label="proposed: you set it, then be a guest">
      <button
        type="button"
        role="switch"
        aria-checked={open}
        onClick={() => {
          setOpen(!open);
          setAdded(0);
        }}
        className="flex min-h-11 items-center justify-between gap-3 text-left"
      >
        <span>
          <span className="block font-bold">Photos from their own camera</span>
          <Small>Up to 3 each, until the reveal</Small>
        </span>
        <span
          className={`flex h-7 w-12 shrink-0 rounded-full p-1 ${open ? "justify-end bg-[#111]" : "bg-[#bbb]"}`}
        >
          <span className="size-5 rounded-full bg-white" />
        </span>
      </button>
      <div className="grid grid-cols-3 gap-2" aria-live="polite">
        {[0, 1, 2].map((i) => (
          <Photo key={`once${i}`} label="Once" className="h-20" />
        ))}
        {Array.from({ length: added }, (_, i) => (
          <Photo key={`late${i}`} label="Added later" className="h-20" />
        ))}
      </div>
      <Button disabled={!open || added === 3} onClick={() => setAdded((n) => n + 1)}>
        {added === 3 ? "That's your three" : "Add one from your phone"}
      </Button>
      <Small>
        {open
          ? "They're marked, so the film still feels like film."
          : "Off. Guests see this before they arrive: only the Once camera."}
      </Small>
    </Screen>
  );
}
