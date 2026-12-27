import type { ComponentType, ReactNode } from "react";
import type { WorkKey } from "@/components/letter/Letter";
import { audit as crowdvolt } from "./crowdvolt/letter";
import { letter as doji } from "./doji/letter";
import { letter as flick } from "./flick/letter";
import { letter as howbout } from "./howbout/letter";
import { letter as kindred } from "./kindred/letter";
import { letter as locket } from "./locket/letter";
import { letter as mochi } from "./mochi/letter";
import { letter as wavedash } from "./wavedash/letter";
import { letter as pifyi } from "./pifyi/letter";
import { letter as shelf } from "./shelf/letter";
import { letter as status } from "./status/letter";
import { letter as tunesimo } from "./tunesimo/letter";
import { letter as retro } from "./retro/letter";

/**
 * Letters at /for/<slug>, one folder per startup: what Lucas noticed and a small working sketch of
 * the fix. They replace the six-slide pitches (src/content/pitches) for new startups. Lowercase on
 * purpose. Every number is public, or from his own work.
 */
export type Letter = {
  slug: string;
  company: string;
  /** The idea in one plain line. Page heading and link preview. */
  title: string;
  /** Beside the sketch, above the fold: what was seen and what the sketch does. */
  intro: ReactNode;
  /** The rest of the letter, ending with the ask. */
  body: ReactNode;
  Sketch: ComponentType;
  frame: "phone" | "web";
  /** One line under the sketch: what to try. */
  note: string;
  /** Two pieces of his work that suit this startup. */
  work: [WorkKey, WorkKey];
};

/**
 * The format that replaces the letter (Dec 27): a short product audit with lo-fi mockups. Say only what
 * can be seen from outside, and where.
 */
export type Audit = {
  slug: string;
  company: string;
  title: string;
  intro: ReactNode;
  findings: {
    title: string;
    /** What happens now, with the evidence. */
    today: ReactNode;
    change: ReactNode;
    risk: ReactNode;
    measure: ReactNode;
    /** One or two lo-fi screens, or their screen beside the changed one. */
    mock: ReactNode;
  }[];
  smaller: ReactNode[];
  me: ReactNode[];
  work: [WorkKey, WorkKey];
};

export const letters: (Letter | Audit)[] = [
  retro,
  pifyi,
  shelf,
  status,
  tunesimo,
  locket,
  kindred,
  howbout,
  flick,
  mochi,
  wavedash,
  crowdvolt,
  doji,
];

export const letterBySlug = (slug: string) => letters.find((l) => l.slug === slug);
