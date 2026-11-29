import { blossom } from "./blossom";
import { brodie } from "./brodie";
import { wellness } from "./wellness";
import { corner } from "./corner";
import { setlog } from "./setlog";
import { stanley } from "./stanley";
import { sideshift } from "./sideshift";
import { bevyl } from "./bevyl";
import { beli } from "./beli";
import { partiful } from "./partiful";
import { captions } from "./captions";
import { glif } from "./glif";
import { clouted } from "./clouted";
import { jellyjelly } from "./jellyjelly";
import { mosaic } from "./mosaic";
import { gridbank } from "./gridbank";
import { lora } from "./lora";
import { degrees } from "./degrees";
import { series } from "./series";
import { looki } from "./looki";
import { clockout } from "./clockout";
import { flique } from "./flique";
import { rivet } from "./rivet";
import { island } from "./island";
import { twotwotwo } from "./twotwotwo";
import { bambi } from "./bambi";
import { inyo } from "./inyo";
import { aristotle } from "./aristotle";
import { datedrop } from "./datedrop";
import { botfood } from "./botfood";
import { cosmos } from "./cosmos";
import { boardy } from "./boardy";
import { flora } from "./flora";
import { phia } from "./phia";
import { dottie } from "./dottie";
import { ideogram } from "./ideogram";
import { liftoff } from "./liftoff";
import { liquid } from "./liquid";
import { orbits } from "./orbits";
import { pre } from "./pre";
import { tempo } from "./tempo";
import { viggle } from "./viggle";
import { wander } from "./wander";
import { wygo } from "./wygo";

/**
 * Pitch pages at /for/<slug>, one file per startup in this folder: six slides for one startup, in the order of Lucas's deck template
 * (their goal, proof he uses it, one problem, a named plan, numbers, the ask). Lowercase on purpose:
 * it is Lucas talking. Every number is public or from his own case studies.
 */

export type Media = { src: string; alt: string; width: number; height: number; caption?: string };

export type Pitch = {
  slug: string;
  company: string;
  url: string;
  title: string;
  goal: string;
  proof: { headline: string; points: string[]; media: Media };
  problem: { sentence: string; evidence: string[]; media: Media };
  plan: {
    name: string;
    intro: string;
    steps: { title: string; text: string; why: string }[];
    mockup?: Media;
  };
  ask: { goal: string; deadline: string; close: string };
};

export const numbers: { value: string; text: string; href: string }[] = [
  { value: "1.4M+", text: "unique visitors in 2 weeks on the warframe pages i redesigned", href: "/work" },
  {
    value: "1,040",
    text: "hours back for my mom: i built her salon's booking site and staff app",
    href: "/work/passion-nails",
  },
  { value: "YC F25", text: "design engineer at parrot, summer 2026", href: "https://parrotapp.com" },
  {
    value: "$1,400",
    text: "2 tracks won at hack the 6ix 2026 with tabi",
    href: "https://devpost.com/software/a-nhsi8g",
  },
  { value: "30+", text: "pieces in hack canada's first design system, for 900 hackers", href: "/work" },
  { value: "$14M+", text: "a year through the maple leaf foods penalty app i pm'd", href: "/work" },
];

export const pitches: Pitch[] = [
  wygo,
  tempo,
  wander,
  viggle,
  ideogram,
  pre,
  dottie,
  liquid,
  liftoff,
  orbits,
  blossom,
  brodie,
  wellness,
  corner,
  stanley,
  sideshift,
  bevyl,
  beli,
  partiful,
  captions,
  glif,
  clouted,
  jellyjelly,
  mosaic,
  gridbank,
  lora,
  degrees,
  series,
  looki,
  boardy,
  flora,
  phia,
  cosmos,
  setlog,
  clockout,
  flique,
  rivet,
  inyo,
  aristotle,
  datedrop,
  botfood,
  island,
  twotwotwo,
  bambi,
];

export const pitchBySlug = (slug: string) => pitches.find((p) => p.slug === slug);
