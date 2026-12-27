"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

/** What the page says once it knows it's your first one. */
export function First() {
  const [alone, setAlone] = useState(true);

  return (
    <Screen label="proposed: on the event page">
      <div className="grid grid-cols-2 gap-2">
        <Button quiet={!alone} onClick={() => setAlone(true)}>
          Just me
        </Button>
        <Button quiet={alone} onClick={() => setAlone(false)}>
          With a friend
        </Button>
      </div>
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {alone ? "14 others are coming alone" : "Bring them. 6 spots left"}
      </p>
      <div>
        <Row strong>
          <span>First time here</span>
          <span>9 people</span>
        </Row>
        <Row>
          <span>Find</span>
          <span>Coach, front desk</span>
        </Row>
        <Row>
          <span>Level</span>
          <span>Never lifted is fine</span>
        </Row>
        <Row>
          <span>Bring</span>
          <span>Shoes, water</span>
        </Row>
      </div>
      <Small>
        {alone ? "Get there 10 minutes early and say hi to the other 14." : "One link, and you're both in."}
      </Small>
    </Screen>
  );
}
