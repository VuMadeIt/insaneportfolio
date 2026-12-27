import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Host } from "./Host";
import { Level } from "./Level";
import { List } from "./List";

export const audit: Audit = {
  slug: "goodrec",
  company: "GoodRec",
  title: "three things i'd fix first in goodrec",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo, living in toronto. i film reels with strangers,
        and some of it is soccer, so this is close to home. i&apos;d like to be your product design or design
        engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your{" "}
        <A href="https://www.goodrec.com/pickup-soccer/toronto">toronto soccer page</A>, one game page, and
        the written reviews on your us and canada app store pages. the times and prices in the first mockup
        are real. the people in the others aren&apos;t.
      </p>
    </>
  ),
  findings: [
    {
      title: "$18.99 for how long?",
      today: (
        <>
          at central tech on sunday, one game&apos;s $18.99 and the next is $22.99. the list says 8v8 and
          indoor for both. open them up and the first is 55 minutes, the second is 85. so the cheaper one
          costs more an hour, and you only find out if you do the maths.
        </>
      ),
      change: "put the length on every card. let people sort by how much play they get, not only by time.",
      risk: 'it makes the short games look bad. some people only have an hour, so say that on them: "done by 11:25".',
      measure: "how many games people open before they book one.",
      mock: <List />,
    },
    {
      title: '"all levels" is really a question',
      today: (
        <>
          the game page says it&apos;s open to all skill levels. that&apos;s kind, but it doesn&apos;t tell
          you if you&apos;ll be the worst one there, or bored. one volleyball player said that in an advanced
          session, not even half could get a ball over the net (us, dec 2023). another got moved down kindly,
          with a free game (us, jan 2024).
        </>
      ),
      change:
        "show who's signed up by level, and say what that means for you. after the game, ask one thing: too easy, about right, too hard?",
      risk: "everybody thinks they're better than they are. so the answers after games slowly correct it, and only you see your own.",
      measure: 'people who say "about right", and people who come back.',
      mock: <Level />,
    },
    {
      title: "what happens when the host doesn't come",
      today: (
        <>
          the page promises &quot;the host will greet you there&quot;, and plenty of reviews love their host.
          but two in canada say half the time there isn&apos;t one (sept 2024, jan 2025). one adds that people
          team up beforehand, the other that they got about 40 minutes of play.
        </>
      ),
      change:
        "name the host before you leave home. if nobody's there ten minutes before, ask the players: who'll run it for a free game? then give them the teams and the clock.",
      risk: "people could say the host's missing to get a free game. so it takes three players saying it, and the host gets a call first.",
      measure: "games that start on time with somebody in charge.",
      mock: <Host />,
    },
  ],
  smaller: [
    "your toronto page says pinnies and balls are sorted. the game page says bring a light and a dark shirt. pick one.",
    "\"don't be that player that doesn't pass the ball. you are not messi\" is at the bottom of the page. put it in the reminder an hour before.",
    '"everyone plays goalkeeper once" matters to people who hate it, and to people who love it. let somebody offer to stay in goal.',
  ],
  me: [
    "my mom's nail salon: i designed and built the booking site and the staff app.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i shoot and cut my own reels with strangers. my first youtube video comes out the first week of january.",
  ],
  work: ["passion-nails", "parrot"],
};
