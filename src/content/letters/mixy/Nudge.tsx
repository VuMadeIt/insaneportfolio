"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Screen, Small } from "@/components/letter/lofi";

const STEPS = 16;
const STEP = 60 / 96 / 4; // seconds in a sixteenth, at 96 bpm
const kick = [0, 6, 8, 14];
const snare = [4, 12];
// step: semitones above a3, so it only sits right on the bass at 0
const vocal: Record<number, number> = { 0: 12, 3: 10, 4: 7, 7: 3, 8: 5, 11: 7, 12: 3 };
const bass: Record<number, number> = { 0: 0, 6: 0, 8: -4, 14: -2 };
const hz = (n: number) => 220 * 2 ** (n / 12);

function tone(
  ctx: AudioContext,
  at: number,
  freq: number,
  type: OscillatorType,
  long: number,
  loud: number,
  drop = freq,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  osc.frequency.exponentialRampToValueAtTime(drop, at + long);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(loud, at + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + long + 0.02);
}

/** A beat and a made up tune that starts two steps late and a semitone off. */
export function Nudge() {
  const [late, setLate] = useState(2);
  const [sharp, setSharp] = useState(1);
  const [playing, setPlaying] = useState(false);
  const now = useRef({ late: 2, sharp: 1 });
  const stop = useRef<(() => void) | null>(null);

  useEffect(() => () => stop.current?.(), []);

  const move = (l: number, s: number) => {
    now.current = { late: l, sharp: s };
    setLate(l);
    setSharp(s);
  };

  const toggle = () => {
    if (stop.current) {
      stop.current();
      stop.current = null;
      setPlaying(false);
      return;
    }
    const ctx = new AudioContext();
    let step = 0;
    let at = ctx.currentTime + 0.08;
    const id = setInterval(() => {
      while (at < ctx.currentTime + 0.15) {
        const { late: l, sharp: s } = now.current;
        const v = vocal[(((step - l) % STEPS) + STEPS) % STEPS];
        const b = bass[step];
        if (kick.includes(step)) tone(ctx, at, 130, "sine", 0.18, 0.5, 45);
        if (snare.includes(step)) tone(ctx, at, 330, "triangle", 0.09, 0.22, 160);
        if (b !== undefined) tone(ctx, at, hz(b - 24), "triangle", 0.3, 0.3);
        if (v !== undefined) tone(ctx, at, hz(v + s), "triangle", 0.28, 0.16);
        step = (step + 1) % STEPS;
        at += STEP;
      }
    }, 40);
    stop.current = () => {
      clearInterval(id);
      void ctx.close();
    };
    setPlaying(true);
  };

  const good = late === 0 && sharp === 0;
  const line = good
    ? "There it is"
    : late !== 0 && sharp !== 0
      ? "Late, and out of tune"
      : late !== 0
        ? late > 0
          ? "In tune, still late"
          : "In tune, too early"
        : "On the beat, out of tune";

  return (
    <Screen label="try it with sound: make it fit">
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {line}
      </p>
      <div role="img" aria-label="the beat on top, the vocal under it" className="grid gap-[3px]">
        {[
          (i: number) => kick.includes(i) || snare.includes(i),
          (i: number) => vocal[(((i - late) % STEPS) + STEPS) % STEPS] !== undefined,
        ].map((on, r) => (
          <div key={r} className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${STEPS}, 1fr)` }}>
            {Array.from({ length: STEPS }, (_, i) => (
              <span
                key={i}
                className={`h-6 rounded-[3px] ${on(i) ? "bg-[#111]" : i % 4 === 0 ? "bg-[#cfcfcf]" : "bg-[#e8e8e8]"}`}
              />
            ))}
          </div>
        ))}
      </div>
      <Button quiet={playing} onClick={toggle}>
        {playing ? "Stop" : "Play"}
      </Button>
      <div className="grid grid-cols-2 gap-2">
        <Button quiet disabled={late <= -2} onClick={() => move(late - 1, sharp)}>
          Earlier
        </Button>
        <Button quiet disabled={late >= 3} onClick={() => move(late + 1, sharp)}>
          Later
        </Button>
        <Button quiet disabled={sharp <= -2} onClick={() => move(late, sharp - 1)}>
          Lower
        </Button>
        <Button quiet disabled={sharp >= 2} onClick={() => move(late, sharp + 1)}>
          Higher
        </Button>
      </div>
      <Small>Beat on top, vocal under it. The tune is made up, and it&apos;s played by your browser.</Small>
    </Screen>
  );
}
