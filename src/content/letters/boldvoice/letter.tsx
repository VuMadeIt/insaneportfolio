import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Goal } from "./Goal";
import { Stuck } from "./Stuck";
import { Trial } from "./Trial";

export const audit: Audit = {
  slug: "boldvoice",
  company: "BoldVoice",
  title: "three things i'd fix first in boldvoice",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. your{" "}
        <A href="https://www.ycombinator.com/companies/boldvoice/jobs/vqMgV88-senior-product-designer-nyc">
          product designer post
        </A>{" "}
        asks for one or two ideas. i&apos;m years short of that job, so here are three, and i&apos;d like to
        be the design intern on that team in summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://boldvoice.com/">your site</A>, your job
        posts, your store screenshots, and the written reviews on your us, canada and uk app store pages. the
        reviews i use are one to two years old, so each has its date.
      </p>
    </>
  ),
  findings: [
    {
      title: "let people keep their accent",
      today: (
        <>
          your site says it&apos;s not about sounding perfect. then the speech level in your screenshots
          climbs to &quot;native&quot;, with a trophy on top. someone ten months in says they&apos;re 55, and
          they&apos;re not trying to lose their malaysian accent. they just want to be clearer (us, dec 2025).
        </>
      ),
      change:
        "ask what they want, once. if it's to be understood, only mark the sounds that get in the way, and call the rest what it is: their accent.",
      risk: "being told you're fine is less motivating than 84%. and which sounds get in the way is your coaches' call, so the one here is only an example.",
      measure: "people still practising in month three, split by the goal they picked.",
      mock: <Goal />,
    },
    {
      title: "don't let one word win",
      today: (
        <>
          the same person says that after you miss a word, it can keep telling you it&apos;s wrong when
          you&apos;ve corrected it (us, dec 2025). someone else records a word up to 30 times to find
          what&apos;s off (us, march 2025). they love it. not everyone will.
        </>
      ),
      change:
        "after three tries, stop scoring. line up their takes so they can hear themselves move, then let them leave it for tomorrow or say you misheard.",
      risk: "people will press \"i said it right\" when they didn't. that's fine. with their ok, each one is a recording worth checking your model against.",
      measure: "lessons finished after a word was missed three times.",
      mock: <Stuck />,
    },
    {
      title: "put the charge before the button",
      today: (
        <>
          people keep being surprised by the money: a charge two days into a free trial (canada, dec 2024), a
          pending $149 (uk, feb 2025), and a $149 plan that turned out not to be the top one (canada, dec
          2025). your replies say it&apos;s explained before the card. it should be the loudest thing on that
          screen.
        </>
      ),
      change:
        "the day, the amount and the one real difference between the plans, before they start. then a reminder on day five.",
      risk: "fewer people will start. some of the ones you lose would've asked for a refund and left one star.",
      measure: "refunds and one-star reviews per hundred trials, next to trial starts.",
      mock: <Trial />,
    },
  ],
  smaller: [
    "someone who's lived in the uk for six years got confused by a coach saying \"in english we say\" when it's only true in american english (uk, dec 2024). one extra word in the script fixes it.",
    "your site says 5m+ downloads and your store page says 2 million users. use the big one in both.",
    'the best line in your reviews is a person who doesn\'t feel like "a social misfit anymore" (us, feb 2025). that belongs above the scores.',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "you're also looking for someone who makes short videos. i shoot and cut my own reels with strangers.",
  ],
  work: ["parrot", "passion-nails"],
};
