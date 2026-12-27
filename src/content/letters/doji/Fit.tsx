"use client";

import { useState } from "react";
import { Row, Screen, Small, Stepper } from "@/components/letter/lofi";

const inseam = 82;
const waist = 84;

/** Your numbers against the garment's, so the answer can be "no". */
export function Fit() {
  const [leg, setLeg] = useState(73);
  const [middle, setMiddle] = useState(88);
  const long = inseam - leg;
  const tight = middle - waist;
  const length =
    long > 4
      ? `${long} cm too long, needs a hem`
      : long < -4
        ? `${-long} cm short, shows ankle`
        : "Right length";
  const top =
    tight > 2 ? `${tight} cm too tight` : tight < -4 ? `${-tight} cm loose, needs a belt` : "Sits right";
  const good = Math.abs(long) <= 4 && tight <= 2 && tight >= -4;

  return (
    <Screen label="proposed: it can say no (made-up sizes)">
      <div>
        <Small>Our Legacy, Wata Cut, size 48</Small>
        <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {good ? "These fit you" : tight > 2 ? "Try a size up" : "Not quite you"}
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <span
          className="flex h-6 items-center rounded-[6px] bg-[#111] px-2 text-[12px] text-white"
          style={{ width: `${leg}%` }}
        >
          Your leg
        </span>
        <span
          className="flex h-6 items-center rounded-[6px] bg-[#dcdcdc] px-2 text-[12px]"
          style={{ width: `${inseam}%` }}
        >
          Trouser leg
        </span>
      </div>
      <div>
        <Row strong>
          <span>{length}</span>
        </Row>
        <Row strong>
          <span>{top}</span>
        </Row>
      </div>
      <div>
        <Small>Not your body? Fix it once</Small>
        <Stepper
          label="Inside leg"
          value={`${leg} cm`}
          onLess={() => setLeg(Math.max(62, leg - 1))}
          onMore={() => setLeg(Math.min(92, leg + 1))}
        />
        <Stepper
          label="Waist"
          value={`${middle} cm`}
          onLess={() => setMiddle(Math.max(68, middle - 1))}
          onMore={() => setMiddle(Math.min(112, middle + 1))}
        />
      </div>
    </Screen>
  );
}
