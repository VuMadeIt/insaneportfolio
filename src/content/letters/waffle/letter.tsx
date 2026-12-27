import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Chapter } from "./Chapter";
import { Reply } from "./Reply";
import { Trial } from "./Trial";

export const audit: Audit = {
  slug: "waffle",
  company: "Waffle",
  title: "three things i'd fix first in waffle",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. a journal that somebody you love writes back in
        is a lovely idea, and people use yours for their kids, their marriages, and looking after their mum.
        i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://www.wafflejournal.com/">your site</A>, your
        store screenshots, and the written reviews on your us, canada and uk app store pages. your paywall
        isn&apos;t public, so the prices in the first mockup are rounded from reviews.
      </p>
    </>
  ),
  findings: [
    {
      title: "nobody should be surprised by $50",
      today: (
        <>
          two reviews in canada this march, probably about the same family, say they expected $6 a month after
          the trial. they got charged $50 each for the year, with no reminder. another asked for a monthly
          plan (canada, aug 2025). you do have one. your reply says it&apos;s under &quot;view all
          plans&quot;.
        </>
      ),
      change:
        "put both plans on the first screen. under them, one sentence with the amount and the date, and the day you'll remind them.",
      risk: "fewer people will pick yearly. but the ones who do won't ask for it back, or call you a scam in public.",
      measure: "refunds, and people still paying in month three.",
      mock: <Trial />,
    },
    {
      title: "chapter 2 is waiting for somebody",
      today: (
        <>
          one paying member finished chapter 1 and couldn&apos;t get into chapter 2 (us, july). you answered
          that it&apos;s usually because the other person hasn&apos;t finished, and that the app now says so.
          that explains it. it still leaves them with nothing to do.
        </>
      ),
      change:
        "say who, and how much they've got left. then two ways on: send them one of your answers, which is a nicer nudge than a reminder, or start without them.",
      risk: "going ahead could make the other person feel late. so they only see that there's an answer waiting, not how far you got.",
      measure: "pairs who both finish chapter 2.",
      mock: <Chapter />,
    },
    {
      title: "writing back costs money",
      today: (
        <>
          the whole point is a shared journal, one person says, &quot;but you have to pay to leave
          comments&quot; (canada, july 2025). so somebody writes about a rough day, and the free answer is
          &quot;read by&quot; and a small photo of your face.
        </>
      ),
      change:
        "one free reply each, on every entry. plus is for the long conversation under it, more photos, and the covers.",
      risk: "some people pay only for comments today. so try it with new journals first, and see if they upgrade later for something else.",
      measure: "new journals where both people still write in week four.",
      mock: <Reply />,
    },
  ],
  smaller: [
    "somebody asked to see what they wrote on this day a year ago (us, 2022). if it isn't there yet, new year's is a good week for it.",
    "two older reviews couldn't tell which entries had new comments (us and uk, 2024). a dot on the entry itself does it.",
    "your first store screenshot is stars and awards. the third one asks \"what's a memory of us that always makes you laugh?\". that's the one i'd open with.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "my mom's nail salon: i designed and built the booking site and the staff app.",
    "i film reels with strangers. my first youtube video comes out the first week of january.",
  ],
  work: ["parrot", "passion-nails"],
};
