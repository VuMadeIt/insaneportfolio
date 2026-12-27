"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

const PLAN = 25;
const live = 22;
const removed = 2;

/** Every listing that counts is on the list, and a draft never does. */
export function Count() {
  const [draft, setDraft] = useState(true);
  const used = live + removed;

  return (
    <Screen label="proposed: where did my 25 go?">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {PLAN - used} left until January 26
      </p>
      <Row>
        <span>Live</span>
        <span>{live}</span>
      </Row>
      <Row>
        <span>Posted, then taken down</span>
        <span>{removed}</span>
      </Row>
      <Row strong>
        <span>Used this month</span>
        <span>
          {used} of {PLAN}
        </span>
      </Row>
      <Row>
        <span>Drafts</span>
        <span>{draft ? "1, doesn't count" : "none"}</span>
      </Row>
      <Button quiet onClick={() => setDraft((d) => !d)}>
        {draft ? "Delete the draft" : "Bring the draft back"}
      </Button>
      <Small>
        {draft
          ? "Deleting a draft only deletes the draft."
          : "Draft gone. Your 22 live listings didn't change."}
      </Small>
    </Screen>
  );
}
