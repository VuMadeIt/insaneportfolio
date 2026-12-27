"use client";

import { useRef, useState } from "react";

type Mood = "cartoon" | "longing";
type Item = {
  id: string;
  title: string;
  kind: string;
  from: string;
  mood: Mood;
  weight: number;
  round?: boolean;
  bg: string;
  fg: string;
  tilt: number;
  art: React.ReactNode;
};

/** Made-up titles. Two of them came from someone else's profile on the same account. */
const items: Item[] = [
  {
    id: "broccoli",
    title: "Captain Broccoli",
    kind: "TV, 31 episodes",
    from: "Netflix",
    mood: "cartoon",
    weight: 31,
    bg: "#ffd23f",
    fg: "#1c5b2f",
    tilt: -6,
    art: (
      <>
        <path d="M43 70h14v30H43z" fill="#7dbb4b" />
        <circle cx="36" cy="60" r="14" fill="#2f8a46" />
        <circle cx="64" cy="60" r="14" fill="#2f8a46" />
        <circle cx="50" cy="48" r="17" fill="#2f8a46" />
        <circle cx="44" cy="56" r="3" fill="#fff" />
        <circle cx="56" cy="56" r="3" fill="#fff" />
        <path d="M43 76l-22 22 24-6z" fill="#e2452f" />
      </>
    ),
  },
  {
    id: "ferry",
    title: "The Last Ferry",
    kind: "Movie, watched twice",
    from: "Letterboxd",
    mood: "longing",
    weight: 9,
    bg: "#23405f",
    fg: "#f3e3c8",
    tilt: 4,
    art: (
      <>
        <circle cx="68" cy="42" r="10" fill="#f3e3c8" />
        <path d="M0 84h100v41H0z" fill="#16293f" />
        <path d="M22 74h50l-7 14H30zM34 64h24v10H34z" fill="#f3e3c8" />
        <path d="M60 95h16M56 103h24" stroke="#f3e3c8" strokeWidth="2" />
      </>
    ),
  },
  {
    id: "orange",
    title: "Half an Orange",
    kind: "Song, 24 plays",
    from: "Spotify",
    mood: "longing",
    weight: 12,
    round: true,
    bg: "#e9742b",
    fg: "#fff3df",
    tilt: 0,
    art: (
      <>
        <circle cx="50" cy="50" r="40" fill="#ffb35c" />
        <path d="M50 14v72M14 50h72M24.5 24.500l51 51M75.5 24.500l-51 51" stroke="#fff3df" strokeWidth="3" />
      </>
    ),
  },
  {
    id: "zero",
    title: "Pup Squad Zero",
    kind: "TV, 18 episodes",
    from: "Netflix",
    mood: "cartoon",
    weight: 18,
    bg: "#3aa7e0",
    fg: "#ffffff",
    tilt: 5,
    art: (
      <>
        <circle cx="50" cy="66" r="25" fill="#fff" />
        <path d="M27 52q-10 4-8 26 10 0 14-16zM73 52q10 4 8 26-10 0-14-16z" fill="#5b3b2a" />
        <circle cx="41" cy="63" r="3.5" fill="#222" />
        <circle cx="59" cy="63" r="3.5" fill="#222" />
        <ellipse cx="50" cy="74" rx="6" ry="4" fill="#222" />
      </>
    ),
  },
  {
    id: "letters",
    title: "Letters to R.",
    kind: "Book, finished",
    from: "Goodreads",
    mood: "longing",
    weight: 8,
    bg: "#efe3cf",
    fg: "#7a1f2b",
    tilt: -4,
    art: (
      <>
        <path d="M22 52h56v38H22z" fill="#fff" stroke="#7a1f2b" strokeWidth="2.5" />
        <path d="M22 52l28 22 28-22" fill="none" stroke="#7a1f2b" strokeWidth="2.5" />
      </>
    ),
  },
  {
    id: "platform",
    title: "Platform 2",
    kind: "Album, 40 plays",
    from: "Spotify",
    mood: "longing",
    weight: 10,
    round: true,
    bg: "#2a2238",
    fg: "#d9c5ff",
    tilt: 0,
    art: (
      <>
        <path d="M0 68h100v32H0z" fill="#4b3d66" />
        <path d="M12 34h50v34H12z" fill="#d9c5ff" />
        <path d="M18 40h12v14H18zM36 40h12v14H36z" fill="#2a2238" />
        <path d="M0 74h100" stroke="#ffd23f" strokeWidth="3" />
      </>
    ),
  },
];

