import type { ComponentType, ReactNode } from "react";
import type { WorkKey } from "@/components/letter/Letter";
import { audit as crowdvolt } from "./crowdvolt/letter";
import { audit as doji } from "./doji/letter";
import { audit as flick } from "./flick/letter";
import { audit as howbout } from "./howbout/letter";
import { audit as kindred } from "./kindred/letter";
import { audit as locket } from "./locket/letter";
import { audit as mochi } from "./mochi/letter";
import { audit as wavedash } from "./wavedash/letter";
import { audit as stewdio } from "./stewdio/letter";
import { audit as mozi } from "./mozi/letter";
import { audit as pie } from "./pie/letter";
import { audit as posh } from "./posh/letter";
import { audit as wondering } from "./wondering/letter";
import { audit as luma } from "./luma/letter";
import { audit as doomlingo } from "./doomlingo/letter";
import { audit as anywhere } from "./anywhere/letter";
import { audit as heyclicky } from "./heyclicky/letter";
import { audit as quippy } from "./quippy/letter";
import { audit as onestop } from "./onestop/letter";
import { audit as mixy } from "./mixy/letter";
import { audit as audora } from "./audora/letter";
import { audit as kaya } from "./kaya/letter";
import { audit as timeleft } from "./timeleft/letter";
import { audit as stompers } from "./stompers/letter";
import { audit as sweatpals } from "./sweatpals/letter";
import { audit as rodeo } from "./rodeo/letter";
import { audit as podiums } from "./podiums/letter";
import { audit as goodrec } from "./goodrec/letter";
import { audit as waffle } from "./waffle/letter";
import { audit as once } from "./once/letter";
import { audit as pickle } from "./pickle/letter";
import { audit as yope } from "./yope/letter";
import { audit as palmier } from "./palmier/letter";
import { audit as born } from "./born/letter";
import { audit as candle } from "./candle/letter";
import { audit as streamable } from "./streamable/letter";
import { audit as boldvoice } from "./boldvoice/letter";
import { audit as tolan } from "./tolan/letter";
import { audit as finch } from "./finch/letter";
import { audit as matic } from "./matic/letter";
import { audit as engramme } from "./engramme/letter";
import { audit as gofundme } from "./gofundme/letter";
import { audit as sublime } from "./sublime/letter";
import { audit as petlings } from "./petlings/letter";
import { audit as imperfect } from "./imperfect/letter";
import { audit as sellraze } from "./sellraze/letter";
import { audit as pifyi } from "./pifyi/letter";
import { audit as shelf } from "./shelf/letter";
import { audit as status } from "./status/letter";
import { audit as tunesimo } from "./tunesimo/letter";
import { audit as retro } from "./retro/letter";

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
  stewdio,
  mozi,
  pie,
  posh,
  wondering,
  luma,
  doomlingo,
  anywhere,
  heyclicky,
  quippy,
  onestop,
  mixy,
  audora,
  kaya,
  timeleft,
  stompers,
  sweatpals,
  rodeo,
  podiums,
  goodrec,
  waffle,
  once,
  pickle,
  yope,
  palmier,
  born,
  candle,
  streamable,
  boldvoice,
  tolan,
  finch,
  matic,
  engramme,
  gofundme,
  sublime,
  petlings,
  imperfect,
  sellraze,
  crowdvolt,
  doji,
];

export const letterBySlug = (slug: string) => letters.find((l) => l.slug === slug);
