"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";
import { family, merge, partners, start, tier, type Pet } from "./recipes";

const GOAL = "Snow Leopard";
const wanted = family(GOAL);

/** Pick a goal. Pets that don't lead there fall asleep, so you can't grab them. */
export function Farm() {
  const [history, setHistory] = useState<readonly (readonly Pet[])[]>([start]);
  const [held, setHeld] = useState<Pet | null>(null);
  const farm = history[history.length - 1] ?? start;
  const won = farm.some((p) => p.name === GOAL);
  const glow = held ? partners(held, farm, GOAL) : [];

  function tap(pet: Pet) {
    if (!held || held.id === pet.id) {
      setHeld(held ? null : pet);
      return;
    }
    const child = merge(held.name, pet.name);
    if (!child || !glow.includes(pet.id)) return;
    const born = { id: Math.max(...farm.map((p) => p.id)) + 1, name: child };
    setHistory((h) => [...h, [...farm.filter((p) => p.id !== held.id && p.id !== pet.id), born]]);
    setHeld(null);
  }

  return (
    <Screen label="proposed: making a snow leopard on a busy farm">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {won
          ? "Snow Leopard! The chicks slept through it"
          : held
            ? `Who should ${held.name} meet?`
            : "Tap a pet, then its match"}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {farm.map((p) => {
          const asleep = !wanted.has(p.name) || (held !== null && p.id !== held.id && !glow.includes(p.id));
          return (
            <Button key={p.id} quiet={p.id !== held?.id} disabled={asleep || won} onClick={() => tap(p)}>
              {p.name} {tier(p.name)}
            </Button>
          );
        })}
      </div>
      <Row>
        <span>Going for</span>
        <span>{GOAL}</span>
      </Row>
      <Button
        quiet
        disabled={history.length === 1}
        onClick={() => {
          setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
          setHeld(null);
        }}
      >
        Undo the last merge
      </Button>
      <Small>Recipes are from your beginner guide. Grey pets are asleep.</Small>
    </Screen>
  );
}
