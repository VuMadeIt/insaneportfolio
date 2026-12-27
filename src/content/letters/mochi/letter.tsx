import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Cost } from "./Cost";
import { Fix } from "./Fix";

export const audit: Audit = {
  slug: "mochi",
  company: "Mochi",
  title: "three things i'd fix first in mochi",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. your{" "}
        <A href="https://www.ycombinator.com/companies/mochi/jobs">founding product engineer</A> post says new
        grads are ok. i&apos;m a few years short of that, so i&apos;d like to be your product design or design
        engineering intern, summer 2027, in la or remote.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id6753783729">app store page</A> and all 77 written reviews i
        could find (us, uk and canada). 60 of them are 4 or 5 stars. most of the rest are about gems or money.
      </p>
    </>
  ),
  findings: [
    {
      title: "people pay to fix mochi's mistakes",
      today: (
        <>
          nine reviews since september are about paying to re-render. one scene came back in the wrong
          language, and &quot;you have to pay out of your own gems to fix that mistake&quot; (oct 9).
        </>
      ),
      change:
        "you have the script, so you can tell whose mistake it is. tap what's wrong, it checks, and if mochi got it wrong the fix is free. new ideas still cost gems.",
      risk: "people will try to cheat it, so give each scene two or three. and if a small fix costs you the same as a full render, start with only the clear ones, like the wrong language.",
      measure:
        "people who finish a first episode. you'd also get a list of what the model gets wrong most, sorted by how much people mind.",
      mock: <Fix />,
    },
    {
      title: "animate doesn't say what it costs",
      today: (
        <>
          in your screenshot, redraw says 12 gems and the big animate button says nothing. reviews put it at
          30 gems a scene, and 50 gems at $5. people find out at scene three: &quot;you can only make two
          scenes before you have to spend a lot&quot; (aug 30).
        </>
      ),
      change:
        "show the total before they start, and let them animate only the scenes that need to move. the rest can stay as pages, so a first episode can be finished for what they have.",
      risk: "some people will animate two scenes and stop. but a finished episode with four still pages beats an unfinished one, and other people can watch it.",
      measure: "first episodes posted, then gems spent on the second one.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/mochi-animate.webp"
            alt="Mochi editor showing six drawn pages and an Animate button without a price"
            width={640}
            height={1131}
          />
          <Cost />
        </>
      ),
    },
    {
      title: "people lose track of where their gems went",
      today: (
        <>
          a character failed to generate and &quot;it took my gems anyway&quot; (aug 30). four invited friends
          paid out 100 gems and not 200 (sept 24). someone was charged $10.59 and saw nothing in the app (oct
          26). i can&apos;t see from outside if there&apos;s a history anywhere, but these three didn&apos;t
          find one.
        </>
      ),
      change:
        "tap the gem count and get a receipt. every gem in and out, in plain words. when a render fails, the refund shows up by itself, before they have to ask.",
      risk: "a list like this also shows people how much they've spent. i think that's fine. the ones who feel tricked are the ones who leave.",
      measure: "support messages about gems, and refund requests through apple.",
      mock: (
        <>
          <Screen label="tap your gems">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">62 gems</p>
            <div>
              <Row>
                <span>
                  Scene 3, animated
                  <Small>Today</Small>
                </span>
                <span>-30</span>
              </Row>
              <Row strong>
                <span>
                  New character didn&apos;t work
                  <Small>Today. We gave these back</Small>
                </span>
                <span>+8</span>
              </Row>
              <Row>
                <span>
                  New character
                  <Small>Today</Small>
                </span>
                <span>-8</span>
              </Row>
              <Row>
                <span>
                  Bought
                  <Small>Yesterday, $5</Small>
                </span>
                <span>+50</span>
              </Row>
            </div>
          </Screen>
          <Screen label="invites, one line each">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">2 of 4 friends counted</p>
            <div>
              <Row>
                <span>kai</span>
                <span>+50</span>
              </Row>
              <Row>
                <span>noor</span>
                <span>+50</span>
              </Row>
              <Row>
                <span>
                  ben
                  <Small>Hasn&apos;t opened Mochi yet</Small>
                </span>
                <span>waiting</span>
              </Row>
              <Row>
                <span>
                  lu
                  <Small>Already had an account</Small>
                </span>
                <span>0</span>
              </Row>
            </div>
            <Mock quiet>Something&apos;s wrong</Mock>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "daily login gives 5 gems and a scene costs 30 (sept 14). say \"one free scene every 6 days\". it's the same number, but it's a plan.",
    '"could use less recaps at the beginning of each episode" (jul 20). skip them when someone\'s watching in a row.',
    "a minute of video is four separate renders (oct 9). show them as one strip, with the joins marked.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "i make videos too, with real people so far. my first youtube one comes out in january.",
  ],
  work: ["parrot", "sweaterify"],
};