const mono = { fontFamily: "ui-monospace, Consolas, monospace" };
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a0d18]";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";

/** One cover. Drag it off the card, or tap it. */
function Cover({ item, onOff }: { item: Item; onOff: () => void }) {
  const from = useRef<{ x: number; y: number } | null>(null);
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const end = () => {
    if (!from.current) return;
    from.current = null;
    setHeld(false);
    if (Math.hypot(at.x, at.y) > 70) onOff();
    setAt({ x: 0, y: 0 });
  };
  return (
    <button
      type="button"
      aria-label={`Take ${item.title} off`}
      onPointerDown={(e) => {
        from.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
        setHeld(true);
      }}
      onPointerMove={(e) => {
        if (from.current) setAt({ x: e.clientX - from.current.x, y: e.clientY - from.current.y });
      }}
      onPointerUp={end}
      onPointerCancel={() => {
        from.current = null;
        setHeld(false);
        setAt({ x: 0, y: 0 });
      }}
      onClick={(e) => {
        // A press that didn't move, or the keyboard.
        if (e.detail === 0 || Math.hypot(at.x, at.y) < 6) onOff();
      }}
      className={`relative flex touch-none cursor-grab select-none flex-col items-center active:cursor-grabbing ${ring} ${held ? "z-20" : "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"}`}
      style={{ transform: `translate(${at.x}px, ${at.y}px) rotate(${item.tilt + at.x / 14}deg)` }}
    >
      <span
        className={`block overflow-hidden ${item.round ? "h-[84px] w-[84px] rounded-full" : "h-[104px] w-[78px] rounded-[3px]"} ${held ? "shadow-[0_10px_18px_rgb(60_10_20/.35)]" : "shadow-[0_2px_5px_rgb(60_10_20/.25)]"}`}
        style={{ background: item.bg }}
      >
        <svg
          viewBox={item.round ? "0 0 100 100" : "0 0 100 133"}
          className="block h-full w-full"
          aria-hidden="true"
        >
          {!item.round && (
            <text x="50" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={item.fg}>
              {item.title}
            </text>
          )}
          {item.art}
          {item.round && <circle cx="50" cy="50" r="7" fill="#f5b3b8" />}
        </svg>
      </span>
    </button>
  );
}

