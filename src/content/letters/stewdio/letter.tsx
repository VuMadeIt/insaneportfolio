import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Meter } from "./Meter";
import { Try } from "./Try";

export const audit: Audit = {
  slug: "stewdio",
  company: "Stewdio",
  title: "three things i'd fix first in stewdio",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i design, i build, and i cut my own videos.
        i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, signed out, on december 27: your site, your{" "}
        <A href="https://www.stewdio.ai/community">community page</A> and your{" "}
        <A href="https://docs.stewdio.ai/">docs</A>. i haven&apos;t been inside the editor, so i stayed out of
        it.
      </p>
    </>
  ),
  findings: [
    {
      title: "the blocks are the best demo, and they're behind a login",
      today: (
        <>
          anyone can open a block and watch it. press use block and it&apos;s a sign in page. after that the
          docs send you to connect an assistant, before you&apos;ve changed one thing.
        </>
      ),
      change:
        "let people put their own words or photos in a block right there, with two or three sliders. ask for the account when they want to keep it, and show them the thing they made.",
      risk: "some people will take the free download and go. it has your mark on it, so i'd call that an ad. and it only needs a few blocks that run light in a browser.",
      measure: "sign ups that start from a block, and how many of those come back to the file within a week.",
      mock: <Try />,
    },
    {
      title: "when an edit fails, it still uses one up",
      today: (
        <>
          free is 30 &quot;mcp writes&quot; a week. your{" "}
          <A href="https://docs.stewdio.ai/troubleshooting">troubleshooting page</A> says a write counts
          &quot;even if the edit fails&quot;. so somebody new, writing bad prompts, runs out first. and
          they&apos;d have to know what an mcp write is to see it coming.
        </>
      ),
      change:
        "don't charge for the failed ones. call it something a video editor would say, like asks. keep the count in the file, next to what each one did, and say that edits by hand are always free.",
      risk: "a failed edit can still cost you something to run. so forgive up to ten a week, and look at who hits that. it's probably a bug report.",
      measure: "free accounts that export a video in week one, and how many asks it took them.",
      mock: (
        <>
          <Meter />
          <Screen label="and at zero">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              That&apos;s 30 this week
            </p>
            <span>You can still change everything by hand, and export.</span>
            <div>
              <Row>
                <span>Speed</span>
                <span>1.5x</span>
              </Row>
              <Row>
                <span>Cards</span>
                <span>8</span>
              </Row>
              <Row>
                <span>Tilt</span>
                <span>-45°</span>
              </Row>
            </div>
            <Mock>Keep editing by hand</Mock>
            <Mock quiet>Ask without limits, $20 a month</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: "the community is blake",
      today: (
        <>
          the page says blocks are &quot;published by people using stewdio&quot;. all 24 i could see are by
          @blake. they&apos;re good, which makes it a hard room to post your first one in.
        </>
      ),
      change:
        "make the smallest post a version, not a new block. swap the photos in blake's ring and it shows up under his, with your name. the mark on free exports can point back to the block it came from.",
      risk: "forty versions of one ring gets boring. so show the original on the front page and keep the versions inside it, until one gets more saves than the original.",
      measure: "people other than you two with something published. right now it might be zero.",
      mock: (
        <>
          <Today
            wide
            label="today, stewdio.ai/community"
            src="/media/for/stewdio-community.webp"
            alt="Stewdio community page, a grid of blocks that are all by @blake"
            width={1280}
            height={879}
          />
          <Screen label="proposed: open a block">
            <div>
              <b>Ring at minus 45</b>
              <Small>By blake. 6 versions</Small>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Photo label="dog photos, ana" className="h-20" />
              <Photo label="shoe drop, kit" className="h-20" />
              <Photo label="wedding, jo" className="h-20" />
              <Photo label="yours" className="h-20" />
            </div>
            <Mock>Swap in my photos</Mock>
          </Screen>
          <Screen label="the end of a free export">
            <Photo label="last second of the video" className="h-36" />
            <div>
              <b>Made with Stewdio</b>
              <Small>From Ring at minus 45, by blake</Small>
            </div>
            <span className="underline underline-offset-4">stewdio.ai/b/ring-45</span>
            <Small>One link in the caption, and the next person starts from the same block.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'a lot of names start with "abstract geometry", and the cards cut them off right after it. put the part that\'s different first.',
    'every block i saw is typed "composition". sort them by what you bring: photos, words, or nothing.',
    'the setup check asks people to paste read_documentation({ topic: "overview" }). "list my stewdio files" would tell them the same thing.',
  ],
  me: [
    "i shoot and cut my own reels, mostly chess, soccer and climbing with strangers. my first youtube video comes out in january.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
