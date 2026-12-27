import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Argue } from "./Argue";
import { Game } from "./Game";
import { Words } from "./Words";

export const audit: Audit = {
  slug: "podiums",
  company: "Podiums",
  title: "three things i'd fix first in podiums",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. &quot;which one&apos;s better&quot; is a much
        nicer question than &quot;out of ten&quot;, and there&apos;s a whole app in it. i&apos;d like to be
        your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://podiu.ms/">your site</A>, your store
        screenshots, and the written reviews on your us, canada and uk app store pages. the mockups use
        snacks, so anybody can play.
      </p>
    </>
  ),
  findings: [
    {
      title: '"too tough" shouldn\'t end the game',
      today: (
        <>
          if you press &quot;too tough&quot;, the comparing stops, so one person sometimes skips the hard ones
          (us, february). and rating one song can change another: &quot;stop changing my ratings&quot; (uk,
          nov 2025). there&apos;s a manual mode now, but the game&apos;s the reason to be here.
        </>
      ),
      change:
        "too tough means ask me another. pick from the middle of what's left, stop when it's close enough, and score it between its neighbours so nothing old moves.",
      risk: "squeeze enough songs between an 8.1 and an 8.2 and you run out of numbers. so keep the order underneath, and only round what people see.",
      measure: "ratings that get finished with the game, not in manual mode.",
      mock: <Game />,
    },
    {
      title: "adding a comment isn't rating again",
      today: (
        <>
          you give something a 9.7 with no words. a month later you&apos;ve got something to say, and it
          &quot;makes you go through the whole scoring process again just to write a comment&quot; (us,
          october). the same month, somebody else couldn&apos;t find an easy way to rate a thing again on
          purpose.
        </>
      ),
      change:
        "two buttons on everything you've rated: add words, and rate it again. words never touch the score.",
      risk: "a score from march under words from december can look odd. so show both dates, small.",
      measure: "old ratings that get words later.",
      mock: <Words />,
    },
    {
      title: "people rate, and nobody answers",
      today: (
        <>
          &quot;people never really interact with each others ratings&quot; (us, june). &quot;people mostly go
          on it to review things rather than look at other reviews&quot; (canada, september). and when they do
          talk, one person calls it &quot;extremely toxic&quot; and says to go private (us, this month).
        </>
      ),
      change:
        "find the one thing two friends disagree on most, and ask everyone who follows both: who's right? you answer with a pick, not a comment.",
      risk: "that same review talks about getting review bombed. so it stays between people who follow both, and either one can take it down.",
      measure: "people who open somebody else's profile in a week.",
      mock: <Argue />,
    },
  ],
  smaller: [
    "eight of those reviews say it's slow, up to five seconds after a tap. until that's fixed, open the page right away with the cover and title it already has.",
    "one person wants the feed to show only films, or only albums (canada, august). your search page already has those boxes, so reuse them.",
    "your site says 100k+ users and your store page says 1m+ reviews. the second one's better. put it on the site.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i film reels with strangers. my first youtube video comes out the first week of january.",
  ],
  work: ["shufflr", "parrot"],
};
