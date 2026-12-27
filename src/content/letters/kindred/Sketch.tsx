"use client";

import { useEffect, useState } from "react";

type Home = { host: string; place: string; note: string; wall: string; door: string; kind: number };

const homes: Home[] = [
  {
    host: "Rosa",
    place: "Greenpoint",
    note: "1 bed, a lot of plants",
    wall: "#c65f3e",
    door: "#2f5d50",
    kind: 0,
  },
  {
    host: "Anders",
    place: "West Village",
    note: "studio, fourth floor",
    wall: "#8d3b3b",
    door: "#efc46a",
    kind: 1,
  },
  {
    host: "June",
    place: "Fort Greene",
    note: "2 beds, cat stays",
    wall: "#7f8f6a",
    door: "#f2e6d0",
    kind: 2,
  },
  { host: "Malik", place: "Harlem", note: "1 bed, piano", wall: "#d9a662", door: "#5a2c1d", kind: 0 },
  { host: "Bea", place: "Red Hook", note: "loft, windy", wall: "#5f7f94", door: "#f0d9b5", kind: 1 },
  { host: "Tom", place: "Astoria", note: "1 bed, good bakery", wall: "#b98a9a", door: "#3b2a4a", kind: 2 },
];

type State = "line" | "out" | "no" | "quiet" | "yes" | "back";
type Beat = { when: string; say: (n: string[]) => string; set: State[] };

/** What happens to the four homes, in the order they were picked. */
const beats: Beat[] = [
  {
    when: "Monday, 9:00",
    say: (n) => `${n[0]} and ${n[1]} have your request.`,
    set: ["out", "out", "line", "line"],
  },
  {
    when: "Monday, 21:40",
    say: (n) => `${n[0]} can't, their sister's visiting. ${n[2]}'s request went out.`,
    set: ["no", "out", "out", "line"],
  },
  {
    when: "Wednesday, 9:00",
    say: (n) => `Two days and nothing from ${n[1]}. ${n[3]}'s request went out.`,
    set: ["no", "quiet", "out", "out"],
  },
  {
    when: "Wednesday, 14:15",
    say: (n) => `${n[2]} said yes. We told ${n[3]} you found a place.`,
    set: ["no", "quiet", "yes", "back"],
  },
];

const label: Record<State, string> = {
  line: "in line",
  out: "asked",
  no: "can't",
  quiet: "no answer",
  yes: "yes!",
  back: "thanked",
};

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e1c0c]";
const press = "transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none";
const serif = { fontFamily: "Georgia, 'Times New Roman', serif" };

function House({ h }: { h: Home }) {
  return (
    <svg viewBox="0 0 60 60" className="block h-full w-full" aria-hidden="true">
      <path d="M0 0h60v60H0z" fill="#dfe7e6" />
      {h.kind === 0 && (
        <>
          <path d="M12 60V18h36v42z" fill={h.wall} />
          <path d="M9 14h42v6H9z" fill="#2e1c0c" />
          <path d="M18 25h8v10h-8zM34 25h8v10h-8zM18 41h8v10h-8z" fill="#fdf3dc" />
          <path d="M33 41h10v19H33z" fill={h.door} />
        </>
      )}
      {h.kind === 1 && (
        <>
          <path d="M8 60V8h22v52z" fill={h.wall} />
          <path d="M30 60V24h24v36z" fill={h.wall} opacity=".7" />
          <path d="M13 14h5v7h-5zM21 14h5v7h-5zM13 27h5v7h-5zM21 27h5v7h-5zM35 30h14v9H35z" fill="#fdf3dc" />
          <path d="M14 44h10v16H14z" fill={h.door} />
        </>
      )}
      {h.kind === 2 && (
        <>
          <path d="M6 30L30 9l24 21z" fill="#2e1c0c" />
          <path d="M11 29h38v31H11z" fill={h.wall} />
          <path d="M16 36h9v9h-9z" fill="#fdf3dc" />
          <path d="M32 38h11v22H32z" fill={h.door} />
          <circle cx="30" cy="22" r="3.5" fill="#fdf3dc" />
        </>
      )}
    </svg>
  );
}

