import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Cast } from "./Cast";
import { Claim } from "./Claim";
import { Who } from "./Who";

export const audit: Audit = {
  slug: "audora",
  company: "Audora",
  title: "three things i'd design first at audora",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. you&apos;re one person building all of this, and
        i design and build. i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, signed out, on december 27: <A href="https://audora.art">your site</A>, one
        book page, the author, studio and community pages, and your launch post. nothing here is about how a
        converted book sounds. some of this may already exist.
      </p>
    </>
  ),
  findings: [
    {
      title: "does the writer know?",
      today: (
        <>
          your library has over 41,000 open licence books, and a lot are wattpad stories people shared for
          free. the spotlight one was read 3.4 million times there. its page credits the writer, links back,
          and has &quot;report this book&quot;. it doesn&apos;t say if they&apos;ve heard it, or give them a
          way to say it&apos;s theirs.
        </>
      ),
      change:
        "write to them when people listen. send chapter one, and three answers: it's mine, a voice is wrong, take it down.",
      risk: "some will say take it down, even though the licence allows it. let them, the same day. fan writers talk to each other.",
      measure: "writers who claim a story, and how many then bring a second one.",
      mock: <Claim />,
    },
    {
      title: "fans already know how he sounds",
      today: (
        <>
          you&apos;re building for readers who know these characters by heart. audora picks each voice from
          how the book describes them, and changing one is in studio, for partner authors. so a reader who
          thinks &quot;that&apos;s not him&quot; has nothing to press.
        </>
      ),
      change:
        "before chapter one, the three biggest parts each say one of their own lines. yes, or try again. then it plays.",
      risk: "it's a wait before the thing they came for. so it's three lines at most, it can be skipped, and it only happens the first time.",
      measure: "people who reach chapter three, with and without the casting call.",
      mock: (
        <>
          <Cast />
          <Screen label="when enough people disagree">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Readers recast Tomas</p>
            <div>
              <Row strong>
                <span>Younger, drier</span>
                <span>61%</span>
              </Row>
              <Row>
                <span>Old, tired</span>
                <span>39%</span>
              </Row>
            </div>
            <span>New listeners get the new one. You can keep yours.</span>
            <Mock>Hear both</Mock>
            <Small>If the writer picked a voice, that one wins.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "a full cast is a lot of people to remember",
      today: (
        <>
          the treasure island page on your site lights up who&apos;s speaking, and it&apos;s the best part.
          but people listen on a bus with the phone in a pocket. a 31 part story, four days later, is a room
          full of voices and no names.
        </>
      ),
      change:
        "ask \"who's that?\" from your headphones, and get one sentence. after a few days away, start with who's in the room.",
      risk: "one wrong answer spoils a twist. so it only uses chapters they've finished, and it says \"you haven't met him\" when that's true.",
      measure: "books that get finished, and people who come back after three days away.",
      mock: (
        <>
          <Who />
          <Screen label="four days later, before it plays">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              In the room: Tomas and Wren
            </p>
            <span>She just found the second key. He doesn&apos;t know yet.</span>
            <Mock>Keep going</Mock>
            <Mock quiet>Go back two minutes</Mock>
            <Small>Read by the narrator, in 10 seconds.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'the section about saying names right is titled "perfect pronounciations everytime". it\'s "pronunciations" and "every time". easy fix, and authors will notice.',
    "voting for the next book is \"coming soon\" on the site and happens in discord. put this week's top five on the page by hand until it's built.",
    '"we blow elevenlabs, audible, and spotify out of the water" is the first thing under the title. the sherlock clip says it better. let that go first.',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "i shoot and cut my own reels, mostly chess, soccer and climbing with strangers.",
  ],
  work: ["parrot", "sweaterify"],
};
