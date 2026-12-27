"use client";

import { useState } from "react";

const FREE = 5;
const base = [
  { name: "work", color: "#ff7a33" },
  { name: "uni", color: "#8fd3f7" },
  { name: "gym", color: "#a5e36b" },
  { name: "football", color: "#4fc79a" },
  { name: "dates", color: "#ff8fd0" },
  { name: "mates", color: "#ffd95a" },
  { name: "family", color: "#b9a1ff" },
  { name: "payday", color: "#ff6f7d" },
] as const;

/** [day 0-20, category, what] */
const plans: [number, number, string][] = [
  [0, 0, "shift"],
  [0, 2, "legs"],
  [1, 1, "stats"],
  [2, 0, "shift"],
  [2, 3, "5 a side"],
  [3, 1, "lab"],
  [3, 2, "push"],
  [4, 5, "pub"],
  [4, 7, "£££"],
  [5, 4, "sam??"],
  [6, 6, "nan's"],
  [7, 0, "shift"],
  [8, 1, "stats"],
  [8, 2, "legs"],
  [9, 3, "5 a side"],
  [10, 1, "exam"],
  [11, 5, "exam over"],
  [12, 5, "still out"],
  [12, 4, "sam!!"],
  [13, 6, "roast"],
  [14, 0, "shift"],
  [15, 2, "pull"],
  [16, 3, "final"],
  [16, 5, "final pub"],
  [17, 0, "shift"],
  [18, 7, "£££"],
  [19, 4, "sam :("],
  [19, 5, "karaoke"],
  [20, 6, "mum bday"],
];

type Group = number[];
const start: Group[] = base.map((_, i) => [i]);
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
const press = "transition-transform duration-150 active:scale-[0.96] motion-reduce:transition-none";
const names = (g: Group) => g.map((i) => base[i]?.name).join(" + ");
const color = (g: Group | undefined) => base[g?.[0] ?? 0]?.color ?? base[0].color;

export function Sketch() {
  const [steps, setSteps] = useState<Group[][]>([start]);
  const [held, setHeld] = useState<number | null>(null);
  const [kept, setKept] = useState(false);
  const groups = steps[steps.length - 1] ?? start;
  const over = groups.length - FREE;
  const hold = held === null ? undefined : groups[held];

  const tap = (i: number) => {
    if (held === null) return setHeld(i);
    if (held === i) return setHeld(null);
    const into = groups[i];
    const from = groups[held];
    if (!into || !from) return;
    setSteps([
      ...steps,
      groups.map((g, n) => (n === i ? [...into, ...from] : g)).filter((_, n) => n !== held),
    ]);
    setHeld(null);
  };

  return (
    <div className="flex h-full flex-col bg-[linear-gradient(135deg,#f283d4,#ff6a2b_70%)] pt-8 text-black [font-family:Helvetica,Arial,sans-serif]">
      <div className="flex min-h-[78px] flex-col justify-center px-4 pb-3">
        <p className="text-[22px] font-bold leading-[1.1] tracking-[-0.04em]" aria-live="polite">
          {kept
            ? "Same month, nothing went grey."
            : over > 0
              ? `You had 8 colours. Free has ${FREE} now.`
              : "That's five. Still looks like you?"}
        </p>
        <p className="mt-1 text-[14px]">
          {kept
            ? "Every old plan moved with its colour."
            : hold
              ? `Now tap what ${names(hold)} goes with.`
              : over > 0
                ? `Put ${over === 1 ? "one more" : over} together, you pick which.`
                : "Change your mind any time."}
        </p>
      </div>

      <div className="flex flex-1 flex-col rounded-t-[24px] bg-white px-3 pb-5 pt-4">
        <div className="grid grid-cols-7 gap-x-1 gap-y-1.5" aria-hidden="true">
          {Array.from({ length: 21 }, (_, d) => (
            <div key={d} className="h-[72px] min-w-0">
              <p className="mb-1 text-center text-[12px]">{d + 4}</p>
              {plans
                .filter((p) => p[0] === d)
                .map(([, c, what]) => {
                  const g = groups.find((x) => x.includes(c));
                  const dim = hold && !hold.includes(c);
                  return (
                    <p
                      key={what}
                      className="mb-0.5 overflow-hidden whitespace-nowrap rounded-[4px] px-1 text-[9px] font-semibold leading-[17px] transition-[background-color,opacity] duration-300 motion-reduce:transition-none"
                      style={{ background: color(g), opacity: dim ? 0.3 : 1 }}
                    >
                      {what}
                    </p>
                  );
                })}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2 border-t border-black/10 pt-4">
          {groups.map((g, i) => (
            <button
              key={g.join("-")}
              type="button"
              disabled={kept}
              aria-pressed={held === i}
              onClick={() => tap(i)}
              className={`how-in h-11 rounded-full px-3.5 text-[14px] font-bold ${held === i ? "outline-[2.5px] outline-offset-2 outline-black" : ""} ${press} ${ring}`}
              style={{ background: color(g) }}
            >
              {names(g)}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3">
          {steps.length > 1 && !kept && (
            <button
              type="button"
              onClick={() => {
                setSteps(steps.slice(0, -1));
                setHeld(null);
              }}
              className={`h-12 rounded-full px-4 text-[15px] font-semibold underline underline-offset-4 ${ring}`}
            >
              Undo
            </button>
          )}
          {kept ? (
            <button
              type="button"
              onClick={() => {
                setKept(false);
                setSteps([start]);
              }}
              className={`h-12 flex-1 rounded-full bg-black/[0.07] text-[15px] font-bold ${press} ${ring}`}
            >
              Do it differently
            </button>
          ) : over > 0 ? (
            <p className="flex h-12 flex-1 items-center justify-center text-[14px] text-black/65">
              Or keep all 8 on the paid plan
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setKept(true);
                setHeld(null);
              }}
              className={`how-in h-12 flex-1 rounded-full bg-black text-[15px] font-bold text-white ${press} ${ring}`}
            >
              Keep these
            </button>
          )}
        </div>
      </div>
      <style>{`
        @keyframes how-in { from { transform: scale(.8); opacity: 0 } }
        .how-in { animation: how-in 260ms cubic-bezier(.34,1.56,.64,1) }
        @media (prefers-reduced-motion: reduce) { .how-in { animation: none } }
      `}</style>
    </div>
  );
}
