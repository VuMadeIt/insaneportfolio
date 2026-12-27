"use client";

import { useState } from "react";

type Friend = { name: string; days: number; bg: string; skin: string; hair: string; cut: number };

const skins = ["#f3c9a5", "#8a5a3c", "#d99f73", "#5f3b28", "#ffdcc0"] as const;
const hairs = ["#2a1a12", "#111111", "#6b3a1e", "#d9a441", "#8c2f1b"] as const;
const walls = ["#ff8f5a", "#69b7ff", "#ffd84d", "#7ad69b", "#c79bff", "#ff86a8"] as const;

const make = (name: string, days: number, i: number): Friend => ({
  name,
  days,
  bg: walls[(i * 5 + (i >> 2)) % 6] ?? walls[0],
  skin: skins[(i * 3 + (i >> 1)) % 5] ?? skins[0],
  hair: hairs[(i * 2 + (i >> 2)) % 5] ?? hairs[0],
  cut: (i * 7 + (i >> 1)) % 4,
});

const first: Friend[] = (
  [
    ["mom", 0],
    ["amy", 0],
    ["jo", 1],
    ["priya", 2],
    ["sam", 0],
    ["eli", 5],
    ["dev", 71],
    ["nana", 3],
    ["kit", 12],
    ["zoe", 1],
    ["leo", 0],
    ["ana", 44],
    ["ben", 6],
    ["ruth", 2],
    ["omar", 19],
    ["ivy", 0],
    ["cam", 118],
    ["lena", 4],
    ["theo", 9],
    ["max", 1],
  ] as const
).map(([n, d], i) => make(n, d, i));
const mei = make("mei", 0, 21);

