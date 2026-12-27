import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Finish } from "./Finish";
import { Score } from "./Score";
import { Talk } from "./Talk";

export const audit: Audit = {
  slug: "stompers",
  company: "Stompers",
  title: "three things i'd fix first in stompers",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. &quot;got hair? add it now.&quot; is the kind of
        screen i want to work on. i&apos;d like to be your product design or design engineering intern, summer
        2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://stompers.com/help">your help page</A>, your
        store screenshots, and the written reviews your app store pages show in the us, canada and the uk.
        steps and names in the mockups are made up.
      </p>
    </>
  ),
  findings: [
    {
      title: "nobody should lose at 9:04",
      today: (
        <>
          the game ends at 9, then the winner can change. your help page answers that twice: somebody&apos;s
          phone hadn&apos;t synced. a player says it from the other side: told the day was over at 9, and it
          &quot;didn&apos;t count thousands of steps&quot; because the app wasn&apos;t open (us, jan 2025).
        </>
      ),
      change:
        "nudge the people who haven't synced at 8:50. at 9, stop the race and count for ten minutes, with everyone watching. then one winner, and it stays.",
      risk: "a phone that's off holds everybody up. so it's ten minutes and no more. late steps still go on your own total.",
      measure: "games where the winner changes after it's been announced. it should be none.",
      mock: <Finish />,
    },
    {
      title: "show the sum behind the score",
      today: (
        <>
          a score is steps, minus bats, plus boosts, inside a time window, and some hits land later if
          you&apos;re in different timezones. your help page explains all of it. there&apos;s a feed of hits,
          but the score is one number, so a fair hit and a bug can look the same: &quot;the app itself is
          going against you&quot; (us, this month).
        </>
      ),
      change:
        "tap the number and see the sum: what you walked, who hit you, what's still on its way, and when it last checked your phone.",
      risk: 'if the steps really are wrong, this makes it obvious. good. put "report incorrect steps" right there, not in settings.',
      measure: "step reports where nothing was wrong.",
      mock: <Score />,
    },
    {
      title: "let me say something when i hit you",
      today: (
        <>
          one person wants to &quot;smack talk&quot;, and does it over text for now (us, 2024). one wants to
          send a &quot;good job!&quot; or a poke (us, august). one wants to message people on the track
          (canada, november). one wants a thumbs down to go with the heart (canada, november).
        </>
      ),
      change:
        "every item comes with a line you pick, and there's one item that's only nice. it shows up on the track, over your stomper's head.",
      risk: "open chat needs moderating, and whole families play this. so it's lines you write, not a text box.",
      measure: "people who open the app within an hour of getting hit.",
      mock: <Talk />,
    },
  ],
  smaller: [
    "your second store screenshot has raffi in 2nd with 11,508 and maroon in 5th with 15,702. maroon would like a word.",
    'the app store description says "join the next big social media network of 2025 today". it\'s nearly 2027.',
    "the help page tells people to open invite links on an iphone. you're on android now, so half a group chat could think it's not for them.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i film reels with strangers, playing them at chess or soccer. my first youtube video comes out the first week of january.",
  ],
  work: ["parrot", "shufflr"],
};
