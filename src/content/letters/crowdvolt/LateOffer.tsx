"use client";

import { useState } from "react";
import { Button, Row, Screen, Small, Stepper } from "@/components/letter/lofi";

/** Minutes after 10:30 PM. */
const clock = (t: number) => {
  const m = 22 * 60 + 30 + t;
  const h = Math.floor(m / 60) % 24;
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h > 11 ? "PM" : "AM"}`;
};
const others = [
  { name: "Aaron", from: 55, to: 30, stop: 120 },
  { name: "Dua", from: 40, to: 35, stop: 240 },
];
const at = (o: { from: number; to: number; stop: number }, t: number) =>
  Math.round(o.from + (o.to - o.from) * Math.min(1, t / o.stop));

export function LateOffer() {
  const [you, setYou] = useState({ name: "You", from: 65, to: 25, stop: 210 });
  const [t, setT] = useState(75);
  const [sold, setSold] = useState<{ name: string; price: number } | null>(null);

  const live = [you, ...others].filter((o) => o.stop > t).sort((a, b) => at(b, t) - at(a, t));
  const best = live[0];
  const change = (next: Partial<typeof you>) => {
    setYou({ ...you, ...next });
    setSold(null);
  };
  const over = t >= you.stop;

  return (
    <div className="sm:col-span-2">
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        <Screen label="buyer: an offer that shrinks">
          <div>
            <Small>Started 10:00 PM, last entry 3:00 AM</Small>
            <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
              {over ? "Your offer ended" : `You'd pay $${at(you, t)} now`}
            </p>
          </div>
          <svg viewBox="0 0 270 84" className="w-full" aria-hidden="true">
            <path d="M4 80H266" stroke="#cfcfcf" />
            <path
              d={`M4 ${78 - you.from * 0.8}L${4 + (you.stop / 270) * 262} ${78 - you.to * 0.8}`}
              stroke="#111"
              strokeWidth="2.5"
              fill="none"
            />
            {!over && <circle cx={4 + (t / 270) * 262} cy={78 - at(you, t) * 0.8} r="6" fill="#111" />}
          </svg>
          <div>
            <Stepper
              label="Start at"
              value={`$${you.from}`}
              onLess={() => change({ from: Math.max(you.to, you.from - 5) })}
              onMore={() => change({ from: Math.min(95, you.from + 5) })}
            />
            <Stepper
              label="Drop to"
              value={`$${you.to}`}
              onLess={() => change({ to: Math.max(5, you.to - 5) })}
              onMore={() => change({ to: Math.min(you.from, you.to + 5) })}
            />
            <Stepper
              label="Stop at"
              value={clock(you.stop).replace(" ", "")}
              onLess={() => change({ stop: Math.max(60, you.stop - 30) })}
              onMore={() => change({ stop: Math.min(270, you.stop + 30) })}
            />
          </div>
        </Screen>

        <Screen label="seller: only offers that are still good">
          <div>
            <Small>1 GA ticket, {clock(t)}</Small>
            <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
              {sold ? `Sold for $${sold.price}` : best ? `Best offer $${at(best, t)}` : "No offers left"}
            </p>
          </div>
          <div className="min-h-[168px]">
            {live.map((o) => (
              <Row key={o.name} strong={o.name === "You"}>
                <span>
                  {o.name}
                  <Small>until {clock(o.stop)}</Small>
                </span>
                <span className="tabular-nums">${at(o, t)}</span>
              </Row>
            ))}
          </div>
          {sold ? (
            <Button quiet onClick={() => setSold(null)}>
              Undo, just a mockup
            </Button>
          ) : (
            <Button disabled={!best} onClick={() => best && setSold({ name: best.name, price: at(best, t) })}>
              {best ? `Sell for $${at(best, t)}` : "Nothing to accept"}
            </Button>
          )}
        </Screen>
      </div>
      <label className="mt-6 flex flex-wrap items-center gap-x-4 sm:flex-nowrap">
        <span className="w-full shrink-0 text-muted sm:w-auto">move the night</span>
        <input
          type="range"
          min={0}
          max={270}
          step={15}
          value={t}
          onChange={(e) => {
            setT(Number(e.target.value));
            setSold(null);
          }}
          aria-valuetext={clock(t)}
          className="h-11 min-w-0 flex-1 accent-[var(--ink)]"
        />
        <span className="w-[84px] shrink-0 text-right tabular-nums">{clock(t)}</span>
      </label>
    </div>
  );
}
