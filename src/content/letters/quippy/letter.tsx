import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Replay } from "./Replay";
import { Rep } from "./Rep";

export const audit: Audit = {
  slug: "quippy",
  company: "Quippy",
  title: "three things i'd design first at quippy",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i film reels with strangers, so i like what this
        app is for. you&apos;re looking for a{" "}
        <A href="https://quippyapp.com/careers/founding-product-designer">first designer</A>. i can&apos;t be
        full time yet, but i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your mission page, the designer post, your store
        page and the six written reviews on it. some of this may already be in the app.
      </p>
    </>
  ),
  findings: [
    {
      title: "the last rep should be a person",
      today: (
        <>
          a session is a scene, a talk with an ai partner, a replay and a drill. then the next scene asks a
          little more. your site promises a first new friend by week 9, but it doesn&apos;t show a step where
          you talk to anybody. one reviewer who moved to sf says quippy helped, and &quot;now i have a new
          friend group&quot; (aug 12). the part in between is the part to design.
        </>
      ),
      change:
        'end each unit with one small thing to do for real, and let people pick how small. ask two days later. "i couldn\'t" is a normal answer, and it makes the next one smaller.',
      risk: "it can feel like homework, and a bad one can hurt. so it's never worth xp, it never breaks a streak, and it doesn't pick dates or bosses for you.",
      measure:
        "people who report one real conversation in their first two weeks, and whether they stay longer than the ones who don't.",
      mock: <Rep />,
    },
    {
      title: "kind and honest, one line at a time",
      today: (
        <>
          your designer post asks for feedback that feels &quot;kind and honest at the same time&quot;. your
          site describes a marked up replay, where quippy catches the line that undercuts you and shows one
          that lands. being marked is what this person is already afraid of.
        </>
      ),
      change:
        "show what the other person heard instead of a grade, and let them say it again right there. they see her answer change, so the app doesn't have to tell them which one was better.",
      risk: "people could learn three clever lines and use them on everyone. so the button says what to do, like ask about it, and they say it in their own words.",
      measure: "lines people choose to redo, and how often the same habit shows up a week later.",
      mock: (
        <>
          <Replay />
          <Screen label="the end of the session">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              She talked more than you did, and that&apos;s good
            </p>
            <div>
              <Row strong>
                <span>Keep</span>
                <span>asking why</span>
              </Row>
              <Row>
                <span>Try next time</span>
                <span>wait two seconds</span>
              </Row>
            </div>
            <span>You answered fast every time. Twice, she was about to say more.</span>
            <Mock>Hear one of them</Mock>
            <Small>One thing to keep and one to try. Never a list.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "shy people don't need a podium",
      today: (
        <>
          the first screenshot on your store page is a league: you placed 1st last week, maya 2nd, jonah 3rd.
          your mission page says the gap isn&apos;t a flaw, and your homepage says you&apos;re not behind. a
          ranking tells everyone below first that they are. and the xp is for talking to the app.
        </>
      ),
      change:
        "make the big number people, not points. a private page of who you talked to, in your own words, that gets longer and never resets.",
      risk: "leagues do bring people back. so keep it as something you can join, test both, and look at who leaves after finishing last.",
      measure: "people who come back in week three, split by where they placed in week one.",
      mock: (
        <>
          <Today
            label="today, from your store page"
            src="/media/for/quippy-league.webp"
            alt="Quippy's weekly league with first, second and third place on a podium"
            width={640}
            height={1073}
          />
          <Screen label="proposed: your people, only for you">
            <Small>Since October</Small>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">11 people</p>
            <div>
              <Row strong>
                <span>Guy at the climbing gym</span>
                <span>3 times</span>
              </Row>
              <Row>
                <span>Ana from upstairs</span>
                <span>2 times</span>
              </Row>
              <Row>
                <span>Barista with the headphones</span>
                <span>once</span>
              </Row>
            </div>
            <span>You haven&apos;t learned the climbing guy&apos;s name yet.</span>
            <Mock>Practise asking</Mock>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'your timeline ends in "a full social life" at week 12. someone at week 12 without one will blame themselves. promise the reps, not the friends.',
    "the scene card tells you your goal before you start. sometimes hide it, and ask after what they think the other person wanted.",
    'a dec 1 review says scene dialogue was "buggy, repetitive" and asks for human writers. you\'re hiring a conversation designer, so put their name on every scene they write.',
  ],
  me: [
    "i film reels with strangers: chess, soccer, climbing. my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot in imessage, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "passion-nails"],
};
