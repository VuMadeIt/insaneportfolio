import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { City } from "./City";

export const audit: Audit = {
  slug: "pie",
  company: "Pie",
  title: "three things i'd fix first in pie",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i film myself playing chess and soccer with
        strangers, so i like what you&apos;re doing. i&apos;d like to be your product design or design
        engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your website signed out, your{" "}
        <A href="https://apps.apple.com/us/app/id1509667820">app store page</A> and all 162 written reviews i
        could find (us, uk and canada). 105 of them are 5 stars. i live in toronto, so i couldn&apos;t go to
        anything. that&apos;s the first one.
      </p>
    </>
  ),
  findings: [
    {
      title: "people find out they're in the wrong city too late",
      today: (
        <>
          14 reviews are about this. most came in february 2025, when it was only chicago: &quot;wasted 10
          mins of my life filling out a profile&quot;. but one person last month signed up to host, then got
          an email saying dc isn&apos;t the focus. your listing names 4 cities and{" "}
          <A href="https://www.getpie.app/discover">discover</A> has 33, and washington is one of them.
        </>
      ),
      change:
        "ask for the city first and answer honestly. busy, small, or not open yet. if it's not open, show how many people are waiting and what it takes, and let somebody offer to host.",
      risk: 'some people will leave at "not open yet". they leave now too, just angrier and with a 1 star review.',
      measure: "1 and 2 star reviews about location, and how many hosts come from the waiting list.",
      mock: <City />,
    },
    {
      title: "you show who's going, then send people to partiful",
      today: (
        <>
          on this plan you can see five faces, and the big button leaves your site. a review from february
          2025 has the other half of it: &quot;if you show up by yourself it&apos;s no different than going to
          any random bar&quot;. partiful can sell the ticket. it can&apos;t fix that.
        </>
      ),
      change:
        'put "walk in with someone" above the ticket. pie picks two others who are also coming alone, and gives the three of you a corner and a time, 15 minutes before.',
      risk: "a no-show is worse than coming alone. so ask again two hours before, and mix the groups if someone drops. it should be opt in, and people need to be able to say women only.",
      measure: "people who came alone and go to a second plan within a month.",
      mock: (
        <>
          <Today
            wide
            label="today, a plan on getpie.app. i blurred the people"
            src="/media/for/pie-plan-page.webp"
            alt="A Pie plan page showing five people going and a view on partiful button"
            width={1280}
            height={837}
          />
          <Screen label="proposed: on the plan. example numbers">
            <div>
              <b>NYE Sound Bath + Social</b>
              <Small>Thursday 7 PM, Brooklyn. $35 on Partiful</Small>
            </div>
            <div>
              <Row>
                <span>Going</span>
                <span>5</span>
              </Row>
              <Row strong>
                <span>Coming alone</span>
                <span>3</span>
              </Row>
            </div>
            <Mock>Walk in with someone</Mock>
            <Mock quiet>Just get a ticket</Mock>
          </Screen>
          <Screen label="that evening">
            <div>
              <Small>6:45 PM, by the coffee machine</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">You, Ana and Kit</p>
            </div>
            <div>
              <Row>
                <span>Ana</span>
                <span>Green jacket. Also first time</span>
              </Row>
              <Row>
                <span>Kit</span>
                <span>Ask about the pottery</span>
              </Row>
            </div>
            <Mock>I&apos;m here</Mock>
            <Mock quiet>I can&apos;t make it</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: "relationship status makes it feel like a dating app",
      today: (
        <>
          three reviews this summer say the same thing. &quot;it forces u to provide your relationship
          status&quot; (june 18), &quot;icky and irrelevant&quot; (june 24), and &quot;unwanted friend
          requests from random men&quot; (aug 10). i can&apos;t see from outside if it&apos;s still required.
        </>
      ),
      change:
        "drop the question and ask what they'd say yes to. it's a better way to start talking, and it tells you which plans to show. then only let people send a request after they've been to the same thing.",
      risk: "fewer friend requests, so that number goes down. some people did want to date. they can still meet at the run club like everyone else.",
      measure: "requests that get accepted, and women who are still around after a month.",
      mock: (
        <>
          <Screen label="proposed: instead of that question">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">I&apos;d say yes to</p>
            <div>
              <Row>
                <span>Pickup soccer, badly</span>
              </Row>
              <Row>
                <span>Any dumplings</span>
              </Row>
              <Row>
                <span>A film nobody&apos;s heard of</span>
              </Row>
              <Row>
                <span className="text-[#5c5c5c]">Add one</span>
              </Row>
            </div>
            <Mock>Done</Mock>
            <Small>People see this on your profile. You can skip it.</Small>
          </Screen>
          <Screen label="and who can add you">
            <div>
              <Small>The day after</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Anyone you&apos;d see again?
              </p>
            </div>
            <div>
              <Row>
                <span>Ana</span>
                <span className="font-bold">Yes</span>
              </Row>
              <Row>
                <span>Kit</span>
                <span className="font-bold">Yes</span>
              </Row>
              <Row>
                <span>Somebody else there</span>
                <span className="font-bold">Look</span>
              </Row>
            </div>
            <Small>If you both say yes, you&apos;re friends on Pie.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'discover opens on "everywhere", so a san francisco party sits next to a new york run. guess the city, and let people change it.',
    "the city list starts cleveland, detroit, columbus. put the busy ones first, or go a to z.",
    'tapping a plan idea adds people to its chat and "has been making my phone blow up" (aug 10). reading shouldn\'t be joining.',
  ],
  me: [
    "i shoot and cut my own reels with strangers, mostly chess, soccer and climbing. my first youtube video comes out in january.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
