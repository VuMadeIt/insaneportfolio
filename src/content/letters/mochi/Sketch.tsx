"use client";

import { useState } from "react";

type Spot = "scarf" | "weather" | "line";
const spots: Record<Spot, { said: string; drew: string; at: string }> = {
  scarf: { said: "red scarf", drew: "blue", at: "left-[20%] top-[49%] h-[13%] w-[33%]" },
  weather: { said: "snowing", drew: "rain", at: "left-0 top-0 h-[27%] w-[56%]" },
  line: { said: "\u201cwait!\u201d", drew: "french", at: "left-[60%] top-[7%] h-[22%] w-[38%]" },
};

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1ee63]";
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
const cut = {
  clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
};

const drops = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37) % 160,
  y: (i * 53) % 150,
  d: (i % 7) * -0.35,
}));

function Scene({ fixed, dragon }: { fixed: Spot[]; dragon: boolean }) {
  const scarf = fixed.includes("scarf") ? "#e5322d" : "#2f7bea";
  const snow = fixed.includes("weather");
  return (
    <svg
      viewBox="0 0 160 160"
      className="block w-full"
      role="img"
      aria-label="A girl running for a train at night"
    >
      <path d="M0 0h160v160H0z" fill="#1c2350" />
      <circle cx="128" cy="62" r="15" fill="#f6e7b0" opacity={snow ? 1 : 0.35} />
      <path d="M0 78h18V58h16v20h12V48h20v30h20V62h16v16h58v40H0z" fill="#131839" />
      <path d="M22 63h3v4h-3zM51 54h3v4h-3zM58 62h3v4h-3zM90 67h3v4h-3z" fill="#ffd76b" />
      {dragon ? (
        <g transform="translate(8 -13)">
          <g className="moc-pop">
            <path d="M160 92q-14-14-26 0t-26 0q-8-9-18-2 2 18 18 14 14 10 26 0t26 2z" fill="#3dbb6d" />
            <path d="M96 88l-3-9 9 6zM120 87l4-9 4 9zM142 85l4-9 4 9z" fill="#f2b632" />
            <circle cx="98" cy="93" r="2" fill="#fff" />
            <path d="M90 99l-14 5 13 1-9 6 15-6z" fill="#ff7a2f" />
          </g>
        </g>
      ) : (
        <g className="moc-train">
          <path d="M92 80h72v28H98q-8 0-8-10z" fill="#d9dee8" />
          <path d="M90 97h74v5H91z" fill="#e5322d" />
          <path d="M106 85h12v9h-12zM123 85h12v9h-12zM140 85h12v9h-12z" fill="#ffe08a" />
        </g>
      )}
      <path d="M0 108h160v52H0z" fill={snow ? "#dfe6f5" : "#3a4170"} />
      <path d="M0 113h160v3H0z" fill="#f0c03a" />
      <g className="moc-run">
        <path
          d="M62 116l-15 14-11-3M70 116l11 13 1 14"
          fill="none"
          stroke="#f3cdb0"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M37 123l-5 7M80 143l8 1" stroke="#23253a" strokeWidth="6" strokeLinecap="round" />
        <path d="M56 90h20l6 28q-16 7-32 0z" fill="#2a2f4d" />
        <path
          d="M74 94l15 7 8-7M58 94l-13 9-2 9"
          fill="none"
          stroke="#2a2f4d"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="98" cy="93" r="3" fill="#f3cdb0" />
        <path
          d="M58 85q10 7 20 0l1 7q-11 7-22 0zM58 88q-14-5-24 5 10-1 13 5 6-6 12-4z"
          fill={scarf}
          className="transition-[fill] duration-300"
        />
        <path d="M50 66q0-22 20-22t20 21q0 5-3 9l-4-6H56l-2 16q-14 6-20-2 14-2 16-16z" fill="#33203f" />
        <path d="M56 64q0 22 14 22t16-20l-5-9-6 5-5-5-6 6z" fill="#f9dcc4" />
        <path d="M63 65h7v8q-3.5 3-7 0zM76 65h7v8q-3.5 3-7 0z" fill="#fff" />
        <path d="M65 66h4v7h-4zM77.5 66h4v7h-4z" fill="#6b3fd6" />
        <path d="M66 67h1.500v2H66zM78.5 67H80v2h-1.500z" fill="#fff" />
        <path d="M71 78q3-2 5 0-1 5-3 5t-2-5z" fill="#a8322f" />
      </g>
      <g className={snow ? "moc-snow" : "moc-rain"}>
        {drops.map((d, i) =>
          snow ? (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={i % 3 ? 1.3 : 2}
              fill="#fff"
              style={{ animationDelay: `${d.d * 2}s` }}
            />
          ) : (
            <path
              key={i}
              d={`M${d.x} ${d.y}l-3 10`}
              stroke="#a9c4ff"
              strokeWidth=".9"
              opacity=".7"
              style={{ animationDelay: `${d.d}s` }}
            />
          ),
        )}
      </g>
      <path d="M99 14h54q4 0 4 4v18q0 4-4 4h-46l-11 9 3-9q-4 0-4-4V18q0-4 4-4z" fill="#fff" />
      <text
        x="126"
        y="31.5"
        textAnchor="middle"
        fontSize={fixed.includes("line") ? 14 : 11}
        fontWeight="800"
        fontStyle="italic"
        fill="#111"
      >
        {fixed.includes("line") ? "WAIT!" : "ATTENDS!"}
      </text>
    </svg>
  );
}

