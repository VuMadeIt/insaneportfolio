import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Colours } from "./Colours";
import { FreeDays } from "./FreeDays";

export const audit: Audit = {
  slug: "howbout",
  company: "Howbout",
  title: "three things i'd fix first in howbout",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo in canada. i&apos;d like to be your product
        design or design engineering intern, summer 2027, remote or in the uk.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id1477248221">app store page</A> and the 75 written reviews
        since october (us, uk and canada). 46 of those are 3 stars or lower.
      </p>
    </>
  ),
  findings: [
    {
      title: "new people get stuck at the door",
      today: (
        <>
          the app asks for a friend before it shows itself. five reviews are from people who gave up or got
          stuck there, two of them after a friend had added them. &quot;i have no one else to invite so now
          i&apos;m just a loser who can&apos;t get the app&quot; (oct 4)
        </>
      ),
      change:
        "open on their own calendar and get one real thing on it. ask for the friend right after, when there's a plan to invite them to. someone who came from an invite counts as having a friend already.",
      risk: "the wall probably does bring in invites, and a calendar with nobody on it is a bit sad. i'd keep the feed locked until there's a friend, and leave the calendar open.",
      measure:
        "invites sent per 100 installs in week one, not on day one. plus how many people still open it in week four.",
      mock: (
        <>
          <Screen label="first open">
            <div>
              <Small>Your week</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                What&apos;s one thing you&apos;re doing?
              </p>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">
              Dinner at Nana&apos;s
              <Small>Friday, 7 PM</Small>
            </div>
            <div className="flex gap-2">
              {["Work", "Class", "Gym"].map((t) => (
                <span key={t} className="rounded-full bg-[#f1f1f1] px-3 py-2 text-[14px]">
                  {t}
                </span>
              ))}
            </div>
            <Mock>Add it</Mock>
          </Screen>
          <Screen label="then the friend, with a reason">
            <div>
              <Small>Dinner at Nana&apos;s, Friday, 7 PM</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Is anyone coming?
              </p>
            </div>
            <div>
              <Row>
                <span>
                  Maya
                  <Small>invited you to Howbout</Small>
                </span>
                <span className="font-bold">Add</span>
              </Row>
              <Row>
                <span>Someone else</span>
                <span className="font-bold">Send link</span>
              </Row>
            </div>
            <Mock quiet>Just me for now</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: "the calendar went grey overnight",
      today: (
        <>
          33 of the 75 reviews mention colour. some are about paying. many are about losing a system
          they&apos;d built: &quot;i had everything color coded very specifically, and now everything has
          reverted back to boring grey.&quot; (oct 12)
        </>
      ),
      change:
        "let people do the move themselves. they had more colours than free allows, so they pick which ones share, with their own month next to it.",
      risk: "it's a chore they didn't ask for. it has to take under 30 seconds and be skippable. it's also late, so it only helps past users if the old colours are still saved.",
      measure:
        "how many people still open the app four weeks after a change like this, those who chose against those who were moved.",
      mock: <Colours />,
    },
    {
      title: '"when is everyone free" shows who\'s busy',
      today:
        "in your screenshot, busy days get a coloured line for each person and free days get nothing. so you look for gaps, remember whose colour is whose, and if two of the colours look alike to you it stops working.",
      change:
        "answer the question first: the three best days, in words. then show how many can make it on every other day, and who can't when you tap one.",
      risk: "big groups may never have a day that works for all. that's why it says \"works without ivy\" and doesn't hide the day.",
      measure: "how often opening this screen ends in a plan with a date on it.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/howbout-free.webp"
            alt="Howbout calendar with coloured lines under the days when friends are busy"
            width={640}
            height={1024}
          />
          <FreeDays />
        </>
      ),
    },
  ],
  smaller: [
    "adding a december shift in october drops you back in october after each one (oct 31). stay on the month they're working in.",
    'weekly events became picking every date by hand (oct 14, dec 11). bring back "every week" as the first option.',
    "someone who tapped a shared calendar link kept being asked if they had an invite (oct 23). the link should be the yes.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "hack canada: a design system with 30+ pieces.",
  ],
  work: ["parrot", "shufflr"],
};