export function Sketch() {
  const [line, setLine] = useState<number[]>([]);
  const [beat, setBeat] = useState<number | null>(null);
  const picked = line.flatMap((i) => homes[i] ?? []);
  const now = beat === null ? undefined : beats[beat];
  const done = beat === beats.length - 1;

  useEffect(() => {
    if (beat === null || beat >= beats.length - 1) return;
    const t = setTimeout(() => setBeat(beat + 1), 2600);
    return () => clearTimeout(t);
  }, [beat]);

  if (now)
    return (
      <div className="flex h-full flex-col bg-[#f5f3f0] px-4 pb-5 pt-9 text-[#2e1c0c] [font-family:Helvetica,Arial,sans-serif]">
        <p className="text-[13px] text-[#6d5c4c]">{now.when}</p>
        <p
          key={beat}
          aria-live="polite"
          className="kin-in mt-1.5 min-h-[84px] text-[23px] leading-[1.2] tracking-[-0.02em]"
          style={serif}
        >
          {now.say(picked.map((h) => h.host))}
        </p>
        <ol className="mt-4 flex flex-col gap-2">
          {picked.map((h, i) => {
            const st = now.set[i] ?? "line";
            const gone = st === "no" || st === "quiet" || st === "back";
            return (
              <li
                key={h.host}
                className={`flex items-center gap-3 rounded-[14px] p-2 transition-[background-color,opacity] duration-300 motion-reduce:transition-none ${st === "yes" ? "bg-[#57b283]" : st === "out" ? "bg-white" : ""}`}
              >
                <span
                  className="h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[10px]"
                  style={{ opacity: gone ? 0.4 : 1 }}
                >
                  <House h={h} />
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold leading-tight">
                  {h.host}
                  <span className="mt-0.5 block text-[13px] font-normal">{h.place}</span>
                </span>
                <span className="pr-2 text-[13px] font-semibold">{label[st]}</span>
              </li>
            );
          })}
        </ol>
        <div className="mt-auto">
          {done ? (
            <>
              <p className="kin-in text-center text-[14px]">You opened the app once.</p>
              <button
                type="button"
                onClick={() => {
                  setBeat(null);
                  setLine([]);
                }}
                className={`mt-3 h-12 w-full rounded-full border border-[#2e1c0c]/30 text-[15px] font-semibold ${press} ${ring}`}
              >
                Pick four others
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setBeat((beat ?? 0) + 1)}
              className={`h-12 w-full rounded-full border border-[#2e1c0c]/30 text-[15px] font-semibold ${press} ${ring}`}
            >
              Skip ahead
            </button>
          )}
        </div>
        <Motion />
      </div>
    );

  return (
    <div className="flex h-full flex-col bg-[#f5f3f0] px-4 pb-5 pt-9 text-[#2e1c0c] [font-family:Helvetica,Arial,sans-serif]">
      <p className="text-[13px] text-[#6d5c4c]">New York, Jan 14 to 19, just you</p>
      <p className="mt-1.5 text-[25px] leading-[1.15] tracking-[-0.02em]" style={serif}>
        Pick four you&apos;d be happy in, favourite first.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">
        {homes.map((h, i) => {
          const n = line.indexOf(i);
          return (
            <button
              key={h.host}
              type="button"
              aria-pressed={n >= 0}
              disabled={n < 0 && line.length === 4}
              onClick={() => setLine(n >= 0 ? line.filter((x) => x !== i) : [...line, i])}
              className={`relative flex flex-col text-left disabled:opacity-50 ${press} ${ring}`}
            >
              <span
                className={`block h-[86px] w-full overflow-hidden rounded-[12px] bg-[#dfe7e6] ${n >= 0 ? "outline-[2.5px] outline-offset-2 outline-[#2e1c0c]" : ""}`}
              >
                <House h={h} />
              </span>
              {n >= 0 && (
                <span className="kin-pop absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#2e1c0c] text-[14px] font-bold text-white">
                  {n + 1}
                </span>
              )}
              <span className="mt-1.5 text-[14px] font-semibold leading-tight">
                {h.host}, {h.place}
              </span>
              <span className="text-[12px] text-[#6d5c4c]">{h.note}</span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        disabled={line.length < 4}
        onClick={() => setBeat(0)}
        className={`mt-auto h-12 w-full rounded-full bg-[#2e1c0c] text-[15px] font-semibold text-white disabled:bg-[#ddd6cd] disabled:text-[#6d5c4c] ${press} ${ring}`}
      >
        {line.length < 4 ? `${4 - line.length} more` : "Ask the first two"}
      </button>
      <Motion />
    </div>
  );
}

function Motion() {
  return (
    <style>{`
      @keyframes kin-in { from { opacity: 0; transform: translateY(6px) } }
      @keyframes kin-pop { from { transform: scale(0) } }
      .kin-in { animation: kin-in 300ms cubic-bezier(.23,1,.32,1) }
      .kin-pop { animation: kin-pop 280ms cubic-bezier(.34,1.56,.64,1) }
      @media (prefers-reduced-motion: reduce) { .kin-in, .kin-pop { animation: none } }
    `}</style>
  );
}
