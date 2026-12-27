import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Diary } from "./Diary";
import { Odds } from "./Odds";
import { Together } from "./Together";

export const audit: Audit = {
  slug: "imperfect",
  company: "Imperfect",
  title: "three things i'd try in imperfect",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern in summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your store page and screenshots, and your app
        reviews. nothing here comes from training with it, so tell me what your coach already does.
      </p>
    </>
  ),
  findings: [
    {
      title: "say what the easy days cost",
      today: (
        <>
          <A href="https://imperfect.co/">your site</A> says the goal stays put and the path to it moves.
          that&apos;s kind, and for one bad week it&apos;s true. after six swapped sessions, a two hour half
          might not be there any more. your screenshots promise straight answers about today. none of them
          give one about race day.
        </>
      ),
      change:
        "keep a likely finish next to the goal, and let it move as the weeks do. when it's slipped far enough, the coach brings it up and offers two ways out: a new time or a later race.",
      risk: "a number that keeps dropping is the guilt you're trying to avoid. so it's a range, it's only shown when you look, and the coach talks about it once.",
      measure: "people who change their goal and still start the race, against people who go quiet.",
      mock: <Odds />,
    },
    {
      title: "keep the messy weeks",
      today: (
        <>
          home is yesterday, today and tomorrow. a canadian reviewer liked the plan and asked for more
          statistics and a log of their days (july 1). your screenshots show the reason a session changed on
          today&apos;s screen. they don&apos;t show where it goes tomorrow.
        </>
      ),
      change:
        "a diary: what was planned, what happened, and why, in the words you used. it's a better record of training than a row of green ticks.",
      risk: "nobody wants to read a list of failures. so it says what you did do, and the crossed-out plan stays small.",
      measure: "people who open last week before planning the next one.",
      mock: <Diary />,
    },
    {
      title: "find the one run two people can share",
      today: (
        <>
          your coach plans around travel, sleep and the weather. your site and store page don&apos;t mention
          the friend you&apos;d run with. two people on two plans have to work out by hand which day suits
          both.
        </>
      ),
      change:
        "put both weeks side by side and let the coach pick the run that's right for both, even if it's only the first five miles.",
      risk: "it could talk someone into a run that's too hard. so it's allowed to say no, and it says why.",
      measure: "shared runs that happen, and how many friends start their own plan after.",
      mock: <Together />,
    },
  ],
  smaller: [
    "a uk reviewer couldn't delete their account and got a try again error (may 9). if that's not fixed, it comes before anything on this page.",
    "on the goal chart in your store screenshots, training time breaks in the middle of the word. it's the first chart people see.",
    'your routes page opens on an empty box. put three example asks in it, like "flat, 5k, ends at a bakery".',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "i make reels with strangers: chess, soccer, climbing.",
  ],
  work: ["parrot", "passion-nails"],
};