export function Sketch() {
  const [fixed, setFixed] = useState<Spot[]>([]);
  const [asking, setAsking] = useState<Spot | null>(null);
  const [dragon, setDragon] = useState(false);
  const left = 3 - fixed.length;
  const spot = asking && spots[asking];

  return (
    <div className="flex h-full flex-col bg-[#0b0d0e] text-white [font-family:Inter,Helvetica,Arial,sans-serif]">
      <div className="flex items-center justify-between px-4 pb-3 pt-9 text-[14px] font-semibold">
        <span>Scene 4</span>
        <span className="bg-[#24272a] px-2.5 py-1 tabular-nums" style={cut} aria-live="polite">
          {dragon ? 42 : 50} gems
        </span>
      </div>
      <div className="relative">
        <Scene fixed={fixed} dragon={dragon} />
        {(Object.keys(spots) as Spot[])
          .filter((k) => !fixed.includes(k))
          .map((k) => (
            <button
              key={k}
              type="button"
              aria-label={`Something's off: ${k}`}
              onClick={() => setAsking(k)}
              className={`absolute rounded-[10px] ${spots[k].at} ${asking === k ? "outline-[2.5px] outline-[#a1ee63]" : ""} ${ring}`}
            />
          ))}
      </div>
      <p className="px-4 pt-4 text-[16px] leading-[1.5]">
        <span className="mb-0.5 block text-[12px] text-white/60">Your script</span>
        Rin, <Said k="scarf" fixed={fixed} />, runs for the last train. It&apos;s{" "}
        <Said k="weather" fixed={fixed} />. She shouts <Said k="line" fixed={fixed} />
      </p>

      <div className="mt-auto px-4 pb-5 pt-3">
        {spot && asking ? (
          <div className="moc-up" key={asking}>
            <p className="text-[15px] leading-[1.35]" aria-live="polite">
              You wrote {spot.said}. We drew {spot.drew}. <b className="text-[#a1ee63]">That&apos;s on us.</b>
            </p>
            <button
              type="button"
              onClick={() => {
                setFixed([...fixed, asking]);
                setAsking(null);
              }}
              style={cut}
              className={`mt-3 h-12 w-full bg-[#a1ee63] text-[16px] font-bold text-black ${press} ${ring}`}
            >
              Fix it, free
            </button>
          </div>
        ) : left > 0 ? (
          <p className="pb-4 text-[15px] text-white/75" aria-live="polite">
            {left === 3
              ? "Three things don't match. Tap them in the picture."
              : `${left} more. The rest of the scene stays put.`}
          </p>
        ) : dragon ? (
          <div className="moc-up">
            <p className="text-[15px]" aria-live="polite">
              Nobody wrote a dragon. That one was worth 8 gems.
            </p>
            <button
              type="button"
              onClick={() => {
                setFixed([]);
                setDragon(false);
              }}
              style={cut}
              className={`mt-3 h-12 w-full bg-[#24272a] text-[16px] font-bold ${press} ${ring}`}
            >
              Render it wrong again
            </button>
          </div>
        ) : (
          <div className="moc-up">
            <p className="text-[15px]" aria-live="polite">
              That&apos;s your script, and you still have 50 gems. New idea?
            </p>
            <button
              type="button"
              onClick={() => setDragon(true)}
              style={cut}
              className={`mt-3 flex h-12 w-full items-center justify-between bg-[#24272a] px-4 text-[16px] font-bold ${press} ${ring}`}
            >
              Make the train a dragon <span className="text-[14px] text-[#a1ee63]">8 gems</span>
            </button>
          </div>
        )}
      </div>
      <style>{`
        @keyframes moc-rain { from { transform: translate(8px,-28px) } to { transform: translate(-8px,28px) } }
        @keyframes moc-snow { from { transform: translate(3px,-22px) } 50% { transform: translate(-3px,0) } to { transform: translate(3px,22px) } }
        @keyframes moc-run { 50% { transform: translateY(-3px) rotate(1deg) } }
        @keyframes moc-train { from { transform: translateX(0) } to { transform: translateX(7px) } }
        @keyframes moc-pop { from { transform: scale(.3); opacity: 0 } }
        @keyframes moc-up { from { transform: translateY(12px); opacity: 0 } }
        .moc-rain > * { animation: moc-rain 620ms linear infinite }
        .moc-snow > * { animation: moc-snow 5s linear infinite }
        .moc-run { animation: moc-run 460ms ease-in-out infinite; transform-origin: 70px 130px }
        .moc-train { animation: moc-train 5s linear infinite alternate }
        .moc-pop { animation: moc-pop 420ms cubic-bezier(.34,1.56,.64,1); transform-origin: 130px 95px }
        .moc-up { animation: moc-up 220ms cubic-bezier(.23,1,.32,1) }
        @media (prefers-reduced-motion: reduce) { [class*="moc-"], [class*="moc-"] > * { animation: none } }
      `}</style>
    </div>
  );
}

function Said({ k, fixed }: { k: Spot; fixed: Spot[] }) {
  const ok = fixed.includes(k);
  return (
    <span
      className={`font-bold underline decoration-2 underline-offset-4 transition-colors duration-300 ${ok ? "text-[#a1ee63] decoration-[#a1ee63]" : "decoration-[#ff6a5c] decoration-wavy"}`}
    >
      {spots[k].said}
    </span>
  );
}
