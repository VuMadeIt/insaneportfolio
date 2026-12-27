"use client";

import { useState } from "react";
import { Button, Row, Screen, Small } from "@/components/letter/lofi";

/** The same flowchart, one question at a time. */
export function Flow() {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [seen, clear] = answers;
  const end = seen === false || clear !== undefined;

  return (
    <Screen label="proposed: one question at a time">
      <Small>Look at your microwave</Small>
      <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {seen === undefined
          ? "Can you see how to start it?"
          : seen === false
            ? "Discoverability failed"
            : clear === undefined
              ? "Do you know what will happen?"
              : clear
                ? "No sign needed"
                : "Understanding failed"}
      </p>
      {answers.length > 0 && (
        <div>
          <Row>
            <span>You can see how to start it</span>
            <span>{seen ? "Yes" : "No"}</span>
          </Row>
          {clear !== undefined && (
            <Row>
              <span>You know what will happen</span>
              <span>{clear ? "Yes" : "No"}</span>
            </Row>
          )}
        </div>
      )}
      {end ? (
        <Button quiet onClick={() => setAnswers([])}>
          Try another thing
        </Button>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={() => setAnswers([...answers, true])}>Yes</Button>
          <Button onClick={() => setAnswers([...answers, false])}>No</Button>
        </div>
      )}
      <Small>
        {end ? "Now the whole chart makes sense, so show it here." : `Question ${answers.length + 1} of 2`}
      </Small>
    </Screen>
  );
}
