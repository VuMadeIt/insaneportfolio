import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Bill } from "./Bill";
import { Budget } from "./Budget";
import { Seats } from "./Seats";

export const audit: Audit = {
  slug: "timeleft",
  company: "Timeleft",
  title: "three things i'd fix first in timeleft",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i film reels with strangers, so an app that
        seats six of them at one table makes sense to me. i&apos;d like to be your product design or design
        engineering intern, summer 2027, remote from toronto.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://timeleft.com/how-it-works/">how it works</A>
        , your guidelines, and the written reviews your app store pages show in the us, canada and the uk.
        names and prices in the mockups are made up.
      </p>
    </>
  ),
  findings: [
    {
      title: "find the empty seats at 3, not at 7",
      today: (
        <>
          &quot;at my dinner last week four people dropped out&quot; (uk, april). someone in canada wrote this
          week that they went to two events where nobody else came. your replies say people can cancel until 4
          hours before, and the group chat only opens 30 minutes before. from outside, it looks like the table
          finds out by sitting down.
        </>
      ),
      change:
        'ask everyone "still coming?" when cancelling closes. under four people, join two tables nearby. if there\'s no table to join, call it off while people are still at home.',
      risk: "some people won't answer, and they'll still come. so silence keeps your seat, and only a no gives it away.",
      measure: "dinners where at least four people sat down.",
      mock: (
        <>
          <Seats />
          <Screen label="3 pm, on the lock screen">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Still coming tonight?</p>
            <Mock>I&apos;ll be there</Mock>
            <Mock quiet>I can&apos;t make it</Mock>
            <Small>Saying no now is fine. Five people get a better evening because you did.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "say what $ means",
      today: (
        <>
          it misses both ways. one person picked $ and got a &quot;$100+ restaurant&quot; (canada, march).
          another picks $$$ and &quot;always&quot; gets &quot;a basic noodle bar&quot; (uk, april). you book
          with a budget sign, and the restaurant shows up later.
        </>
      ),
      change:
        "put a price range next to each sign, for that city, with the kinds of places people got last month. if you miss it, they can cancel free.",
      risk: "some cities don't have enough cheap places that take six. then say so on this screen, before they book.",
      measure: "dinners where the bill landed inside the range.",
      mock: <Budget />,
    },
    {
      title: "the last thing you do together is maths",
      today: (
        <>
          your site says splitting the bill &quot;depends on the restaurant&quot;. one table spent &quot;a
          solid 20 minutes&quot; on it, because some people didn&apos;t drink and they had to work out who had
          which payment app (us, 2024). that&apos;s when you want them swapping numbers.
        </>
      ),
      change:
        'say "one bill here" before anyone orders. at the end, one person takes a photo of it, everyone taps what they had, and the app does tax and tip.',
      risk: "whoever pays is trusting five strangers. so show who's paid them back, and remind the rest the next morning.",
      measure: "minutes from the bill landing to everyone standing up.",
      mock: (
        <>
          <Bill />
          <Screen label="before you order">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              This place does one bill
            </p>
            <div>
              <Row strong>
                <span>Order what you like</span>
              </Row>
              <Row>
                <span>One person pays</span>
              </Row>
              <Row>
                <span>Everyone taps what they had</span>
              </Row>
            </div>
            <Small>Now nobody&apos;s doing sums in their head over dessert.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "you can pick one dietary need. people can be halal and gluten-free, so let them pick two.",
    "\"notify i'll be late\" is in a chat that opens 30 minutes before. if you're coming from across town, you know earlier than that. put it on the lock screen countdown.",
    "now everyone from the table lands in your contacts and you remove the ones you don't want (uk, april). start it empty, and ask who you'd have dinner with again.",
  ],
  me: [
    "i walk up to strangers and film it: chess, soccer, climbing. my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "my mom's nail salon: i designed and built the booking site and the staff app.",
  ],
  work: ["passion-nails", "parrot"],
};
