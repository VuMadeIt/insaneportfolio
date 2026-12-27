import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Check } from "./Check";
import { First } from "./First";
import { Order } from "./Order";

export const audit: Audit = {
  slug: "sweatpals",
  company: "Sweatpals",
  title: "three things i'd fix first in sweatpals",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo, living in toronto. i film reels with strangers,
        and some of it is sport: soccer, climbing. i&apos;d like to be your product design or design
        engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view of <A href="https://sweatpals.com/discover">your discover page on the web</A>,
        logged out, set to toronto, on sunday december 27, plus a few event pages. the app might sort things
        differently. the details in the second mockup are made up.
      </p>
    </>
  ),
  findings: [
    {
      title: "toronto starts in lockport, new york",
      today: (
        <>
          the first card under trending is a brewery night in lockport, ny, on february 11. of the ten
          promoted cards, nine are the same puppy yoga company. a free strength class that starts today, with
          48 people going, is third.
        </>
      ),
      change:
        "put this week and this city first. one card per host in each row, with its other dates inside. promoted hosts still go first, once.",
      risk: 'a quiet city runs out of things fast. then say "that\'s this week", and only then show next month or the next town.',
      measure: "people who sign up for something in the next seven days.",
      mock: <Order />,
    },
    {
      title: "tell me if i'll be the only new one",
      today: (
        <>
          your homepage says show up, meet people. but the page for that strength class is one line, a
          cancellation policy, and 48 faces. it doesn&apos;t say what level it is, what to bring, who to look
          for, or if anybody else is coming alone.
        </>
      ),
      change:
        "ask two things when people register: is it just you, and is it your first time? show the count. ask hosts for three short answers: level, what to bring, who to find.",
      risk: '"0 people coming alone" would scare people off. so only show it from three up.',
      measure: "first-timers who register and actually go.",
      mock: <First />,
    },
    {
      title: "there's a tuesday run on monday",
      today: (
        <>
          one club&apos;s &quot;tuesday run&quot; is listed as every monday, starting december 28. if the
          title&apos;s right, somebody&apos;s standing in a park by themselves. a free class says &quot;no
          refunds&quot;. another event still has &quot;(add if your venue has this)&quot; in its description.
        </>
      ),
      change:
        "check a listing before it goes live, and offer the fix. a day in the title that isn't the day on the calendar is easy to spot.",
      risk: "it'll be wrong sometimes, and hosts are busy. so it's one tap to fix and one tap to ignore.",
      measure: "events edited after somebody's already registered.",
      mock: <Check />,
    },
  ],
  smaller: [
    'today\'s class says "sun at 8:45am", and the puppy yoga next to it says "today". use today for both.',
    '"things to do this weekend" in toronto has hypnosis on zoom in it three times. online events could have their own row.',
    '"1 going" makes a small run club look dead. shore thing\'s page shows a run on december 26, so say "ran yesterday" instead.',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "my mom's nail salon: i designed and built the booking site and the staff app.",
    "i shoot and cut my own reels. my first youtube video comes out the first week of january.",
  ],
  work: ["passion-nails", "parrot"],
};
