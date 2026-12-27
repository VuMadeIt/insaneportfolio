"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const kinds = {
  edit: { text: "Slowed the spin down", note: "Asked for in chat", cost: 1 },
  fail: { text: "Tried to add a glow", note: "Didn't work, so it's free", cost: 0 },
  hand: { text: "You moved a slider", note: "Your own edits are free", cost: 0 },
};
type Kind = keyof typeof kinds;

/** Thirty a week, and the ones that fail don't count. */
export function Meter() {
  const [log, setLog] = useState<Kind[]>(["hand", "fail", "edit"]);
  const left = 23 - log.filter((k) => kinds[k].cost).length;
  const add = (k: Kind) => setLog([k, ...log]);

  return (
    <Screen label="proposed: try all three">
      <div aria-live="polite">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
          {Math.max(0, left)} asks left
        </p>
        <Small>30 a week. More on Monday</Small>
      </div>
      <div>
        {log.slice(0, 4).map((k, i) => (
          <Row key={log.length - i}>
            <span>
              {kinds[k].text}
              <Small>{kinds[k].note}</Small>
            </span>
            <span className="shrink-0">{kinds[k].cost ? "-1" : "free"}</span>
          </Row>
        ))}
      </div>
      <Button disabled={left <= 0} onClick={() => add("edit")}>
        Ask for a change
      </Button>
      <Button quiet disabled={left <= 0} onClick={() => add("fail")}>
        Ask for one that fails
      </Button>
      <Button quiet onClick={() => add("hand")}>
        Move a slider
      </Button>
    </Screen>
  );
}
