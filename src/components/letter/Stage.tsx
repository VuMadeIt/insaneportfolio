"use client";

import { type ComponentType, useState } from "react";

/** The working sketch beside the letter: a phone or a browser window, with a way to start over. */
export function Stage({
  Sketch,
  frame,
  note,
}: {
  Sketch: ComponentType;
  frame: "phone" | "web";
  note: string;
}) {
  const [run, setRun] = useState(0);
  const phone = frame === "phone";
  return (
    <figure className={phone ? "mx-auto w-full max-w-[340px]" : "w-full"}>
      <div
        data-lenis-prevent
        className={
          phone
            ? "relative h-[660px] w-full overflow-hidden rounded-[44px] border-[7px] border-ink bg-white text-[15px] leading-[1.4] text-[#111]"
            : "relative h-[560px] w-full overflow-hidden rounded-md border border-ink/70 bg-white text-[15px] leading-[1.4] text-[#111]"
        }
      >
        <Sketch key={run} />
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-6 text-[15px] leading-[1.45] text-muted">
        <span>{note}</span>
        <button type="button" onClick={() => setRun(run + 1)} className="u-grow shrink-0 text-ink">
          start over
        </button>
      </figcaption>
    </figure>
  );
}
