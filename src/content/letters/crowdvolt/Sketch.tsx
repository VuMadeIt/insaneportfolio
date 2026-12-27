"use client";

import { useEffect, useRef, useState } from "react";

/** Minutes after 10:30 PM. */
const sellers = [
  { t: 40, price: 75, says: "Dara wants what they paid" },
  { t: 80, price: 58, says: "Theo can only find one shoe" },
  { t: 125, price: 40, says: "Jo sat down on the couch" },
  { t: 170, price: 30, says: "Priya's train got cancelled" },
  { t: 215, price: 15, says: "Sam is already in bed" },
];
const END = 250;
const TOP = 90;
const W = 320;
const H = 300;
const X = (t: number) => 16 + (t / END) * (W - 32);
const Y = (d: number) => H - 26 - (d / TOP) * (H - 46);
const clock = (t: number) => {
  const m = 22 * 60 + 30 + Math.round(t / 5) * 5;
  const h = Math.floor(m / 60) % 24;
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")}`;
};
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";

export function Sketch() {
  const [open, setOpen] = useState(65);
  const [stop, setStop] = useState({ t: 210, d: 25 });
  const [now, setNow] = useState<number | null>(null);
  const [grab, setGrab] = useState<"open" | "stop" | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const offer = (t: number) => Math.round(open + (stop.d - open) * (t / stop.t));
  const hit = sellers.find((s) => s.t <= stop.t && offer(s.t) >= s.price);
  const finish = hit ? hit.t : stop.t;
  const done = now !== null && now >= finish;
  const running = now !== null && !done;
  const heard = now === null ? [] : sellers.filter((s) => s.t <= Math.min(now, finish));
  const last = heard[heard.length - 1];

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let before = performance.now();
    const tick = (at: number) => {
      const by = ((at - before) / 1000) * 32;
      before = at;
      setNow((n) => (n === null ? null : Math.min(n + by, finish)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, finish]);

  const drag = (e: React.PointerEvent) => {
    const b = svg.current?.getBoundingClientRect();
    if (!grab || !b) return;
    const d = clamp(
      Math.round((((H - 26) / H - (e.clientY - b.top) / b.height) * H * TOP) / (H - 46)),
      5,
      TOP,
    );
    if (grab === "open") {
      setOpen(d);
      setStop((s) => ({ ...s, d: Math.min(s.d, d) }));
    } else {
      const x = ((e.clientX - b.left) / b.width) * W;
      setStop({ t: clamp(Math.round((((x - 16) / (W - 32)) * END) / 5) * 5, 45, END), d: Math.min(d, open) });
    }
  };

  const keys = (which: "open" | "stop") => (e: React.KeyboardEvent) => {
    const up = e.key === "ArrowUp" ? 5 : e.key === "ArrowDown" ? -5 : 0;
    const side = e.key === "ArrowRight" ? 15 : e.key === "ArrowLeft" ? -15 : 0;
    if (!up && !side) return;
    e.preventDefault();
    if (which === "open") setOpen((o) => clamp(o + up, stop.d, TOP));
    else setStop((s) => ({ t: clamp(s.t + side, 45, END), d: clamp(s.d + up, 5, open) }));
  };

  const handle = (which: "open" | "stop", t: number, d: number, label: string) => (
    <g
      role="slider"
      tabIndex={now === null ? 0 : -1}
      aria-label={label}
      aria-valuenow={d}
      aria-valuemin={5}
      aria-valuemax={TOP}
      aria-valuetext={`$${d} at ${clock(t)}`}
      onKeyDown={keys(which)}
      onPointerDown={(e) => {
        if (now !== null) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setGrab(which);
      }}
      className="cv-handle cursor-grab touch-none outline-none active:cursor-grabbing"
    >
      <circle cx={X(t)} cy={Y(d)} r="24" fill="transparent" />
      <circle className="cv-dot" cx={X(t)} cy={Y(d)} r={now === null ? 11 : 5} fill="#fff" />
    </g>
  );

  return (
    <div className="flex h-full select-none flex-col bg-black text-white [font-family:Helvetica,Arial,sans-serif]">
      <div className="bg-[linear-gradient(#5a0ca8,#000)] px-5 pb-1 pt-10">
        <p className="text-[14px] text-white/75">Doors were at 10. It&apos;s sold out.</p>
        <p className="mt-1.5 text-[26px] leading-[1.1] tracking-[-0.03em]" aria-live="polite">
          {now === null ? (
            <>
              ${open} now, ${stop.d} by {clock(stop.t)}.
            </>
          ) : done ? (
            hit ? (
              <>
                You&apos;re in. ${hit.price} at {clock(hit.t)}.
              </>
            ) : (
              <>It&apos;s {clock(stop.t)}. Go to bed.</>
            )
          ) : (
            <span className="tabular-nums">
              {clock(now)}, you&apos;d pay ${offer(now)}.
            </span>
          )}
        </p>
      </div>

      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 block w-full"
        onPointerMove={drag}
        onPointerUp={() => setGrab(null)}
        onPointerCancel={() => setGrab(null)}
      >
        {[30, 90, 150, 210].map((t) => (
          <g key={t}>
            <path d={`M${X(t)} 10V${H - 26}`} stroke="#fff" strokeOpacity=".13" />
            <text x={X(t)} y={H - 8} textAnchor="middle" fontSize="11.5" fill="#fff" fillOpacity=".65">
              {clock(t)}
            </text>
          </g>
        ))}
        <path
          d={`M${X(0)} ${Y(open)}L${X(stop.t)} ${Y(stop.d)}V${Y(0)}H${X(0)}z`}
          fill="#9a1bff"
          fillOpacity={now === null ? 0.35 : 0.2}
        />
        <path
          d={`M${X(0)} ${Y(open)}L${X(stop.t)} ${Y(stop.d)}`}
          stroke="#b14dff"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {handle("open", 0, open, "What you'd pay now")}
        {handle("stop", stop.t, stop.d, "When you'd give up, and what you'd pay then")}
        {heard.map((s) => (
          <g key={s.t} className="cv-pop">
            <rect
              x={X(s.t) - 19}
              y={Y(s.price) - 11}
              width="38"
              height="22"
              rx="11"
              fill={done && s === hit ? "#fff" : "#2b2b30"}
            />
            <text
              x={X(s.t)}
              y={Y(s.price) + 4.5}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={done && s === hit ? "#000" : "#fff"}
            >
              ${s.price}
            </text>
          </g>
        ))}
        {running && now !== null && (
          <circle cx={X(now)} cy={Y(offer(now))} r="8" fill="#fff" stroke="#9a1bff" strokeWidth="4" />
        )}
      </svg>

      <div className="mt-auto px-5 pb-6">
        {now === null ? (
          <>
            <p className="text-[15px] leading-[1.35] text-white/80">
              Drag the two dots. Your offer drops on its own as the night goes.
            </p>
            <button
              type="button"
              onClick={() => setNow(0)}
              className={`mt-4 h-[52px] w-full rounded-full bg-[#9a1bff] text-[16px] font-bold ${press} ${ring}`}
            >
              Put it in
            </button>
          </>
        ) : (
          <>
            <p className="text-[15px] leading-[1.35] text-white/80" aria-live="polite">
              {done && !hit
                ? "Your offer went to bed too. You paid nothing."
                : last
                  ? `${last.says}. $${last.price}.`
                  : "Everyone with a ticket still thinks they're going."}
            </p>
            {done && (
              <button
                type="button"
                onClick={() => setNow(null)}
                className={`cv-up mt-4 h-[52px] w-full rounded-full bg-white text-[16px] font-bold text-black ${press} ${ring}`}
              >
                {hit ? "Try for cheaper" : "Try a braver line"}
              </button>
            )}
          </>
        )}
      </div>
      <style>{`
        @keyframes cv-pop { from { transform: scale(.4); opacity: 0 } }
        @keyframes cv-up { from { transform: translateY(10px); opacity: 0 } }
        .cv-pop { animation: cv-pop 260ms cubic-bezier(.34,1.56,.64,1); transform-box: fill-box; transform-origin: center }
        .cv-up { animation: cv-up 220ms cubic-bezier(.23,1,.32,1) }
        .cv-handle:focus-visible .cv-dot { stroke: #b14dff; stroke-width: 5 }
        @media (prefers-reduced-motion: reduce) { .cv-pop, .cv-up { animation: none } }
      `}</style>
    </div>
  );
}
