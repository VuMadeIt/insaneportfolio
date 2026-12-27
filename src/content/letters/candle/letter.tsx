import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Ask } from "./Ask";
import { Home } from "./Home";
import { Kiss } from "./Kiss";

export const audit: Audit = {
  slug: "candle",
  company: "Candle",
  title: "three things i'd fix first in candle",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. you&apos;re{" "}
        <A href="https://www.ycombinator.com/companies/candle/jobs/kln3UF3-core-product-designer">
          hiring a core product designer
        </A>
        . i&apos;m still in school, so i&apos;d like to be the intern who works next to them, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your job posts, version 2.0.5&apos;s store page,
        and the written reviews on your us, canada and uk app store pages. most of those reviews are kind,
        even the ones with a complaint in them.
      </p>
    </>
  ),
  findings: [
    {
      title: "99% should be a kiss",
      today: (
        <>
          someone who loves the thumb kiss keeps landing on 99%, and it gets frustrating (us, sept 2025).
          it&apos;s an old review, but your store page still shows a percentage on that tile. a sweet thing
          turned into a test you can nearly pass.
        </>
      ),
      change: "count it when you're close, and take the number away. warmer, warmer, then the buzz.",
      risk: "if it's too easy it stops meaning anything. so you still have to find each other, and 85 is a guess to tune with real thumbs.",
      measure: "kisses that land out of kisses started, and how many couples do it again the next day.",
      mock: <Kiss />,
    },
    {
      title: "the best questions are theirs",
      today: (
        <>
          one person cancelled premium because there were no new questions for them and their long-distance
          girlfriend (canada, nov). another, 24 days in, says they repeat and feel a bit detached (us, may). a
          third asked to write their own (us, may), and you replied that you&apos;re thinking about it.
        </>
      ),
      change:
        "let each person slip one question a week into the other's deck. it looks like any other card until the last line says who it's from.",
      risk: "some people will use it to start a fight. so it's one a week, and you can skip it without it saying you did.",
      measure: "premium couples who stay past the month they'd have run out.",
      mock: <Ask />,
    },
    {
      title: "a redesign shouldn't move their things",
      today: (
        <>
          the november update got &quot;nothing is where it was&quot; from one person and &quot;please bring
          back the original format&quot; from another (canada, nov). a third, almost a year in, titled theirs
          &quot;ui/ux downgraded&quot; (us, nov). to be fair, someone else calls the same month&apos;s update
          the cutest thing (us, nov). for a one-minute habit, a minute of looking for it is the whole habit.
        </>
      ),
      change:
        "each couple gets two things at the top that never move. everything below is yours to redesign as often as you like.",
      risk: "pinned things hide new ones. so new things get the first spot below, and there are only ever two pins.",
      measure: "days from an update to a couple's next finished challenge, before and after.",
      mock: <Home />,
    },
  ],
  smaller: [
    "the streak message comes up every time someone opens a category (us, may). once a day is a celebration, and after that it's a door.",
    "the canvas has no way to zoom or make a drawing smaller (us, sept 2025), and someone in the uk calls it the most used thing in the app (nov 2025). pinch to zoom comes before more brushes.",
    "the page with all the conversations doesn't have great screen reader support (us, feb). i'd fix that before anything new goes on it, since the whole app is about talking.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "you ask for motion and obsessing over details. my portfolio opens on a newton's cradle with physics i wrote.",
  ],
  work: ["parrot", "shufflr"],
};
