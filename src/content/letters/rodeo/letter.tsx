import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Again } from "./Again";
import { Pick } from "./Pick";
import { Went } from "./Went";

export const audit: Audit = {
  slug: "rodeo",
  company: "Rodeo",
  title: "three things i'd fix first in rodeo",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i make reels, so i like an app that gets people
        off them and out of the house. your faq says you&apos;re not hiring right now, but to write anyway.
        so: i&apos;d like to be your product design or design engineering intern, summer 2027, in new york.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your store screenshots, two issues of{" "}
        <A href="https://rodeoapp.substack.com/p/bop-it-spin-it-plan-it">bullish</A>, and the written reviews
        on your us and canada app store pages. people and places in the mockups are made up.
      </p>
    </>
  ),
  findings: [
    {
      title: "say when you're guessing",
      today: (
        <>
          &quot;i used to trust this app 100%.&quot; that review is from july. they sent a bunch of things to
          a collection, checked later, and almost none were right. they only found out by going back to look.
          they even wrote the fix: &quot;at least give me a &apos;try again&apos; button.&quot;
        </>
      ),
      change:
        "show what's sure and what's a guess, while they still remember the video. if something's missing, ask where to look: the flyer, the voice, the comments.",
      risk: "a question after every save kills the one tap. so only ask when the date or the place is a guess, and let them skip it.",
      measure: "saves somebody had to fix by hand.",
      mock: <Again />,
    },
    {
      title: "the plan's ready. now four people have to agree",
      today: (
        <>
          plan it does the hard bit: your saves, your friends, the weather, the calendar. but in your store
          screenshot, it&apos;s one person talking to rodeo, and rodeo says &quot;pick one or two of the
          spots&quot;. you can send it to friends after that, but then it&apos;s one more thing to discuss,
          and that&apos;s the part that dies in the group chat.
        </>
      ),
      change:
        "let the plan go out as two options and a deadline. friends tap one, no app needed. at three yeses it's booked into everyone's calendar.",
      risk: 'somebody always hates both. give them a "neither", and it goes back to you quietly, not to the whole group.',
      measure: 'plans sent that end up with a "went".',
      mock: <Pick />,
    },
    {
      title: '"went" is the best thing you know',
      today: (
        <>
          your plans screen puts a little &quot;went&quot; on things people did. somebody asked for exactly
          this next bit: mark where you&apos;ve been and rate it, letterboxd style (us, dec 2025). a million
          people can save a place. only some of them turned up.
        </>
      ),
      change:
        "ask one question the morning after: was it as good as the video? then show the answer to friends who save the same place.",
      risk: "nobody wants homework after a night out. so it's one tap, once, and it disappears by lunch.",
      measure: "saves that turn into plans, with a friend's answer on them and without.",
      mock: <Went />,
    },
  ],
  smaller: [
    "your homepage says see it, save it, do it, and never shows the app. swap a few of the black squares for real saves.",
    "the first review on your us app store page is about the waitlist, from a year ago, with no reply. if the wait's gone, say so there.",
    "one reminder in your store screenshots says john mulaney's a month away and to grab tickets. add who else saved it. that's when people buy two.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i film reels with strangers and cut them myself. my first youtube video comes out the first week of january.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
