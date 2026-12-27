import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { First } from "./First";
import { Leave } from "./Leave";
import { Quiet } from "./Quiet";

export const audit: Audit = {
  slug: "yope",
  company: "Yope",
  title: "three things i'd do first in yope",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. you opened rooms to everyone on december 26. a
        room your friends can walk into is a much better idea than another feed. i&apos;d like to be your
        product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://www.yope.app">your site</A>, your store page
        and screenshots, and the written reviews on your us, canada and uk app store pages. rooms have only
        been open to everyone for a day, and none of those reviews mention them. the first idea is a guess,
        the other two start from complaints.
      </p>
    </>
  ),
  findings: [
    {
      title: "what do you do when nobody's in?",
      today: (
        <>
          your screenshots show rooms with friends in them, talking. most of the day, friends are at school or
          asleep. then it&apos;s a nice picture of an empty room, and you leave.
        </>
      ),
      change:
        "let people leave something behind: a lemon, a chair, a bad photo. the owner finds it later, keeps it, or sneaks it into your room.",
      risk: "a room can fill up with junk. so there's one spot for visitors, and a new thing pushes out the last one unless you keep it.",
      measure: "visits to an empty room that get a visit back within a day.",
      mock: <Leave />,
    },
    {
      title: "one friend is enough to start",
      today: (
        <>
          two reviews from last year say you couldn&apos;t reach the main screen before sending invites. one
          counted five people, for an app they hadn&apos;t used yet (us, sept 2025). the other sent the links
          to themself to get past it (us, march 2025). that may have changed since.
        </>
      ),
      change:
        "make the room first, because that's fun alone. then ask for one person, and send them a picture of the room with a chair saved for them.",
      risk: "fewer invites on day one, and yope's no good alone. so ask again after they've put three things in the room, when there's something to show.",
      measure: "people who have one friend in their room by day three.",
      mock: <First />,
    },
    {
      title: "only buzz when a person did something",
      today: (
        <>
          one person kept getting &quot;check out ur friends post&quot; when there was no new post (us, sept
          2025). your best feature is a friend&apos;s face on the lock screen. every empty buzz makes that one
          easier to swipe away.
        </>
      ),
      change: "every notification has a name and a thing in it. if nobody did anything, say nothing.",
      risk: "daily opens will dip, and that number's easy to look at. so test it on a small group for a month, and look at who's still there.",
      measure: "people who turn notifications off, and people who are still here after 30 days.",
      mock: <Quiet />,
    },
  ],
  smaller: [
    "two people say photos show the wrong time (canada in june, us in july). if it's one bug, it's a bad one for a wall that's sorted by hour.",
    'your store text still says "friends-only photo sharing app" and never mentions rooms. your first two screenshots are rooms.',
    "the lemon in your fourth screenshot is the funniest thing on the page. it should be somebody's first piece of furniture.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "i film reels with strangers. my first youtube video comes out the first week of january.",
  ],
  work: ["shufflr", "parrot"],
};
