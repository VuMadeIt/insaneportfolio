"use client";

import { useEffect, useRef, useState } from "react";
import { FELL, H, START, W, draw, jump, nico, run, step } from "./game";

type Mode = "idle" | "clip" | "count" | "play" | "over" | "sent";

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
const YOU = "#2fbf71";
const NICO = "#fff";

export function Sketch() {
  const [mode, setMode] = useState<Mode>("idle");
  const [count, setCount] = useState(3);
  const [metres, setMetres] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef(run(START));

  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    c.setTransform(2, 0, 0, 2, 0, 0);
    if (mode === "idle") return draw(c, run(250), NICO);
    if (mode === "over" || mode === "sent") return;

    if (mode === "count") {
      player.current = run(START);
      draw(c, player.current, YOU);
      let n = 3;
      const t = setInterval(() => {
        n -= 1;
        if (n) setCount(n);
        else setMode("play");
      }, 600);
      return () => clearInterval(t);
    }

    const r = mode === "clip" ? run(40) : player.current;
    let raf = 0;
    let last = performance.now();
    let owed = 0;
    const tick = (now: number) => {
      owed += Math.min(now - last, 60);
      last = now;
      for (; owed >= 1000 / 60; owed -= 1000 / 60) {
        if (mode === "clip") nico(r);
        step(r);
      }
      draw(c, r, mode === "clip" ? NICO : YOU);
      if (!r.dead) {
        raf = requestAnimationFrame(tick);
      } else if (mode === "clip") {
        setCount(3);
        setMode("count");
      } else {
        setMetres(Math.max(0, Math.round((r.x - FELL - 84) / 20)));
        setMode("over");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const again = () => {
    setCount(3);
    setMode("count");
  };
  const yours = mode === "count" || mode === "play";

  return (
    <div className="flex h-full select-none flex-col bg-white text-[#111] [font-family:Geist,Helvetica,Arial,sans-serif]">
      <div className="px-4 pb-3 pt-9">
        <p className="text-[17px] font-semibold tracking-[-0.02em]">
          {yours ? "You're playing" : "Nico sent you a clip"}
        </p>
        <p className="mt-0.5 text-[13px] text-[#666]">Roofline, 0:07</p>
      </div>

      <div className="relative mx-2 overflow-hidden rounded-[16px]">
        <canvas
          ref={canvas}
          width={W * 2}
          height={H * 2}
          className="block w-full"
          aria-label="A skater on rooftops"
        />
        {mode === "idle" && (
          <button
            type="button"
            onClick={() => setMode("clip")}
            aria-label="Play Nico's clip"
            className="group absolute inset-0 grid place-items-center focus-visible:outline-none"
          >
            <span
              className={`grid h-[68px] w-[68px] place-items-center rounded-full bg-white group-active:scale-95 ${press}`}
            >
              <svg width="24" height="26" viewBox="0 0 24 26" aria-hidden="true">
                <path d="M4 2l19 11L4 24z" fill="#111" />
              </svg>
            </span>
          </button>
        )}
        {mode === "clip" && (
          <div className="absolute inset-x-3 bottom-3 h-1 overflow-hidden rounded-full bg-white/40">
            <div className="wd-bar h-full origin-left bg-white" />
          </div>
        )}
        {mode === "count" && (
          <p
            key={count}
            aria-live="assertive"
            className="wd-count pointer-events-none absolute inset-x-0 top-[24%] text-center text-[84px] font-bold leading-none text-white"
          >
            {count}
          </p>
        )}
        {yours && (
          <button
            type="button"
            aria-label="Jump"
            autoFocus
            onPointerDown={() => mode === "play" && jump(player.current)}
            onKeyDown={(e) => {
              if (e.key !== " " && e.key !== "Enter") return;
              e.preventDefault();
              if (mode === "play" && !e.repeat) jump(player.current);
            }}
            className="absolute inset-0 touch-none focus-visible:outline-none"
          />
        )}
      </div>

      <div className="mt-auto px-4 pb-5 pt-3">
        {mode === "over" ? (
          <>
            <p className="text-[17px] font-semibold leading-[1.25] tracking-[-0.02em]" aria-live="polite">
              {metres ? `You got ${metres} m further than Nico.` : "Same gap. Nico is going to love this."}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[15px] font-medium">
              <button
                type="button"
                onClick={again}
                className={`h-12 rounded-full border border-[#ddd] ${press} ${ring}`}
              >
                Again
              </button>
              <button
                type="button"
                onClick={() => setMode("sent")}
                className={`h-12 rounded-full bg-[#111] text-white ${press} ${ring}`}
              >
                Send it back
              </button>
            </div>
          </>
        ) : mode === "sent" ? (
          <>
            <p className="text-[17px] font-semibold leading-[1.25] tracking-[-0.02em]" aria-live="polite">
              Sent. Nico&apos;s copy starts right before you fell.
            </p>
            <button
              type="button"
              onClick={again}
              className={`mt-3 h-12 w-full rounded-full border border-[#ddd] text-[15px] font-medium ${press} ${ring}`}
            >
              Play it again
            </button>
          </>
        ) : (
          <p className="pb-4 text-[15px] leading-[1.35] text-[#444]" aria-live="polite">
            {mode === "idle"
              ? "Watch it to the end."
              : mode === "clip"
                ? "Nico's doing well, actually."
                : "Tap the game to jump. Space works too."}
          </p>
        )}
      </div>
      <style>{`
        @keyframes wd-bar { from { transform: scaleX(0) } }
        @keyframes wd-count { from { transform: scale(1.35); opacity: 0 } }
        .wd-bar { animation: wd-bar 7s linear both }
        .wd-count { animation: wd-count 240ms cubic-bezier(.23,1,.32,1) }
        @media (prefers-reduced-motion: reduce) { .wd-count { animation: none } }
      `}</style>
    </div>
  );
}
