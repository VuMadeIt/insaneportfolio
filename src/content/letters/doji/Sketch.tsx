"use client";

import { useRef, useState } from "react";

const GROUND = 408;
const CX = 160;
const TORSO = 104;
const GUESS = { leg: 196, hip: 27 };
/** Trousers keep the length and hip they were sewn with. 2 units is 1 cm. */
const trousers = [
  { name: "Wide", length: 180, hip: 37, hem: 27, color: "#23252b" },
  { name: "Straight", length: 164, hip: 34, hem: 17, color: "#6f7d5e" },
  { name: "Cropped", length: 136, hip: 40, hem: 21, color: "#a5452f" },
] as const;

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";

export function Sketch() {
  const [you, setYou] = useState(GUESS);
  const [pair, setPair] = useState(0);
  const [kept, setKept] = useState(false);
  const [peek, setPeek] = useState(false);
  const [grab, setGrab] = useState<"leg" | "hip" | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const body = peek ? GUESS : you;
  const cut = trousers[pair] ?? trousers[0];
  const waist = GROUND - 12 - body.leg;
  const shoulder = waist - TORSO + 8;
  const hem = Math.min(waist + cut.length, GROUND - 5);
  const extra = Math.max(0, waist + cut.length - (GROUND - 5));
  const tight = Math.max(0, body.hip + 3 - cut.hip);
  const side = Math.max(cut.hip, body.hip + 3);
  const touched = you.leg !== GUESS.leg || you.hip !== GUESS.hip;
  const gap = GROUND - 12 - (waist + cut.length);

  const long = Math.round(extra / 2);
  const verdict =
    tight > 0
      ? long > 1
        ? `Tight at the hip, and ${long} cm too long.`
        : `Tight at the hip by about ${Math.max(1, tight)} cm.`
      : long > 1
        ? `${long} cm too long. You'd need them hemmed.`
        : gap > 14
          ? "They stop above your ankle."
          : "These fit you.";

  const drag = (e: React.PointerEvent) => {
    const b = svg.current?.getBoundingClientRect();
    if (!grab || !b) return;
    const x = ((e.clientX - b.left) / b.width) * 320;
    const y = ((e.clientY - b.top) / b.height) * 430;
    if (grab === "leg") setYou((s) => ({ ...s, leg: Math.round(clamp(GROUND - 12 - y, 132, 204)) }));
    else setYou((s) => ({ ...s, hip: Math.round(clamp(x - CX - 14, 22, 44)) }));
  };

  const keys = (which: "leg" | "hip") => (e: React.KeyboardEvent) => {
    const by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    if (which === "leg") setYou((s) => ({ ...s, leg: clamp(s.leg + by * 4, 132, 204) }));
    else setYou((s) => ({ ...s, hip: clamp(s.hip + by * 2, 22, 44) }));
  };

  const start = (which: "leg" | "hip") => (e: React.PointerEvent<SVGGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setGrab(which);
    setKept(false);
  };

  const leg = (dir: 1 | -1) => {
    const x = (n: number) => CX + dir * n;
    const cuff = cut.hem + (side - cut.hip) * 0.8;
    const foot = 13 + body.hip * 0.4;
    return (
      <g key={dir}>
        <path
          d={`M${x(foot - 6)} ${waist + 60}L${x(foot - 5)} ${GROUND - 6}H${x(foot + 6)}L${x(foot + 9)} ${waist + 60}z`}
          fill="#8d5a3b"
        />
        <path
          d={`M${x(foot - 9)} ${GROUND - 11}q${dir * 9}-5 ${dir * 17} 0l${dir * 9} 8q0 5 ${dir * -5} 5h${dir * -20}z`}
          fill="#111"
        />
        <path
          d={`M${CX} ${waist - 6}H${x(side * 0.82)}Q${x(side + 2)} ${waist + 16} ${x(side)} ${waist + 40}L${x(foot + cuff / 2 + 3)} ${hem}H${x(foot - cuff / 2 + 1)}L${CX} ${waist + 46}z`}
          fill={cut.color}
        />
        {Array.from({ length: Math.min(4, Math.ceil(extra / 9)) }, (_, i) => (
          <path
            key={i}
            d={`M${x(foot - cuff / 2 - 1)} ${hem - 3 - i * 8}q${(dir * cuff) / 2} ${7 - i} ${dir * (cuff + 6)} -2`}
            fill="none"
            stroke="#fff"
            strokeOpacity=".45"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ))}
        {tight > 0 &&
          [0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${x(side - 3)} ${waist + 24 + i * 8}q${dir * -10}-1 ${dir * -(9 + tight)} ${4 - i * 3}`}
              fill="none"
              stroke="#fff"
              strokeOpacity=".55"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ))}
      </g>
    );
  };

  const chest = 25 + body.hip * 0.42;
  const low = Math.max(39, body.hip + 8);
  const handle = "cursor-grab touch-none outline-none active:cursor-grabbing dj-handle";

  return (
    <div className="flex h-full select-none flex-col bg-white text-black [font-family:'Times_New_Roman',Times,serif]">
      <p className="px-5 pt-10 text-center text-[27px] leading-none tracking-[-0.05em]" aria-live="polite">
        {peek ? "Our guess" : kept ? "That's you, then" : touched ? "Better?" : "Is this you?"}
      </p>
      <svg
        ref={svg}
        viewBox="0 0 320 430"
        className="mx-auto mt-1 block w-full"
        role="group"
        aria-label="A person in a blue shirt and trousers"
        onPointerMove={drag}
        onPointerUp={() => setGrab(null)}
        onPointerCancel={() => setGrab(null)}
      >
        <ellipse cx={CX} cy={GROUND + 3} rx="62" ry="5" fill="#eee" />
        {leg(-1)}
        {leg(1)}
        <path d={`M${CX - 8} ${shoulder - 14}h16v22h-16z`} fill="#7a4b30" />
        <path
          d={`M${CX - chest + 5} ${shoulder + 8}q-22 34-20 88l15 3q4-42 16-66zM${CX + chest - 5} ${shoulder + 8}q22 34 20 88l-15 3q-4-42-16-66z`}
          fill="#a9bfe9"
        />
        <path
          d={`M${CX - chest - 14} ${shoulder + 97}l14 2-3 12q-6 3-10-2zM${CX + chest + 14} ${shoulder + 97}l-14 2 3 12q6 3 10-2z`}
          fill="#8d5a3b"
        />
        <path
          d={`M${CX - 11} ${shoulder - 1}L${CX - chest} ${shoulder + 6}Q${CX - chest - 1} ${shoulder + 50} ${CX - low} ${waist + 22}Q${CX} ${waist + 34} ${CX + low} ${waist + 18}Q${CX + chest + 1} ${shoulder + 50} ${CX + chest} ${shoulder + 6}L${CX + 11} ${shoulder - 1}L${CX} ${shoulder + 14}z`}
          fill="#bcd0f5"
        />
        <path d={`M${CX} ${shoulder + 14}V${waist + 28}`} stroke="#8fa9da" strokeWidth="1.5" />
        <path
          d={`M${CX - 12} ${shoulder - 4}l12 18-15 8-7-20zM${CX + 12} ${shoulder - 4}l-12 18 15 8 7-20z`}
          fill="#d3e0fa"
        />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={CX + 4} cy={shoulder + 34 + i * 24} r="1.6" fill="#fff" />
        ))}
        <circle cx={CX + 15} cy={shoulder - 46} r="9" fill="#1a1413" />
        <ellipse cx={CX} cy={shoulder - 27} rx={12.5 + body.hip * 0.09} ry="19" fill="#8d5a3b" />
        <path d={`M${CX - 16} ${shoulder - 27}q-2-23 16-23t16 23q-5-11-16-12t-16 12z`} fill="#1a1413" />
        <path d={`M${CX - 17} ${shoulder - 31}h34v3l-4 7h-10l-3-5-3 5h-10l-4-7z`} fill="#111" />
        <path
          d={`M${CX - 4} ${shoulder - 14}q4 3 8 0`}
          stroke="#5a2c1c"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {!kept && !peek && (
          <>
            <g
              role="slider"
              tabIndex={0}
              aria-label="Leg length"
              aria-valuenow={Math.round(you.leg / 2)}
              aria-valuemin={66}
              aria-valuemax={102}
              onKeyDown={keys("leg")}
              onPointerDown={start("leg")}
              className={handle}
            >
              <path d={`M52 ${waist}H${CX - side - 8}`} stroke="#111" strokeDasharray="2 4" />
              <circle cx="38" cy={waist} r="26" fill="transparent" />
              <circle className="dj-dot" cx="38" cy={waist} r="15" fill="#111" />
              <path
                d={`M34 ${waist - 3}l4-4 4 4M34 ${waist + 3}l4 4 4-4`}
                stroke="#fff"
                strokeWidth="1.7"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g
              role="slider"
              tabIndex={0}
              aria-label="Hips"
              aria-valuenow={you.hip}
              aria-valuemin={22}
              aria-valuemax={44}
              onKeyDown={keys("hip")}
              onPointerDown={start("hip")}
              className={handle}
            >
              <circle cx={CX + side + 26} cy={waist + 34} r="26" fill="transparent" />
              <circle className="dj-dot" cx={CX + side + 26} cy={waist + 34} r="15" fill="#111" />
              <path
                d={`M${CX + side + 23} ${waist + 30}l-4 4 4 4M${CX + side + 29} ${waist + 30}l4 4-4 4`}
                stroke="#fff"
                strokeWidth="1.7"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </>
        )}
      </svg>

      <div className="mt-auto px-5 pb-5">
        <p className="text-center text-[17px] leading-[1.2] tracking-[-0.02em]" aria-live="polite">
          {!touched && !peek ? "Pull the legs and hips until it is." : verdict}
        </p>
        <div className="mt-2.5 flex justify-center gap-1.5">
          {trousers.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={pair === i}
              onClick={() => setPair(i)}
              className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-[15px] ${pair === i ? "border-black" : "border-[#ddd]"} ${press} ${ring}`}
            >
              <span className="h-3.5 w-3.5 rounded-full" style={{ background: t.color }} />
              {t.name}
            </button>
          ))}
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[16px]">
          <button
            type="button"
            disabled={!touched}
            onPointerDown={() => setPeek(true)}
            onPointerUp={() => setPeek(false)}
            onPointerLeave={() => setPeek(false)}
            onPointerCancel={() => setPeek(false)}
            onKeyDown={(e) => (e.key === " " || e.key === "Enter") && setPeek(true)}
            onKeyUp={() => setPeek(false)}
            onBlur={() => setPeek(false)}
            className={`h-11 touch-none rounded-full border border-[#ddd] disabled:text-[#767676] ${press} ${ring}`}
          >
            Hold for our guess
          </button>
          <button
            type="button"
            onClick={() => setKept(!kept)}
            className={`h-11 rounded-full bg-black text-white ${press} ${ring}`}
          >
            {kept ? "Change it" : "That's me"}
          </button>
        </div>
      </div>
      <style>{`
        .dj-handle:focus-visible .dj-dot { stroke: #7d9fe6; stroke-width: 4 }
      `}</style>
    </div>
  );
}
