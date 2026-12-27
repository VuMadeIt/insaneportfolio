"use client";

import { useEffect, useState } from "react";
import { Button, Small } from "@/components/letter/lofi";

const films = [
  {
    title: "the goose owes rent",
    by: "ottilie b.",
    length: "4:10",
    first: "a goose reads a letter, folds it, and eats it",
  },
  {
    title: "my other moon",
    by: "dae-ho kim",
    length: "7:32",
    first: "a woman hangs laundry under two moons",
  },
  {
    title: "soup",
    by: "marta & ines",
    length: "1:31",
    first: "steam, a spoon, somebody crying at the table",
  },
  {
    title: "floor nine and a half",
    by: "p. oyelaran",
    length: "11:05",
    first: "an elevator opens on a beach",
  },
  {
    title: "the night bus is a whale",
    by: "tomasz w.",
    length: "5:48",
    first: "headlights under water, then an eye",
  },
];

/** On when you arrive: ten seconds of each film, then flick or stay. */
export function Channel() {
  const [at, setAt] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [stayed, setStayed] = useState<number[]>([]);
  const film = films[at % films.length] ?? films[0]!;
  const staying = stayed.includes(at % films.length);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.min(10, s + 1)), 1000);
    return () => clearInterval(t);
  }, [at]);

  const flick = () => {
    setAt(at + 1);
    setSeconds(0);
  };

  return (
    <figure className="w-full sm:col-span-2">
      <figcaption className="mb-3 text-[15px] leading-[1.4] text-muted">
        proposed: it&apos;s on when you walk in. made up films, press flick or stay
      </figcaption>
      <div className="flex flex-col gap-4 rounded-[26px] border-[1.5px] border-ink bg-white p-5 text-[15px] leading-[1.4] text-[#111] [font-family:Helvetica,Arial,sans-serif]">
        <div className="relative grid aspect-video place-items-center overflow-hidden rounded-[14px] bg-[#e6e6e6] p-6 text-center">
          <p
            className="max-w-[30ch] text-[clamp(18px,3vw,24px)] leading-[1.3] text-[#444]"
            aria-live="polite"
          >
            {film.first}
          </p>
          <span className="absolute left-4 top-3 text-[13px] text-[#5c5c5c]">Festival channel</span>
          <span className="absolute inset-x-0 bottom-0 h-1.5 bg-[#d0d0d0]">
            <span className="block h-full bg-[#111]" style={{ width: `${staying ? 100 : seconds * 10}%` }} />
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <b>{film.title}</b>
            <Small>
              {film.by}, {film.length}.{" "}
              {staying
                ? "You stayed, so you can vote for it in February."
                : `First ${seconds} of 10 seconds.`}
            </Small>
          </div>
          <div className="flex gap-2">
            <Button quiet onClick={flick}>
              Flick
            </Button>
            <Button disabled={staying} onClick={() => setStayed([...stayed, at % films.length])}>
              {staying ? "Staying" : "Stay"}
            </Button>
          </div>
        </div>
      </div>
    </figure>
  );
}
