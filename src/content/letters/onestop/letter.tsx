import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Distance } from "./Distance";
import { Table } from "./Table";
import { Tonight } from "./Tonight";

export const audit: Audit = {
  slug: "onestop",
  company: "OneStop",
  title: "three things i'd fix first in onestop",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i film reels with strangers, so an app about
        whoever&apos;s a few blocks away is my kind of thing. i&apos;d like to be your product design or
        design engineering intern, summer 2027, in new york.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27, from your{" "}
        <A href="https://apps.apple.com/us/app/id6814631738">app store page</A>: the six screenshots, the
        description and the three written reviews. the posts quoted here are the ones in your screenshots.
        some of this may already be in the app.
      </p>
    </>
  ),
  findings: [
    {
      title: '"till 10 tonight" needs to end at 10',
      today: (
        <>
          the best posts in your screenshots run out. pickup till 10. a stoop sale till 4. a short rush line.
          a post with an event on it shows a time, but the pickup and the stoop sale only show how long ago
          they went up, 14m and 40m. somebody who walks 0.6 miles to an empty court won&apos;t do it twice.
        </>
      ),
      change:
        "read the end time out of the post, and show that instead. when it's over it leaves the feed. if there's no time in it, ask someone who's there.",
      risk: 'it\'ll read some times wrong. so the person posting sees "ends at 10" before it goes up, and can change it with one tap.',
      measure: "people who say they went and it was still on.",
      mock: <Tonight />,
    },
    {
      title: "214 likes isn't a dinner",
      today: (
        <>
          nia just moved to the east village, knows nobody, and asks who wants cheap dinner thursday. she gets
          214 likes and 47 replies. that&apos;s lovely, and it&apos;s also too many people for a dinner. now
          she&apos;s the new person and the host.
        </>
      ),
      change:
        "when a post asks people to do something, let it have seats. five to a table, and when one fills up, the next person starts another.",
      risk: "it's dinner with strangers. so it's somewhere public, the person who posted can turn anyone down, and leaving is quiet.",
      measure: "posts like nia's that end with people at a table, and how many of them meet again.",
      mock: (
        <>
          <Table />
          <Screen label="friday morning">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              Who would you eat with again?
            </p>
            <div>
              <Row strong>
                <span>jae</span>
                <span>yes</span>
              </Row>
              <Row>
                <span>ana</span>
                <span>yes</span>
              </Row>
              <Row>
                <span>ana&apos;s roommate</span>
                <span>skip</span>
              </Row>
            </div>
            <Mock>Same time next week</Mock>
            <Small>Nobody sees a skip. If two people both say yes, they can message.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "0.3 miles says more than you'd think",
      today: (
        <>
          your store page says a profile only shows your neighborhood. but every post shows a distance, down
          to a tenth of a mile. if that&apos;s measured from where the person is, somebody can look from three
          corners and get close to a block. nia&apos;s post says 0.3 mi, and that she knows nobody.
        </>
      ),
      change:
        'give places a distance and people a word. the court is 0.6 mi. nia is "nearby", or "east village".',
      risk: "the number is your whole idea, and it's fun. so keep it wherever there's a place in the post, which is most of the good ones.",
      measure:
        "replies on posts from people, before and after. if they don't drop, nobody needed the number.",
      mock: (
        <>
          <Distance />
          <Today
            label="today, from your store page"
            src="/media/for/onestop-local.webp"
            alt="OneStop's local feed, where each post shows a distance in tenths of a mile"
            width={640}
            height={1071}
          />
        </>
      ),
    },
  ],
  smaller: [
    "someone will need a tailor by saturday again next week. show \"maria's on 9th, $12 a pair\" while they're still typing the question.",
    "a new group starts at 1 member, with a walk on sunday. tell the host by noon if three people are coming, so nobody waits on a corner alone.",
    '"met my gf at an event i found on onestop" (dec 7) is your best review. ask how it went the morning after, and you\'ll hear more of those.',
  ],
  me: [
    "i film reels with strangers: chess, soccer, climbing. my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
