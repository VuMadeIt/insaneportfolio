import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Door } from "./Door";
import { Full } from "./Full";
import { Why } from "./Why";

export const audit: Audit = {
  slug: "sublime",
  company: "Sublime",
  title: "three things i'd try in sublime",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern in summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your pricing page, your store screenshots and your
        app reviews. nothing here comes from inside an account, and some of the reviews are a year old, so
        tell me what&apos;s already changed.
      </p>
    </>
  ),
  findings: [
    {
      title: "save the whoa, not only the thing",
      today: (
        <>
          your store page says to save anything that makes you go &quot;whoa&quot;. the card in your
          screenshots keeps the picture, the link and who else saved it. it doesn&apos;t show what got you.
          three months later you&apos;ve got a photo of a sign, and you&apos;re not sure why.
        </>
      ),
      change:
        "one tap when you save: the color, the first line, it made me jealous. later the card tells you, and finds the others you saved for the same reason.",
      risk: "a question on every save slows down the best part. so the card's saved first, and the question leaves by itself.",
      measure: "cards opened again after 30 days, with a reason against without.",
      mock: <Why />,
    },
    {
      title: "a full plan should never lock what's in it",
      today: (
        <>
          one reviewer made a little over 50 cards, then couldn&apos;t open any of them without paying,
          including quotes they&apos;d typed out themselves (us, september 2025). your{" "}
          <A href="https://sublime.app/pricing">pricing page</A> says basic has limited cards. it doesn&apos;t
          say how many, or what happens after.
        </>
      ),
      change:
        "stop new saves and leave the old ones open. say the number on the pricing page, and bring it up at 40.",
      risk: "fewer people pay because they feel stuck. that's a real cost, and it's worth testing on new signups first.",
      measure: "upgrades in the week someone fills up, and how many of them renew.",
      mock: <Full />,
    },
    {
      title: "let the first door shut for free",
      today: (
        <>
          <A href="https://sublime.app/card/sublime-is-an-ethos-driven-company-here-is-what-w">
            your ethos page
          </A>{" "}
          says we need a way of sharing that isn&apos;t all-or-nothing. on the free plan it can feel like all:
          a reviewer tried to make one collection private and was asked for $75 before they knew if they liked
          the app (us, november 2025).
        </>
      ),
      change:
        "new collections start shut on every plan, with a middle setting for the two people you'd send it to. charge for having lots of them.",
      risk: "fewer public collections means less for everyone to find. so when a shut one gets good, ask once if they'd open it.",
      measure: "people who make a second collection in week one, and shut ones that get opened later.",
      mock: <Door />,
    },
  ],
  smaller: [
    "your homepage says it's free until you can't live without it. put the actual free limits right under that line.",
    "two reviews that complain about price say in the same breath how excited they were. a monthly option would catch them.",
    "the store screenshots set most of the interface in pale grey on white. darken the small labels so they can be read outside.",
  ],
  me: [
    "my first youtube video comes out in the first week of january, and i shoot and cut my own reels.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["shufflr", "parrot"],
};
