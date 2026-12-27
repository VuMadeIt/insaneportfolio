import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Cover } from "./Cover";
import { Island } from "./Island";
import { Night } from "./Night";

export const audit: Audit = {
  slug: "born",
  company: "Born",
  title: "three things i'd fix first in pengu",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. two people keeping one penguin alive is a funny,
        sweet reason to talk every day. i&apos;d like to be your product design or design engineering intern
        in new york, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://www.born.com/">your site</A>, the store page
        for friends, and the written reviews on your us, canada and uk app store pages. some are a year or two
        old, so the dates are next to each one.
      </p>
    </>
  ),
  findings: [
    {
      title: "pengu gets hungry at 3 am",
      today: (
        <>
          a pengu parent gets &quot;your penguin needs you&quot; in the middle of the night, and wakes up to
          one that&apos;s nearly dead. they asked for a bedtime (us, march 2025). someone else says it goes
          off 24/7, and wants it kinder to people who can&apos;t be on their phone all day (uk, may 2024).
        </>
      ),
      change:
        "send it to whichever parent is up. when you're both asleep, pengu is too, and nothing gets worse until morning.",
      risk: "a penguin that never suffers isn't worth much worry. so the days stay the same, and only the nights get easier.",
      measure: "people who turn notifications off in their first two weeks.",
      mock: <Night />,
    },
    {
      title: "let one parent cover for the other",
      today: (
        <>
          the same person has a friend who can&apos;t always be on their phone. they do most of the caring,
          then run into the limit on love and cuddles, and have to watch it go wrong (us, march 2025). one
          person being busy punishes the one who showed up.
        </>
      ),
      change:
        "let them do the other half for a few days. the one who's away gets one picture a night of what happened, which is also the nicest reason to come back.",
      risk: "one person could end up doing it all, and then it's not shared. so it stops after seven days, and the other parent has to say yes first.",
      measure: "pairs still going a month after one of them missed three days.",
      mock: <Cover />,
    },
    {
      title: "the top of the phone is for pengu",
      today: (
        <>
          a long-time player says the pengu pass sale sat in their dynamic island with an eight-day timer.
          they turned off notifications and live events to get rid of it (us, dec 2025). so now pengu
          can&apos;t reach them either, and that&apos;s the thing they liked.
        </>
      ),
      change:
        "one rule: it only goes up there if it's happening now, and it's pengu or your person. sales go on the shop's door, inside.",
      risk: "the sale will sell less that week. so count who still has notifications on a month later next to it.",
      measure: "people with live activities still on after 30 days.",
      mock: <Island />,
    },
  ],
  smaller: [
    "someone with two pengus is sad they can't meet each other (uk, march). let the old one visit. i'd open the app for that.",
    "the same person wants a party when pengu turns a week, a month and a year old. that's three reasons for both parents to turn up at once.",
    "they also say it begs for a five star review before the next task. ask after a birthday instead.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i film reels with strangers. my first youtube video comes out the first week of january.",
  ],
  work: ["shufflr", "parrot"],
};
