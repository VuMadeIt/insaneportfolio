import { Today } from "@/components/letter/Audit";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Caption } from "./Caption";
import { Word } from "./Word";

export const audit: Audit = {
  slug: "doomlingo",
  company: "Doomlingo",
  title: "three things i'd fix first in doomlingo",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i film reels with strangers and i design and
        build product. i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your store page, your site, and all 61 written app store
        reviews i could find. 43 of them are 4 or 5 stars, and a lot of the others still like the idea.
      </p>
    </>
  ),
  findings: [
    {
      title: "the captions are the lesson, and people don't trust them",
      today: (
        <>
          14 of the 61 reviews say the captions are wrong, late or missing. your site says every subtitle is a
          lesson, so a wrong one teaches the wrong thing. one person got &quot;hermana instead of
          hermano&quot; (march 19). december&apos;s update says clearer subtitles, and the reviews since then
          don&apos;t mention them yet.
        </>
      ),
      change:
        "mark the words you're not sure about. tapping one plays it slower and asks what they heard. that's a listening exercise for them and a fix for everybody after them.",
      risk: "beginners will guess wrong together. so count answers from people above that video's level, and hide a video when too much of it is dotted.",
      measure: "dotted words per video, and how many get settled in a day.",
      mock: (
        <>
          <Caption />
          <Screen label="when most of it is a guess">
            <Photo label="music over the talking" className="h-28" />
            <b>We held this one back</b>
            <span>We could only make out 3 words of 11, so it isn&apos;t in anyone&apos;s feed.</span>
            <div>
              <Row>
                <span>Sent to</span>
                <span>fluent speakers</span>
              </Row>
              <Row strong>
                <span>Comes back</span>
                <span>at 9 of 11</span>
              </Row>
            </div>
            <Small>For the team, not for the person scrolling.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "one tap gives you a paragraph",
      today: (
        <>
          in your own screenshot, tapping &quot;right&quot; opens a card over the boxer: the word, the kind of
          word, the meaning, then the meaning twice more in small white text. one review says it goes
          &quot;way into detail and makes it confusing&quot; (march 19).
        </>
      ),
      change:
        "tap a word, get a word, right under it. the video waits and stays visible. more opens one useful line, not three.",
      risk: "a single word can be wrong in context. so pick it for this sentence, and use the dotted line from above when you're not sure.",
      measure: "words tapped per video, and people who finish the video after tapping.",
      mock: (
        <>
          <Today
            label="today, from your store page"
            src="/media/for/doomlingo-card.webp"
            alt="Doomlingo video with a translation card covering the middle of it"
            width={640}
            height={1175}
          />
          <Word />
        </>
      ),
    },
    {
      title: "it asks why you scrolled, in an app about scrolling",
      today: (
        <>
          three reviews in july describe a popup asking why they skipped a video, one says every two scrolls.
          i don&apos;t know if it&apos;s still there. another tested at b2 korean and still got the basics
          (july 4).
        </>
      ),
      change:
        "read the scroll. leaving in two seconds, tapping six words and watching twice all say something. once in a while put the question in the feed as its own card, where scrolling past is an answer too.",
      risk: "people skip because a video is boring, not because it's hard. so compare them with others at the same level before moving anybody.",
      measure: "videos watched to the end per session, before and after a level change.",
      mock: (
        <>
          <Screen label="proposed: one card, every 20 videos">
            <Small>From your last 20</Small>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">You only tapped 4 words</p>
            <span>Want people who talk faster?</span>
            <Mock>Faster</Mock>
            <Mock quiet>A bit slower</Mock>
            <Small>Or keep scrolling and nothing changes.</Small>
          </Screen>
          <Screen label="what each scroll says">
            <div>
              <Row>
                <span>Left in 2 seconds</span>
                <span>boring</span>
              </Row>
              <Row>
                <span>Tapped 6 words, left</span>
                <span>too hard</span>
              </Row>
              <Row>
                <span>Tapped 2, watched twice</span>
                <span>just right</span>
              </Row>
              <Row>
                <span>Tapped 0, watched it all</span>
                <span>ready for more</span>
              </Row>
            </div>
            <Small>A first guess, to test against people you can ask.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "your store page says doomlingo, formerly doomersion. your creators page says doomersion, formerly doomlingo. pick one before the next video goes viral.",
    "people can't see who made a video (july 18), and one calls it stolen (july 4). put the creator's name and a link on every video, before the creator waitlist opens.",
    "someone was stuck on a russian question typing every version of т (july 4). after two tries, show the answer and move on.",
  ],
  me: [
    "i film reels with strangers: chess, soccer, climbing. my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "sweaterify"],
};
