"use client";

import { useState } from "react";

type Stop = {
  time: string;
  day: string;
  friend: { name: string; color: string; song: string; by: string; ago: string; art: number } | null;
  corner?: { label: string; open: string };
  why: string;
};

const stops: Stop[] = [
  {
    time: "8:04",
    day: "Sunday",
    friend: {
      name: "sarah",
      color: "#ff5c8a",
      song: "wet socks",
      by: "low tide club",
      ago: "now playing",
      art: 0,
    },
    why: "sarah's awake. easy one.",
  },
  {
    time: "11:30",
    day: "Sunday",
    friend: { name: "theo", color: "#ffc531", song: "bus 29", by: "pal", ago: "20 min ago", art: 1 },
    why: "nobody's playing anything, so it's the last song and it says how old it is.",
  },
  {
    time: "15:15",
    day: "Sunday",
    friend: { name: "theo", color: "#ffc531", song: "bus 29", by: "pal", ago: "on repeat, 14 times", art: 1 },
    why: "theo is going through something. still a friend, still wins.",
  },
  {
    time: "18:00",
    day: "Sunday",
    friend: {
      name: "ines",
      color: "#5ee08a",
      song: "kitchen floor",
      by: "marguerite",
      ago: "now playing",
      art: 2,
    },
    corner: {
      label: "recap",
      open: "Your week: 9 hours, mostly low tide club. Theo had 14 plays of one song.",
    },
    why: "recap's ready. it gets the corner, ines keeps the widget. tap it.",
  },
  {
    time: "23:40",
    day: "Sunday",
    friend: {
      name: "sarah",
      color: "#ff5c8a",
      song: "goodnight radiator",
      by: "low tide club",
      ago: "5 min ago",
      art: 3,
    },
    corner: { label: "recap", open: "Still here if you want it. It leaves on its own tomorrow." },
    why: "you never opened the recap. it waits, it doesn't get bigger.",
  },
  {
    time: "7:45",
    day: "three days later",
    friend: null,
    why: "none of your friends played a song for a day. now the mascot can have it.",
  },
];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Art({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden="true">
      {n === 0 && (
        <>
          <path d="M0 0h100v100H0z" fill="#1b4d8f" />
          <path d="M0 58q12-10 25 0t25 0 25 0 25 0v42H0z" fill="#58b7e6" />
          <path d="M0 74q12-10 25 0t25 0 25 0 25 0v26H0z" fill="#d8f1fb" />
          <circle cx="72" cy="28" r="12" fill="#ff8d5c" />
        </>
      )}
      {n === 1 && (
        <>
          <path d="M0 0h100v100H0z" fill="#f2e6cf" />
          <rect x="14" y="30" width="72" height="42" rx="8" fill="#d63a2f" />
          <path d="M20 38h16v14H20zM42 38h16v14H42zM64 38h16v14H64z" fill="#f2e6cf" />
          <circle cx="32" cy="74" r="8" fill="#222" />
          <circle cx="68" cy="74" r="8" fill="#222" />
        </>
      )}
      {n === 2 && (
        <>
          <path d="M0 0h100v100H0z" fill="#25543f" />
          <path d="M0 50h50v50H0zM50 0h50v50H50z" fill="#f4d9a8" />
          <circle cx="50" cy="50" r="17" fill="#ef6f4a" />
          <path d="M50 33v-9" stroke="#25543f" strokeWidth="4" />
        </>
      )}
      {n === 3 && (
        <>
          <path d="M0 0h100v100H0z" fill="#2b1b45" />
          <path d="M18 36h9v44h-9zM33 36h9v44h-9zM48 36h9v44h-9zM63 36h9v44h-9z" fill="#c9a7ff" />
          <path d="M72 16a13 13 0 1 0 12 20 11 11 0 0 1-12-20z" fill="#ffe28a" />
        </>
      )}
    </svg>
  );
}

