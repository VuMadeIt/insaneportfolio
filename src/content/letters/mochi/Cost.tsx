"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const scenes = [
  "Rin runs",
  "The train leaves",
  "Rain, no umbrella",
  "Somebody waves",
  "She laughs",
  "Title card",
];
const each = 30;
const have = 100;

/** 30 gems a scene and $5 for 50 gems, both from written reviews. */
export function Cost() {
  const [on, setOn] = useState([0, 1]);
  const [going, setGoing] = useState(false);
  const gems = on.length * each;
  const short = gems - have;

  return (
    <Screen label="proposed: pick what to animate now">
      <div>
        <Small>6 pages drawn. You have {have} gems</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {on.length} scene{on.length === 1 ? "" : "s"}, {gems} gems
        </p>
      </div>
      <div>
        {scenes.map((s, i) => (
          <Row key={s}>
            <label className="flex min-h-7 w-full cursor-pointer items-center justify-between gap-3">
              <span>
                {i + 1}. {s}
              </span>
              <input
                type="checkbox"
                checked={on.includes(i)}
                onChange={() => {
                  setGoing(false);
                  setOn(on.includes(i) ? on.filter((n) => n !== i) : [...on, i]);
                }}
                className="h-5 w-5 accent-[#111]"
              />
            </label>
          </Row>
        ))}
      </div>
      <Small>
        {short > 0
          ? `${short} short, about $${(Math.ceil(short / 50) * 5).toFixed(0)}. Pages stay saved until you want them.`
          : "The rest stay as pages. You can post it like this."}
      </Small>
      <Button disabled={!on.length || going} onClick={() => (short > 0 ? setOn([0, 1]) : setGoing(true))}>
        {short > 0 ? "Back to what I have" : going ? `Animating ${on.length}` : `Animate ${on.length}`}
      </Button>
    </Screen>
  );
}
