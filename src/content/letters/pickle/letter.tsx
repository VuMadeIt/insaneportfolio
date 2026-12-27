import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Arrive } from "./Arrive";
import { Dates } from "./Dates";
import { Handoff } from "./Handoff";

export const audit: Audit = {
  slug: "pickle",
  company: "Pickle",
  title: "three things i'd fix first in pickle",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. two strangers meeting at a door over a dress is
        a tiny, awkward, very human moment, and a lot of your business runs on it. i&apos;d like to be your
        product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27:{" "}
        <A href="https://www.shoponpickle.com/how-it-works">your site</A>, your store screenshots, and the
        written reviews on your us app store page. a lot of this comes from one lender&apos;s very good review
        in july. the names, numbers and times in the mockups are made up.
      </p>
    </>
  ),
  findings: [
    {
      title: "ask when they'll wear it",
      today: (
        <>
          renters often ask for the day their trip starts, then want to pick it up a day or two early (us,
          july). if somebody else has it until then, that can&apos;t work, and the days they pay for are wrong
          too. the lender&apos;s guess at a fix is a little reminder.
        </>
      ),
      change:
        "don't ask for a start and an end. ask which day they'll wear it and how they want to get it, then work out the rest. if it can't arrive in time, say so before they ask the lender.",
      risk: 'trips and wedding weekends need more than one day. so "i need it for longer" sits right under the days.',
      measure: "requests where the dates change after they're sent.",
      mock: <Dates />,
    },
    {
      title: "the lender shouldn't wait on a button",
      today: (
        <>
          if a renter picks something up and never confirms it, the lender doesn&apos;t get paid out. they
          don&apos;t want to nag, and new renters &quot;don&apos;t understand what i mean&quot;. so they
          message your support, and somebody fixes it by hand (us, july).
        </>
      ),
      change:
        "the renter's phone shows a number, and the lender taps it at the door. if they forget, ask the renter once, and count silence as a yes by 9 that night.",
      risk: 'a lender could say it was picked up when it wasn\'t. the renter gets asked straight away, and one "no" stops the money.',
      measure: "support messages about confirming, for every hundred pickups.",
      mock: <Handoff />,
    },
    {
      title: "whose stain is it?",
      today: (
        <>
          one renter saw some pilling when the dress came, and didn&apos;t know there was a place to report
          it. they brought it back with a small stain, got a terrible review, and were asked to pay (us, may
          2025). you answered that cleaning&apos;s the lender&apos;s job, and small stains that wash out are
          expected. they needed to hear that before, not after.
        </>
      ),
      change:
        "ask one question when it arrives: any marks on it already? take a photo, and it's saved with the time. put the cleaning rule on the same screen.",
      risk: "it's one more step when somebody's getting dressed. so it's one tap if the dress is fine, and it waits until they open the bag.",
      measure: "damage claims that have a photo from the day it arrived.",
      mock: <Arrive />,
    },
  ],
  smaller: [
    "a courier slot sometimes gets set without the lender knowing (us, july). no yes from both, no courier.",
    "one lender couldn't find out when late turns into lost (us, sept 2025). put it on the rental itself: due sunday, late monday, and the day it counts as lost.",
    '"in a pickle?" on your home page is the best line you\'ve got. use it as the help button.',
  ],
  me: [
    "my mom's nail salon: i designed and built the booking site and the staff app.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["passion-nails", "parrot"],
};
