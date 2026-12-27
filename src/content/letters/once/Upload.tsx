"use client";

import { useEffect, useState } from "react";
import { Button, Photo, Screen, Small } from "@/components/letter/lofi";

/** The camera, with a count of what's only on this phone. */
export function Upload() {
  const [taken, setTaken] = useState(7);
  const [safe, setSafe] = useState(4);
  const [signal, setSignal] = useState(false);
  const waiting = taken - safe;

  useEffect(() => {
    if (!signal || waiting === 0) return;
    const id = setTimeout(() => setSafe((n) => n + 1), 700);
    return () => clearTimeout(id);
  }, [signal, waiting]);

  return (
    <Screen label="proposed: take some, then find signal">
      <Photo label={`${20 - taken} shots left`} className="h-28" />
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {waiting === 0
          ? "All in the album. Safe to close"
          : `${waiting} ${waiting === 1 ? "photo is" : "photos are"} only on this phone`}
      </p>
      <Small>
        {waiting === 0
          ? `${taken} of ${taken} uploaded.`
          : signal
            ? "Uploading. Keep Once open for a moment."
            : "The signal's bad here. Open Once again on wifi and they'll go."}
      </Small>
      <div className="grid grid-cols-2 gap-2">
        <Button disabled={taken >= 20} onClick={() => setTaken((n) => n + 1)}>
          Take one
        </Button>
        <Button quiet onClick={() => setSignal((s) => !s)}>
          {signal ? "Lose signal" : "Get signal"}
        </Button>
      </div>
    </Screen>
  );
}
