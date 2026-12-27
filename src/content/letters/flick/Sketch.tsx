"use client";

import { useRef, useState } from "react";
import { films } from "./films";

const type = { fontFamily: "'Courier New', Courier, monospace" };
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";

export function Sketch() {
  const [at, setAt] = useState(0);
  const [stayed, setStayed] = useState<number[]>([]);
  const [vote, setVote] = useState<number | null>(null);
  const from = useRef<number | null>(null);
  const [dx, setDx] = useState(0);
  const film = films[at];
  const won = vote === null ? undefined : films[vote];

  const next = (stay: boolean) => {
    if (stay) setStayed([...stayed, at]);
    setAt(at + 1);
    setDx(0);
  };

  return (
    <div className="flex h-full select-none flex-col bg-[#c92f20] px-4 pb-5 pt-9 text-white [font-family:Helvetica,Arial,sans-serif]">
      {film ? (
        <>
          <p className="self-start bg-[#f6f1e6] px-2 py-1 text-[13px] font-bold text-black" style={type}>
            {at === 0 ? "it's already on" : `channel ${at + 1} of ${films.length}`}
          </p>
          <div
            className="relative mt-4 cursor-grab touch-pan-y active:cursor-grabbing"
            onPointerDown={(e) => {
              from.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (from.current !== null) setDx(e.clientX - from.current);
            }}
            onPointerUp={() => {
              if (from.current === null) return;
              from.current = null;
              if (Math.abs(dx) > 60) next(false);
              else setDx(0);
            }}
            onPointerCancel={() => {
              from.current = null;
              setDx(0);
            }}
          >
            <div className="rounded-[22px] bg-[#17110f] p-3 pb-8">
              <div className="overflow-hidden rounded-[12px] bg-black">
                <svg
                  key={at}
                  viewBox="0 0 160 100"
                  role="img"
                  aria-label={film.first}
                  className="fl-on block w-full"
                  style={{ transform: `translateX(${dx}px)` }}
                >
                  {film.scene}
                </svg>
              </div>
            </div>
            <span className="absolute bottom-3 right-5 h-2.5 w-2.5 rounded-full bg-[#5ee08a]" />
            <span className="absolute -bottom-2 left-8 h-2 w-8 bg-[#17110f]" />
            <span className="absolute -bottom-2 right-8 h-2 w-8 bg-[#17110f]" />
          </div>
          <div className="mt-7" aria-live="polite">
            <p className="text-[22px] font-bold leading-[1.1] tracking-[-0.03em]">{film.title}</p>
            <p className="mt-1.5 text-[14px]">
              {film.by}, {film.length}
            </p>
          </div>
          <div className="mt-auto">
            <p className="mb-3 text-[14px]">
              {stayed.length ? `You stayed for ${stayed.length}.` : "Swipe the screen, or use these."}
            </p>
            <div className="grid grid-cols-2 gap-2 text-[16px] font-bold">
              <button
                type="button"
                onClick={() => next(false)}
                className={`h-14 rounded-[10px] bg-[#17110f] ${press} ${ring}`}
              >
                Flick
              </button>
              <button
                type="button"
                onClick={() => next(true)}
                className={`h-14 rounded-[10px] bg-[#f6f1e6] text-black ${press} ${ring}`}
              >
                Stay for this
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <p className="self-start bg-[#f6f1e6] px-2 py-1 text-[13px] font-bold text-black" style={type}>
            audience choice
          </p>
          <p className="mt-4 text-[27px] font-bold leading-[1.08] tracking-[-0.04em]" aria-live="polite">
            {won
              ? `One vote for ${won.title}.`
              : stayed.length
                ? "You can vote for the ones you stayed for."
                : "You flicked past all five. Tough crowd."}
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            {stayed.map((i) => {
              const f = films[i];
              return (
                f && (
                  <button
                    key={f.title}
                    type="button"
                    aria-pressed={vote === i}
                    onClick={() => setVote(i)}
                    className={`flex items-center gap-3 rounded-[10px] p-2 text-left ${vote === i ? "bg-[#f6f1e6] text-black" : "bg-[#17110f]"} ${press} ${ring}`}
                  >
                    <svg viewBox="0 0 160 100" className="w-[92px] shrink-0 rounded-[6px]" aria-hidden="true">
                      {f.scene}
                    </svg>
                    <span className="min-w-0 text-[15px] font-bold leading-tight">
                      {f.title}
                      <span className="mt-1 block text-[13px] font-normal">{f.by}</span>
                    </span>
                  </button>
                )
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setAt(0);
              setStayed([]);
              setVote(null);
            }}
            className={`mt-auto h-14 rounded-[10px] bg-[#17110f] text-[16px] font-bold ${press} ${ring}`}
          >
            Turn it back on
          </button>
        </>
      )}
      <style>{`
        @keyframes fl-on { from { opacity: 0; scale: 1 .04 } 55% { opacity: 1; scale: 1 .04 } }
        @keyframes fl-walk { from { transform: translateX(-34px) } to { transform: translateX(180px) } }
        @keyframes fl-bob { 50% { transform: translateY(-2px) rotate(-1.5deg) } }
        @keyframes fl-rise { from { transform: translateY(56px) } }
        @keyframes fl-row { 50% { transform: translate(6px, 1px) rotate(3deg) } }
        @keyframes fl-steam { 50% { transform: translateY(-4px) } }
        @keyframes fl-left { 0%, 15% { transform: none } 60%, 100% { transform: translateX(-24px) } }
        @keyframes fl-right { 0%, 15% { transform: none } 60%, 100% { transform: translateX(24px) } }
        @keyframes fl-blink { 50% { opacity: .2 } }
        @keyframes fl-swim { from { transform: translateX(-32px) } to { transform: translateX(96px) } }
        .fl-on { animation: fl-on 320ms cubic-bezier(.23,1,.32,1) }
        .fl-walk { animation: fl-walk 9s linear infinite }
        .fl-bob { animation: fl-bob 560ms ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100% }
        .fl-rise { animation: fl-rise 3.6s cubic-bezier(.23,1,.32,1) both }
        .fl-late { animation-delay: 1.8s }
        .fl-row { animation: fl-row 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 80% }
        .fl-steam { animation: fl-steam 3s ease-in-out infinite }
        .fl-left { animation: fl-left 5s cubic-bezier(.77,0,.18,1) both }
        .fl-right { animation: fl-right 5s cubic-bezier(.77,0,.18,1) both }
        .fl-blink { animation: fl-blink 1.4s steps(2) infinite }
        .fl-swim { animation: fl-swim 6s cubic-bezier(.23,1,.32,1) both }
        @media (prefers-reduced-motion: reduce) {
          [class*="fl-"] { animation: none }
          .fl-walk, .fl-swim { transform: translateX(70px) }
          .fl-left { transform: translateX(-24px) }
          .fl-right { transform: translateX(24px) }
        }
      `}</style>
    </div>
  );
}