const ago = (d: number) => (d === 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`);
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb800]";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";

function Face({ f, asleep }: { f: Friend; asleep?: boolean }) {
  return (
    <svg viewBox="0 0 60 60" className="block h-full w-full" aria-hidden="true">
      <path d="M0 0h60v60H0z" fill={asleep ? "#3a3a3d" : f.bg} />
      {f.cut === 1 && <path d="M12 60V28a18 18 0 0 1 36 0v32z" fill={f.hair} />}
      {f.cut === 3 && (
        <>
          <circle cx="16" cy="18" r="8" fill={f.hair} />
          <circle cx="44" cy="18" r="8" fill={f.hair} />
        </>
      )}
      <path d="M14 60q2-12 16-12t16 12z" fill="#fff" opacity=".85" />
      <circle cx="30" cy="32" r="14" fill={f.skin} />
      {f.cut === 0 && <path d="M15 30q0-16 15-16t15 16q-8-8-15-8t-15 8z" fill={f.hair} />}
      {f.cut === 1 && <path d="M16 31q1-14 14-14t14 14q-4-7-14-7t-14 7z" fill={f.hair} />}
      {f.cut === 2 && <path d="M15 28q-2-12 7-12 8-6 16 0 9 0 7 12-4-6-15-6t-15 6z" fill={f.hair} />}
      {f.cut === 3 && <path d="M16 29q2-13 14-13t14 13q-7-6-14-6t-14 6z" fill={f.hair} />}
      {asleep ? (
        <path
          d="M22 34q3 2.5 6 0M32 34q3 2.5 6 0"
          fill="none"
          stroke="#111"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx="25" cy="33" r="1.9" fill="#111" />
          <circle cx="35" cy="33" r="1.9" fill="#111" />
        </>
      )}
      <path
        d={asleep ? "M28 40h4" : "M26 38.500q4 4 8 0"}
        fill="none"
        stroke="#111"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Sketch() {
  const [spots, setSpots] = useState(first);
  const [picked, setPicked] = useState<number | null>(null);
  const [resting, setResting] = useState<Friend[]>([]);
  const [asking, setAsking] = useState<Friend | null>(mei);
  const [later, setLater] = useState(false);
  const who = picked === null ? undefined : spots[picked];
  const latest = resting[resting.length - 1];

  const swap = () => {
    if (picked === null || !who || !asking) return;
    setSpots(spots.map((s, i) => (i === picked ? { ...asking, days: 0 } : s)));
    setResting([...resting.filter((r) => r.name !== asking.name), who]);
    setAsking(null);
    setPicked(null);
    setLater(false);
  };

  return (
    <div className="flex h-full flex-col bg-[#141416] px-4 pb-5 pt-8 text-white [font-family:Helvetica,Arial,sans-serif]">
      <div className="flex min-h-[74px] items-center gap-3">
        {asking ? (
          <>
            <span
              key={asking.name}
              className="locket-pop h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[18px] outline-[3px] outline-offset-2 outline-[#ffb800]"
            >
              <Face f={asking} />
            </span>
            <p className="text-[17px] font-bold leading-[1.2] tracking-[-0.02em]">
              {later ? `${asking.name} sent you a locket` : `${asking.name} wants to be friends`}
              <span className="mt-1 block text-[13px] font-normal tracking-normal text-white/65">
                All 20 spots are taken. Who could rest?
              </span>
            </p>
          </>
        ) : (
          <p className="text-[21px] font-bold leading-[1.15] tracking-[-0.03em]" aria-live="polite">
            {latest?.name} is resting.
            <span className="mt-1 block text-[14px] font-normal tracking-normal text-white/65">
              Nobody gets told, and nothing&apos;s deleted.
            </span>
          </p>
        )}
      </div>

      <div className="mt-5 grid grid-cols-5 gap-x-2 gap-y-2.5">
        {spots.map((f, i) => (
          <button
            key={f.name}
            type="button"
            disabled={!asking}
            aria-pressed={picked === i}
            aria-label={`${f.name}, last locket ${ago(f.days)}`}
            onClick={() => setPicked(picked === i ? null : i)}
            className={`flex flex-col items-center gap-1 text-[12px] ${press} ${ring}`}
          >
            <span
              className={`block aspect-square w-full overflow-hidden rounded-[15px] ${picked === i ? "outline-[3px] outline-offset-2 outline-[#ffb800]" : ""} ${f.days === 0 && f.name === spots[i]?.name && resting.length > 0 && !first.includes(f) ? "locket-pop" : ""}`}
              style={{ opacity: asking && picked !== i ? Math.max(0.45, 1 - f.days / 90) : 1 }}
            >
              <Face f={f} />
            </span>
            {f.name}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-4">
        {who ? (
          <div className="locket-up">
            <p className="text-[15px] leading-[1.35]" aria-live="polite">
              <b>{who.name}</b>, last locket {ago(who.days)}.{" "}
              {who.name === "mom"
                ? "Are you sure? It's your mom."
                : who.days < 8
                  ? "You two talk all the time."
                  : `If ${who.name} sends you one, you'll get it and they can have a spot back.`}
            </p>
            <button
              type="button"
              onClick={swap}
              className={`mt-3 h-12 w-full rounded-full bg-[#ffb800] text-[16px] font-bold text-black ${press} ${ring}`}
            >
              Let {who.name} rest
            </button>
          </div>
        ) : asking ? (
          <p className="pb-3 text-center text-[14px] text-white/65">
            The faded ones haven&apos;t sent anything in a while.
          </p>
        ) : (
          latest && (
            <div className="flex items-center gap-3">
              <span className="flex -space-x-2">
                {resting.slice(-3).map((r) => (
                  <span
                    key={r.name}
                    className="locket-pop h-12 w-12 overflow-hidden rounded-[14px] border-2 border-[#141416]"
                  >
                    <Face f={r} asleep />
                  </span>
                ))}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSpots(spots.map((s) => (s.days > 10 ? { ...s, days: s.days + 30 } : s)));
                  setAsking({ ...latest, days: 0 });
                  setLater(true);
                }}
                className={`h-12 flex-1 rounded-full bg-[#2b2b2f] text-[15px] font-bold ${press} ${ring}`}
              >
                Skip a month
              </button>
            </div>
          )
        )}
      </div>
      <style>{`
        @keyframes locket-pop { from { transform: scale(.4); opacity: 0 } }
        @keyframes locket-up { from { transform: translateY(14px); opacity: 0 } }
        .locket-pop { animation: locket-pop 360ms cubic-bezier(.34,1.56,.64,1) }
        .locket-up { animation: locket-up 220ms cubic-bezier(.23,1,.32,1) }
        @media (prefers-reduced-motion: reduce) { .locket-pop, .locket-up { animation: none } }
      `}</style>
    </div>
  );
}
