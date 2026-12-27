import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Receipt } from "./Receipt";
import { Teach } from "./Teach";

export const audit: Audit = {
  slug: "heyclicky",
  company: "HeyClicky",
  title: "three things i'd build next in heyclicky",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. this is for the intern spot on your careers
        page, summer 2027. i design and i build, so product design or design engineering, whichever you need.
      </p>
      <p className="text-muted">
        this is from your site and your <A href="https://www.heyclicky.com/changelog">whole changelog</A>, on
        december 27. i looked for each of these in it and didn&apos;t find them. if one already shipped, tell
        me.
      </p>
    </>
  ),
  findings: [
    {
      title: "the second time, it should point less",
      today: (
        <>
          your changelog calls it an ai teacher, and learning is one of the biggest things people use it for.
          a walkthrough rings the button, waits for the click and moves on, for up to 15 steps. i
          couldn&apos;t find anything about what happens when you ask for the same thing again next week.
        </>
      ),
      change:
        "remember which steps someone has done. ring it the first time, point at the area the second, and the third time wait. a wrong click brings the ring back, and so does asking.",
      risk: 'somebody in a hurry wants the answer, not a lesson. so "just show me" is always there, and using it twice turns the teaching off for that task.',
      measure:
        "how many steps people do without a ring the third time, and whether they come back to ask something harder.",
      mock: (
        <>
          <Teach />
          <Screen label="a week later, in the notch">
            <Small>FL Studio</Small>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              You don&apos;t need me for these
            </p>
            <div>
              <Row>
                <span>Make a track louder</span>
                <span>alone, twice</span>
              </Row>
              <Row>
                <span>Add a pattern</span>
                <span>alone, once</span>
              </Row>
              <Row strong>
                <span>Sidechain the bass</span>
                <span>still with me</span>
              </Row>
            </div>
            <Mock>Try the bass one</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: '"your turn" goes quiet after an hour',
      today: (
        <>
          when a job hands a step back, like signing or paying, the notch&apos;s hand lights up. since
          november 16 it stops showing as needing you after an hour, so an old one doesn&apos;t keep it lit.
          that fixes the light. but someone who went to lunch comes back to a calm notch and a job that&apos;s
          still stuck.
        </>
      ),
      change:
        "keep the light off, and bring it up when they're already there. the next time they hold the keys, say it once: two things are waiting, the short one takes a minute.",
      risk: "it could feel like nagging when they came to ask something else. so answer them first, then mention it, and only once a day.",
      measure: "handed back steps finished the same day, compared with ones that just went quiet.",
      mock: (
        <>
          <Screen label="proposed: after lunch, they ask something else">
            <Small>You asked</Small>
            <span>How do I freeze the top row?</span>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              View, then Freeze, then 1 row
            </p>
            <div className="grid gap-2 rounded-[14px] bg-[#f1f1f1] p-3">
              <b>Also, 2 jobs are waiting on you.</b>
              <span>One is just a signature.</span>
              <Mock>Do the short one</Mock>
              <Mock quiet>Tomorrow</Mock>
            </div>
          </Screen>
          <Screen label="if they open the list">
            <div>
              <Row strong>
                <span>Sign the lease form</span>
                <span>1 min</span>
              </Row>
              <Row>
                <span>Pay for the flight</span>
                <span>5 min</span>
              </Row>
            </div>
            <span>The fare is held until 6 PM. After that I&apos;d have to search again.</span>
            <Mock>Open the form</Mock>
            <Mock quiet>Drop the flight</Mock>
            <Small>Shortest first, and what happens if you wait.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "it can do things, but i can't see how to take them back",
      today: (
        <>
          agents type, click, upload files and work through two weeks of email. the changelog has retry, stop,
          steer and not now. i couldn&apos;t find undo, or a list of what a finished job changed.
        </>
      ),
      change:
        "end every job with a short list of what changed. each line can be put back, by tapping or by saying it, and the ones that can't are marked before they happen.",
      risk: 'undo will be wrong in some apps. so start with the ones that already have it, like gmail and notion, and say "can\'t undo" everywhere else.',
      measure: "people who let a job run without watching, before and after they've put something back once.",
      mock: (
        <>
          <Receipt />
          <Screen label="before the one it can't undo">
            <Small>Clean up my inbox</Small>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              This one can&apos;t be undone
            </p>
            <span>Priya asked if Thursday works. I&apos;d reply &ldquo;Thursday works, 2 PM?&rdquo;</span>
            <Mock>Send it</Mock>
            <Mock quiet>Leave it as a draft</Mock>
            <Small>The other 53 changes didn&apos;t need to ask.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'free says "limited usage" and "a few drawings". put a number on it, so nobody starts a long lesson with one drawing left.',
    "the student discount asks people to write to you. a school email in settings could do it, and students are who the teaching is for.",
    "on windows, launch at login left settings and lives in windows' startup apps. keep one line in settings that opens that page.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot, and shipped it to production.",
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it.",
    "i film reels with strangers: chess, soccer, climbing. my first youtube video comes out the first week of january.",
  ],
  work: ["parrot", "sweaterify"],
};