export function Sketch() {
  const [off, setOff] = useState<string[]>([]);
  const [asking, setAsking] = useState<Item | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const [last, setLast] = useState<string[]>([]);
  const on = items.filter((i) => !off.includes(i.id));
  const sum = (m: Mood) => on.filter((i) => i.mood === m).reduce((n, i) => n + i.weight, 0);
  const era =
    on.length < 2 ? "mystery" : sum("cartoon") > sum("longing") ? "saturday cartoon" : "last ferry home";
  const sibling =
    asking && items.find((i) => i.id !== asking.id && i.from === "Netflix" && !off.includes(i.id));

  const take = (ids: string[], line: string) => {
    setOff([...off, ...ids]);
    setLast(ids);
    setSaid(line);
    setAsking(null);
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#f5b3b8] px-4 pb-4 pt-8 text-[#4a0d18] [font-family:Helvetica,Arial,sans-serif]">
      <p className="mx-auto bg-white px-2.5 py-1 text-[12px] font-bold" style={mono}>
        WHAT ERA AM I IN?
      </p>
      <div className="mt-5 flex h-[142px] flex-col items-center justify-center text-center text-[25px] font-bold leading-[0.95] tracking-[-0.05em]">
        <p>you&apos;re in your</p>
        <p
          key={era}
          aria-live="polite"
          className="shelf-pop my-1.5 text-[45px] uppercase leading-[0.86] tracking-[-0.065em]"
        >
          {era}
        </p>
        <p>era</p>
      </div>
      <p className="mt-3 text-center text-[13px]">
        {on.length === items.length
          ? "based on this week. drag off what isn't you"
          : `based on ${on.length} ${on.length === 1 ? "thing" : "things"}`}
      </p>

      <div className="mt-5 grid grid-cols-3 place-items-center gap-y-5">
        {items.map((i) =>
          off.includes(i.id) ? (
            <span
              key={i.id}
              className="h-[104px] w-[78px] rounded-[3px] border border-dashed border-[#4a0d18]/40"
            />
          ) : (
            <Cover
              key={i.id}
              item={i}
              onOff={() => {
                setSaid(null);
                setAsking(i);
              }}
            />
          ),
        )}
      </div>

      <div className="mt-auto flex min-h-[48px] items-center justify-between gap-3 text-[14px] leading-[1.3]">
        {said && (
          <>
            <span aria-live="polite">{said}</span>
            <button
              type="button"
              onClick={() => {
                setOff(off.filter((x) => !last.includes(x)));
                setSaid(null);
              }}
              className={`h-11 shrink-0 px-2 font-bold underline underline-offset-4 ${ring}`}
            >
              Undo
            </button>
          </>
        )}
      </div>

      {asking && (
        <div className="shelf-up absolute inset-x-0 bottom-0 z-30 bg-white px-4 pb-5 pt-5">
          <p className="text-[21px] font-bold leading-[1.1] tracking-[-0.04em]">{asking.title}, not you?</p>
          <p className="mb-4 mt-1 text-[13px]" style={mono}>
            {asking.kind}, from {asking.from}
          </p>
          <div className="flex flex-col gap-2 text-[15px] font-medium">
            {asking.from === "Netflix" ? (
              <button
                type="button"
                onClick={() =>
                  take(
                    [asking.id, ...(sibling ? [sibling.id] : [])],
                    sibling
                      ? `Took ${sibling.title} too, it's the same profile. That profile stays out from now on.`
                      : "That profile stays out from now on.",
                  )
                }
                className={`h-12 bg-[#4a0d18] px-4 text-left text-white ${press} ${ring}`}
              >
                Someone else&apos;s profile
              </button>
            ) : (
              <button
                type="button"
                onClick={() => take([asking.id], "Kept on your shelf, left out of this.")}
                className={`h-12 bg-[#4a0d18] px-4 text-left text-white ${press} ${ring}`}
              >
                I like it, it&apos;s just not my week
              </button>
            )}
            <button
              type="button"
              onClick={() => take([asking.id], `${asking.title} won't count this week.`)}
              className={`h-12 bg-[#fbe1e3] px-4 text-left ${press} ${ring}`}
            >
              I fell asleep with it on
            </button>
            <button type="button" onClick={() => setAsking(null)} className={`h-11 px-4 text-left ${ring}`}>
              No, put it back
            </button>
          </div>
        </div>
      )}
      <style>{`
        @keyframes shelf-pop { from { transform: scale(.82) rotate(-3deg); opacity: 0 } }
        @keyframes shelf-up { from { transform: translateY(100%) } }
        .shelf-pop { animation: shelf-pop 320ms cubic-bezier(.34,1.56,.64,1) }
        .shelf-up { animation: shelf-up 260ms cubic-bezier(.23,1,.32,1) }
        @media (prefers-reduced-motion: reduce) { .shelf-pop, .shelf-up { animation: none } }
      `}</style>
    </div>
  );
}
