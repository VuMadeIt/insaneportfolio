"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const times = ["8:40 pm", "9:50 pm", "10:15 pm"];

/** The same post through one evening. It should stop being news. */
export function Tonight() {
  const [at, setAt] = useState(0);
  const [over, setOver] = useState(false);
  const done = at === 2 || over;
  const line = done ? "This one's over" : at === 1 ? "Ends in 10 minutes" : "On until 10";

  return (
    <>
      <Screen label="proposed: what it is now, not when it was posted">
        <div className="grid grid-cols-3 gap-2">
          {times.map((t, i) => (
            <Button
              key={t}
              quiet={i !== at}
              onClick={() => {
                setAt(i);
                setOver(false);
              }}
            >
              {t.replace(" pm", "")}
            </Button>
          ))}
        </div>
        <div aria-live="polite">
          <Small>Pier 40 pickup, a 12 minute walk</Small>
          <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">{line}</p>
        </div>
        <span>pickup basketball at pier 40 till 10 tonight. pull up</span>
        <div>
          <Row>
            <span>{done ? "Next one" : "You'd be there by"}</span>
            <span>{done ? "ask rafi" : at === 1 ? "10:02, skip it" : "8:52"}</span>
          </Row>
        </div>
        <Small>
          {done ? "Out of the feed. Still on the group's page." : 'Rafi typed "till 10", so it knows.'}
        </Small>
      </Screen>
      <Screen label="for somebody who's there">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
          {over ? "Thanks. It's off the feed" : at === 2 ? "Nothing to ask, it's past 10" : "Still playing?"}
        </p>
        {!over && at !== 2 && (
          <>
            <Button quiet>Yes, come</Button>
            <Button quiet onClick={() => setOver(true)}>
              It broke up early
            </Button>
          </>
        )}
        <Small>Only asked once, and only to people who said they&apos;d go.</Small>
      </Screen>
    </>
  );
}
