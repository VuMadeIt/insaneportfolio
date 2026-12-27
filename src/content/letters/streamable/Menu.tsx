"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const live = ["Scenes", "Titles", "Upload Corner"];
const setup = [
  "Destinations",
  "Ingests",
  "Moderators",
  "Chat Overlay",
  "Chatbot",
  "Customize",
  "Clips Player",
];
const between = ["Recordings", "Collab Stream", "Sponsor Network", "Referrals"];

const todo = ["Moderators", "Chatbot"];

/** The same pages, but the menu knows whether you're on air. */
export function Menu() {
  const [onAir, setOnAir] = useState(false);
  const [open, setOpen] = useState(false);
  const shown = onAir ? live : setup;

  return (
    <Screen label="proposed: a menu that knows you're live">
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {onAir ? "Live, 0:42" : "Before you go live"}
      </p>
      <div>
        {shown.map((n) => (
          <Row key={n} strong={onAir}>
            {" "}
            <span>{n}</span> {!onAir && <span>{todo.includes(n) ? "optional" : "ready"}</span>}
          </Row>
        ))}
        {open &&
          (onAir ? [...setup, ...between] : between).map((n) => (
            <Row key={n}>
              <span>{n}</span>
            </Row>
          ))}
      </div>
      <button
        type="button"
        className="min-h-11 text-left underline"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Less" : "Everything else"}
      </button>
      <Button
        quiet={onAir}
        onClick={() => {
          setOnAir((a) => !a);
          setOpen(false);
        }}
      >
        {onAir ? "End stream" : "Start stream"}
      </Button>
      <Small>{onAir ? "Setup's one tap down, not gone." : "Everything you need is ready."}</Small>
    </Screen>
  );
}
