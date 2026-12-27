"use client";

import { useState } from "react";
import { Button, Photo, Row, Screen, Small } from "@/components/letter/lofi";

type Step = "ready" | "partly" | "asked" | "done";

const title: Record<Step, string> = {
  ready: "One jacket, four places",
  partly: "Live in 3. Depop needs one thing",
  asked: "What size does Depop call this?",
  done: "Live in all 4",
};

/** One marketplace failing never undoes the others, and never loses the photos. */
export function Publish() {
  const [step, setStep] = useState<Step>("ready");
  const other = step === "ready" ? "ready" : "live";
  const depop = step === "ready" ? "ready" : step === "done" ? "live" : "needs a size";

  return (
    <Screen label="proposed: posting to four marketplaces">
      <p className="min-h-[56px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
        {title[step]}
      </p>
      <Photo label="6 photos, saved to your drafts" className="h-20" />
      {["eBay", "Poshmark", "Mercari"].map((m) => (
        <Row key={m}>
          <span>{m}</span>
          <span>{other}</span>
        </Row>
      ))}
      <Row strong={step === "partly" || step === "asked"}>
        <span>Depop</span>
        <span>{depop}</span>
      </Row>
      {step === "asked" ? (
        <div className="grid grid-cols-3 gap-2">
          {["S", "M", "L"].map((s) => (
            <Button key={s} quiet onClick={() => setStep("done")}>
              {s}
            </Button>
          ))}
        </div>
      ) : (
        <Button
          quiet={step === "done"}
          onClick={() => setStep(step === "ready" ? "partly" : step === "partly" ? "asked" : "ready")}
        >
          {step === "ready" ? "Post to all 4" : step === "partly" ? "Fix it for Depop" : "Start over"}
        </Button>
      )}
      <Small>If the app closes halfway, it opens back here.</Small>
    </Screen>
  );
}