export function Sketch() {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [loved, setLoved] = useState<number[]>([]);
  const stop = stops[at] ?? stops[0]!;
  const f = stop.friend;
  const hearted = loved.includes(at);

  return (
    <div className="flex h-full flex-col bg-[linear-gradient(160deg,#3b1d5c,#15121c_55%,#0d2a24)] px-4 pb-5 pt-8 text-white [font-family:Helvetica,Arial,sans-serif]">
      <p className="text-[13px] text-white/70">{stop.day}</p>
      <p className="text-[34px] font-bold leading-none tracking-[-0.04em] tabular-nums">{stop.time}</p>

      <div className="mt-5 grid grid-cols-4 gap-3">
        <div className="relative col-span-4 h-[216px]">
          <div className="h-full rounded-[26px] bg-white p-3.5 text-black">
            {f ? (
              <div key={at} className="tune-in flex h-full flex-col">
                <div className="flex min-h-0 flex-1 gap-3">
                  <div className="h-[118px] w-[118px] shrink-0 overflow-hidden rounded-[14px]">
                    <Art n={f.art} />
                  </div>
                  <div className="min-w-0 pt-1">
                    <span
                      className="inline-flex h-7 items-center rounded-full px-3 text-[14px] font-bold"
                      style={{ background: f.color }}
                    >
                      {f.name}
                    </span>
                    <p className="mt-2.5 text-[18px] font-bold leading-[1.05] tracking-[-0.03em]">{f.song}</p>
                    <p className="mt-1 text-[13px] text-black/65">{f.by}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold">{f.ago}</span>
                  <button
                    type="button"
                    aria-pressed={hearted}
                    onClick={() => setLoved(hearted ? loved.filter((x) => x !== at) : [...loved, at])}
                    className={`h-11 rounded-full px-4 text-[14px] font-bold transition-transform duration-150 active:scale-[0.96] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${hearted ? "bg-black text-white" : "bg-black/10"}`}
                  >
                    {hearted ? `${f.name} knows` : "love it"}
                  </button>
                </div>
              </div>
            ) : (
              <div key={at} className="tune-in flex h-full flex-col items-center justify-center text-center">
                <svg viewBox="0 0 120 90" className="h-[96px]" aria-hidden="true">
                  <path d="M20 84V44a40 40 0 0 1 80 0v40z" fill="#7c5cff" />
                  <path d="M16 50v22M104 50v22" stroke="#111" strokeWidth="12" strokeLinecap="round" />
                  <path d="M16 52a44 44 0 0 1 88 0" fill="none" stroke="#111" strokeWidth="6" />
                  <path
                    d="M42 52q6 6 12 0M66 52q6 6 12 0"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path d="M56 66h8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <p className="mt-3 text-[17px] font-bold tracking-[-0.02em]">it&apos;s so quiet in here</p>
                <p className="text-[13px] text-black/65">play something, be the first</p>
              </div>
            )}
          </div>
          {stop.corner && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className={`tune-pop absolute -right-1.5 -top-3 h-11 rounded-full bg-[#ff2e74] px-4 text-[14px] font-bold text-black ${ring}`}
            >
              {stop.corner.label}
            </button>
          )}
        </div>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="aspect-square rounded-[16px] bg-white/10" />
        ))}
      </div>

      <p aria-live="polite" className="mt-5 min-h-[60px] text-[15px] leading-[1.35]">
        {open && stop.corner ? stop.corner.open : stop.why}
      </p>

      <label className="mt-auto block text-[13px] text-white/70">
        drag through the day
        <input
          type="range"
          min={0}
          max={stops.length - 1}
          step={1}
          value={at}
          aria-valuetext={`${stop.day} ${stop.time}`}
          onChange={(e) => {
            setAt(Number(e.target.value));
            setOpen(false);
          }}
          className={`mt-1 block h-11 w-full cursor-grab accent-[#ff2e74] ${ring}`}
        />
      </label>
      <style>{`
        @keyframes tune-in { from { opacity: 0; transform: scale(.97) } }
        @keyframes tune-pop { from { transform: scale(0) } }
        .tune-in { animation: tune-in 220ms cubic-bezier(.23,1,.32,1) }
        .tune-pop { animation: tune-pop 320ms cubic-bezier(.34,1.56,.64,1) }
        @media (prefers-reduced-motion: reduce) { .tune-in, .tune-pop { animation: none } }
      `}</style>
    </div>
  );
}
