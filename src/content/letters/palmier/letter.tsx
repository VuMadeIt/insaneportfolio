import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Client } from "./Client";
import { Play } from "./Play";
import { Tools } from "./Tools";

const issue = (n: number) => `https://github.com/palmier-io/palmier-pro/issues/${n}`;

export const audit: Audit = {
  slug: "palmier",
  company: "Palmier",
  title: "three things i'd fix first in palmier",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i shoot and cut my own reels. your company page
        asks people to send their best work, so here&apos;s some made for you. i&apos;d like to be your
        product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://www.palmier.io/docs">your docs</A>, your
        changelog up to v1.1.0, and your open issues on github. the clips and names in the mockups are made
        up.
      </p>
    </>
  ),
  findings: [
    {
      title: "the chat hides the easy buttons",
      today: (
        <>
          somebody new <A href={issue(516)}>couldn&apos;t find how to add text or a picture by hand</A>{" "}
          (august). they like asking, but for small things it&apos;s slower. you told them where it is: a T
          above the timeline. it was there the whole time.
        </>
      ),
      change:
        "let the agent teach the editor. it does what you asked, then lights up the button that does the same thing. and when there's no button, it says that too.",
      risk: "a tip after every message gets old fast. so each tool gets pointed at once, and never after you've used it yourself.",
      measure: "people who use a tool by hand in the week after they were shown it.",
      mock: <Tools />,
    },
    {
      title: "don't stop the video for the agent",
      today: (
        <>
          <A href={issue(107)}>the preview stops every time the agent sends a command</A>, even if it only
          reads something. the issue&apos;s been open since june. so you can watch, or it can work, but not
          both.
        </>
      ),
      change:
        "reading never stops playback. an edit somewhere else lands while you watch. an edit to the clip on screen waits, with a dashed outline, until you're past it.",
      risk: "a trim before the playhead moves everything after it. so keep your place by the clip you're in, not by the timecode.",
      measure: "minutes watched while the agent's working.",
      mock: <Play />,
    },
    {
      title: "a client won't make an account for one comment",
      today: (
        <>
          you shipped share and review on december 22.{" "}
          <A href="https://www.palmier.io/docs/review">anyone with the link can watch</A>, but commenting
          needs a sign-in. the person with the notes is often somebody&apos;s boss, on a phone, with one thing
          to say. they&apos;ll text it instead, and it never reaches the timeline.
        </>
      ),
      change:
        "a name is enough. mark it as a guest, put it on the timeline like any other comment, and offer the account after.",
      risk: "a public link could fill up with spam. so whoever shares it can turn guests off, and guest notes never go to the agent by themselves.",
      measure: "review links that get at least one comment.",
      mock: <Client />,
    },
  ],
  smaller: [
    'drop a folder in, and files it can\'t read are skipped without a word (issue 453, july). say "11 added, 2 skipped", and which two.',
    "somebody finds the text tiny and wants cmd and + to make it bigger (issue 574, august). in an editor with this many panels, that's worth doing early.",
    "speed a clip up to 1.15x and the voice slowly slides out of sync in the export (issue 581, october). for talking videos, that comes before any new model.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "my portfolio has a newton's cradle with physics i wrote myself. my first youtube video comes out the first week of january.",
  ],
  work: ["parrot", "shufflr"],
};
