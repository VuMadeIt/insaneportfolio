import { A } from "@/components/letter/Letter";
import { Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { First } from "./First";
import { Nudge } from "./Nudge";
import { Recipe } from "./Recipe";

export const audit: Audit = {
  slug: "mixy",
  company: "Mixy",
  title: "three things i'd fix first in mixy",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. you two met making youtube videos, and my first
        one comes out the first week of january. i&apos;d like to be your product design or design engineering
        intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your{" "}
        <A href="https://apps.apple.com/us/app/id6739403586">app store page</A> and the written reviews it
        shows in the us, canada and the uk. those are a sample. a lot of them are from launch week in june
        2025, so each quote has its date.
      </p>
    </>
  ),
  findings: [
    {
      title: "let people hear one before the price",
      today: (
        <>
          canada&apos;s store page shows seven reviews since late august. six are about paying before they can
          do anything. &quot;can&apos;t even use the app without paying anymore&quot; (nov 8). one just wanted
          to &quot;view my old mixes&quot; (sept 22). a mashup is a joke you have to hear, and the price comes
          before the punchline.
        </>
      ),
      change:
        "one whole mix, free, before any price. then charge for making more. mixes somebody already made always play, paid or not.",
      risk: "separating songs costs you something, and some people will make one and leave. they leave now too, but with nothing to send a friend.",
      measure:
        "people who subscribe within a week, counted from everyone who installs and not only from who sees the price.",
      mock: (
        <>
          <First />
          <Screen label="for someone who comes back">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              Your 14 mixes are still here
            </p>
            <div>
              <Row strong>
                <span>Ballad / drill</span>
                <span>play</span>
              </Row>
              <Row>
                <span>Hockey anthem / house</span>
                <span>play</span>
              </Row>
              <Row>
                <span>Two breakup songs</span>
                <span>play</span>
              </Row>
            </div>
            <Small>Playing, saving and sharing these is free. They sound the way you left them.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "when it lands off beat, let them push it",
      today: (
        <>
          at launch, the auto mix missed and the fix was in pro. &quot;the tempo is always off beat&quot;,
          wrote someone who gave 5 stars so you&apos;d see it (june 22, 2025). &quot;the mashups are gonna
          sound weird because i can&apos;t change the sections&quot; (june 21, 2025).
        </>
      ),
      change:
        "four buttons that anyone gets: earlier, later, lower, higher. no timeline and no bpm. you do it by ear, and getting it right is the fun part.",
      risk: "it's a pro feature given away. so keep sections, volume and full length songs in pro. those are for people who already like what they made.",
      measure: "first mixes that get shared, with and without a nudge.",
      mock: <Nudge />,
    },
    {
      title: "send the recipe, not the song",
      today: (
        <>
          someone who used mixy in august 2025 misses sharing mixes, comments and remixing other
          people&apos;s. they guess it went away because of copyright, and &quot;can&apos;t help but hope it
          comes back&quot; (oct 21). now people add their own songs, and a mix leaves as a recording.
        </>
      ),
      change:
        "a mix is two songs and a few numbers. send only those. your friend's phone builds it from the songs they have, and they can swap one.",
      risk: "ask a lawyer before me. and plenty of friends won't have both songs, so having one has to be good too: put that vocal on a beat you own.",
      measure: "mixes that come back as somebody else's version.",
      mock: <Recipe />,
    },
  ],
  smaller: [
    'your last release note says "some updates and fixes" (oct 27). a july review says an update changed their old mixes. tell people what changed, by name.',
    "the store screenshots show grey bars where the songs go. film one good mix with music you're allowed to use, so people hear it before they install.",
    '"add your songs" is the hardest step now. start with a few cleared loops, so there\'s something to mix before anyone looks for a file.',
  ],
  me: [
    "i shoot and cut my own reels, mostly chess, soccer and climbing with strangers.",
    "parrot (yc f25, same batch as you), summer 2026: designed and built onboarding for polly, their mascot, and shipped it to production.",
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it.",
  ],
  work: ["parrot", "shufflr"],
};
