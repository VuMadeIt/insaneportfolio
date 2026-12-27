"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

const cafes = [
  { place: "Dark Horse", cue: "Saturday, raining" },
  { place: "Jimmy's", cue: "Sunday, with Priya" },
  { place: "Boxcar", cue: "Sunday, 20 minutes" },
] as const;

/** Recognizing is easier than recalling, so show cues and let the person pick. */
export function Cue() {
  const [picked, setPicked] = useState<number | null>(null);
  const cafe = picked === null ? null : cafes[picked];

  return (
    <Screen label="proposed: what was that cafe last weekend?">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {cafe ? `${cafe.place}. That's the one` : "You were in three. Which one feels right?"}
      </p>
      {cafe ? (
        <>
          <Photo label={`your photo from ${cafe.place}`} className="h-28" />
          <Row>
            <span>How it knows</span>
            <span>photo, card payment</span>
          </Row>
          <Button quiet onClick={() => setPicked(null)}>
            Not that one
          </Button>
        </>
      ) : (
        <div className="grid gap-2">
          {cafes.map((c, i) => (
            <Button key={c.place} quiet onClick={() => setPicked(i)}>
              {c.cue}
            </Button>
          ))}
        </div>
      )}
      <Small>The name stays hidden until you pick, so it&apos;s you remembering.</Small>
    </Screen>
  );
}
