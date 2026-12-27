import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Channel } from "./Channel";

export const audit: Audit = {
  slug: "flick",
  company: "Flick",
  title: "three things i'd fix first on flick tv",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. you have a{" "}
        <A href="https://flick.art/careers">brand and motion design internship</A> open. i&apos;d love that
        for summer 2027, or a product design or design engineering version of it.
      </p>
      <p className="text-muted">
        this is an outside view of <A href="https://flick.art/tv">flick tv</A>, signed out, plus your{" "}
        <A href="https://flick.art/festival/rules">festival rules</A>, on december 27. voting runs february 6
        to 19, so there&apos;s time to do something about the first two.
      </p>
    </>
  ),
  findings: [
    {
      title: "it's called flick tv and there's nothing to flick",
      today: (
        <>
          it opens on a page of posters, so you choose seven minutes of something from one image. one festival
          entry, bao shen by phạm huy, is 91 seconds long and had one like. i doubt many people decided
          against it. they saw a thumbnail.
        </>
      ),
      change:
        "a festival channel that's already playing. every film gets its first ten seconds, then you flick or stay. start with whichever film has been shown the least.",
      risk: "it punishes slow openings, and some good films need a minute. let the director choose which ten seconds.",
      measure: "how many different films get finished in a day, not total plays.",
      mock: (
        <>
          <Today
            wide
            label="today, flick.art/tv"
            src="/media/for/flick-tv.webp"
            alt="Flick TV home page with a grid of film posters"
            width={1280}
            height={551}
          />
          <Channel />
        </>
      ),
    },
    {
      title: "a like looks like a vote, and isn't one",
      today: (
        <>
          under a festival film i see like, tip, share and workflow. the $2,000 audience choice goes to the
          most votes, and voting is only in february, for signed-in people, one vote per film. i couldn&apos;t
          find any of that on the film page.
        </>
      ),
      change:
        "one line under every entry that changes with the calendar. now: voting opens february 6, get a reminder. then: vote. after: how it did. the reminder is also a reason to make an account.",
      risk: "only the official selection can be voted on. so before it's announced, the line has to say \"if it's selected\", or you'll upset people twice.",
      measure: "voters who watched at least five films, and accounts made from the reminder.",
      mock: (
        <>
          <Screen label="under a film, in january">
            <Photo label="film" className="h-28" />
            <div>
              <b>Bao Shen</b>
              <Small>Phạm Huy, 1:31. Festival entry</Small>
            </div>
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              <b>If it&apos;s selected, you can vote Feb 6 to 19</b>
              <Small>One vote per film. Likes don&apos;t count.</Small>
            </div>
            <Mock>Remind me</Mock>
          </Screen>
          <Screen label="the same place, in february">
            <Photo label="film" className="h-28" />
            <div>
              <b>Bao Shen</b>
              <Small>Phạm Huy, 1:31. Official selection</Small>
            </div>
            <div>
              <Row>
                <span>You&apos;ve watched</span>
                <span>7 of 40</span>
              </Row>
              <Row>
                <span>Voting closes</span>
                <span>in 6 days</span>
              </Row>
            </div>
            <Mock>Vote for this one</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: 'the best ad for flick is hidden behind "workflow 21"',
      today: (
        <>
          people can open how a film was made and that&apos;s the thing nobody else has. but it&apos;s a grey
          button between share and the supporters, with a number i had to guess the meaning of.
        </>
      ),
      change:
        "put it on pause. stop on a shot you like and it offers that shot: what went in, what came out, and a way to try it with your own picture.",
      risk: "not every director wants to show their work, and a pause should still feel like a pause. so it's one small line, and directors pick which shots are open.",
      measure: "people who go from watching to a first shot of their own in one visit.",
      mock: (
        <>
          <Screen label="pause">
            <Photo label="the shot you stopped on, 0:41" className="h-36" />
            <div className="flex items-center justify-between gap-3">
              <span>Two people on a pier, in wool</span>
              <span className="shrink-0 font-bold">How?</span>
            </div>
          </Screen>
          <Screen label="how">
            <p className="text-[20px] font-bold leading-[1.2] tracking-[-0.02em]">This shot, in 3 steps</p>
            <div>
              <Row>
                <span>A photo of a real pier</span>
              </Row>
              <Row>
                <span>Turned into felt and clay</span>
              </Row>
              <Row>
                <span>Slow push in, 4 seconds</span>
              </Row>
            </div>
            <Mock>Try it with my photo</Mock>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    '"forgive me?" shows up twice in a row under more from the same director. hide the repeat.',
    "follow me is on the film page twice, both above the fold. one of them could be the festival line.",
    'search suggests a genre. a length might help more people, like "under two minutes".',
  ],
  me: [
    "parrot (yc f25, same batch as you), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i shoot and cut my own reels, mostly chess, soccer and climbing with strangers. my first youtube video comes out in january.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
