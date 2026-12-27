import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Sketch } from "./Sketch";

export const audit: Audit = {
  slug: "wavedash",
  company: "Wavedash",
  title: "three things i'd fix first on wavedash",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i was a product designer on warframe. i&apos;d
        like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view of <A href="https://wavedash.com">wavedash.com</A>, signed out, and your{" "}
        <A href="https://docs.wavedash.com/sdk/setup">docs</A>, on december 27.
      </p>
    </>
  ),
  findings: [
    {
      title: "a clip ends where a game could start",
      today: (
        <>
          you have a record button that saves{" "}
          <A href="https://wavedash.com/games/sumbasurf/clips">up to a minute</A>, and games with no download.
          other places have to end a clip on a store page. you don&apos;t.
        </>
      ),
      change:
        "when someone records, let the game attach a note about where they were. the link passes it back through your launch params, and the person watching gets the controls right where their friend messed up.",
      risk: "loading. it only works if the game is ready when the video stops, so load it while the clip plays, and start with your five lightest games. games that skip the note get a play button.",
      measure:
        "clip viewers who play for over a minute. your creator fund pays by playtime, so developers would want this too.",
      mock: (
        <>
          <figure className="w-full max-w-[320px]">
            <figcaption className="mb-3 text-[15px] leading-[1.4] text-muted">
              watch nico&apos;s clip to the end
            </figcaption>
            <div className="overflow-hidden rounded-[26px] border-[1.5px] border-ink">
              <Sketch />
            </div>
          </figure>
          <Screen label="what the game has to do">
            <div>
              <Row>
                <span>
                  1. You press record
                  <Small>Wavedash asks the game: where are they?</Small>
                </span>
              </Row>
              <Row>
                <span>
                  2. The game answers
                  <Small>roof: 4, speed: 14, score: 212</Small>
                </span>
              </Row>
              <Row>
                <span>
                  3. The clip carries it
                  <Small>One link, no account needed</Small>
                </span>
              </Row>
              <Row>
                <span>
                  4. A friend watches
                  <Small>The game loads behind the video</Small>
                </span>
              </Row>
              <Row strong>
                <span>5. Their turn, same roof</span>
              </Row>
            </div>
          </Screen>
        </>
      ),
    },
    {
      title: "three sign up boxes before the first game",
      today: (
        <>
          signed out, the home page asks at the top, in the sidebar and at the bottom of it. the reasons are
          cloud saves, achievements and friends, and a new person doesn&apos;t have any of those yet.
        </>
      ),
      change:
        "give the top of the page to playing. ask for the account right after there's something to lose, and name that thing.",
      risk: "fewer sign ups on day one, and some people leave after one game without you knowing who they were. so keep one small sign in link for people coming back.",
      measure: "accounts that play on a second day, against today's.",
      mock: (
        <>
          <Today
            wide
            label="today, wavedash.com signed out"
            src="/media/for/wavedash-front.webp"
            alt="Wavedash home page with a sign in banner on top and a join box in the sidebar"
            width={1280}
            height={837}
          />
          <Screen label="proposed: the top of the page">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              What have you got time for?
            </p>
            <div>
              <Row>
                <span>
                  Five minutes
                  <Small>Mahjong Solitaire, Cat Rescue</Small>
                </span>
                <span className="font-bold">Play</span>
              </Row>
              <Row>
                <span>
                  A friend&apos;s here
                  <Small>SumbaSurf, 46 playing now</Small>
                </span>
                <span className="font-bold">Play</span>
              </Row>
              <Row>
                <span>
                  On my phone
                  <Small>Touch controls only</Small>
                </span>
                <span className="font-bold">See all</span>
              </Row>
            </div>
          </Screen>
          <Screen label="and the ask, after a run">
            <div>
              <Small>SumbaSurf, Uluwatu</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                312 m. That&apos;s 9th today
              </p>
            </div>
            <span>It&apos;s only on this browser. Want to keep it?</span>
            <Mock>Keep my run</Mock>
            <Mock quiet>Go again</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: "when a game won't start, the page gives up",
      today: (
        <>
          i loaded sumbasurf in an automated edge browser, which is a weird visitor. it said it couldn&apos;t
          initialize the session, and to reload, disable privacy extensions or try another browser. real
          people with old laptops will see that box too.
        </>
      ),
      change:
        "check before loading, say it in normal words, and keep them playing: send it to their phone, or start something light that works right now.",
      risk: 'guessing wrong would hide a game from someone who could\'ve run it. so always leave a "try anyway".',
      measure: "people who hit that box and are playing something a minute later.",
      mock: (
        <>
          <Screen label="proposed">
            <div>
              <Small>SumbaSurf</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                This browser can&apos;t run it
              </p>
            </div>
            <span>It needs 3D graphics, and they&apos;re turned off here.</span>
            <Mock>Send it to my phone</Mock>
            <Mock quiet>Try anyway</Mock>
            <div>
              <Small>These work here right now</Small>
              <Row>
                <span>Mahjong Solitaire</span>
                <span className="font-bold">Play</span>
              </Row>
              <Row>
                <span>Vextorial</span>
                <span className="font-bold">Play</span>
              </Row>
            </div>
          </Screen>
          <Screen label="and for the developer">
            <div>
              <Small>SumbaSurf, last 7 days</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                38 people couldn&apos;t start
              </p>
            </div>
            <div>
              <Row>
                <span>3D graphics off</span>
                <span>21</span>
              </Row>
              <Row>
                <span>Ran out of memory</span>
                <span>12</span>
              </Row>
              <Row>
                <span>Closed while loading</span>
                <span>5</span>
              </Row>
            </div>
            <Small>Example numbers.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'trending has one game in it, and it\'s also first in recommended. until there are more, call it "most people are in".',
    "an empty clips tab talks about your clips only. show the best one from anyone, so people see what record is for.",
    "the cookie box covers part of the first row of games. a thin bar would do.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it, and for the little skate game up there.",
  ],
  work: ["parrot", "sweaterify"],
};
