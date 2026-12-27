import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { FirstWeek } from "./FirstWeek";

export const audit: Audit = {
  slug: "retro",
  company: "Retro",
  title: "three things i'd fix first in retro",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id6443709020">app store page</A>, your{" "}
        <A href="https://retro.app/ethos">ethos page</A> and this year&apos;s 263 written reviews (us, uk and
        canada). most of them are very happy. only 39 are 3 stars or lower, and at least eight of those are
        about the first problem here.
      </p>
    </>
  ),
  findings: [
    {
      title: "four friends before you've seen it",
      today: (
        <>
          sign up stops until you invite people. four reviews this month are about that screen. in the worst
          one they did invite a friend, and then the friend got stuck on it: &quot;now i still only have one
          friend on retro :(&quot; (dec 20)
        </>
      ),
      change:
        "flip the order. make your first week, then pick who it's for. the invite is the photos, so a friend opens something and not a download page.",
      risk: "an empty retro is a sad retro, and the wall may well work. so the four spots stay on the home screen, open, until somebody's in them.",
      measure:
        "new people with three friends posting by week two, not sign-ups finished. run both for two weeks. if the wall wins, keep it.",
      mock: <FirstWeek />,
    },
    {
      title: "the home screen doesn't say what to do",
      today: (
        <>
          three people this summer said some version of &quot;it&apos;s kinda unclear what im doing&quot; (jun
          22). in your screenshot the title is &quot;week 27&quot; with no dates, and the only hint to add
          something is a plus.
        </>
      ),
      change:
        "call it this week, say which days, and say what's left. put a real photo from today in the empty spot, faded, so adding is one tap on something you already took.",
      risk: "a suggested photo can be a bad one, or a private one. it only ever shows on your own phone, and screenshots and documents are never picked.",
      measure: "people who add a photo on two different days in their first week.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/retro-home.webp"
            alt="Retro home screen titled Week 27 with three photos and a plus"
            width={640}
            height={1141}
          />
          <Screen label="proposed">
            <div>
              <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">This week</p>
              <Small>Jul 3 to 9, four days to go</Small>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <Photo label="Mon" className="h-20" />
              <Photo label="Tue" className="h-20" />
              <Photo label="Wed" className="h-20" />
              <span className="grid h-20 place-items-center rounded-[14px] border-[1.5px] border-dashed border-[#111] text-center text-[13px]">
                Add
                <br />
                this?
              </span>
            </div>
            <Small>You took 6 photos today. Only you can see this one.</Small>
            <div>
              <Row>
                <span>
                  Olson
                  <Small>6 new since Tuesday</Small>
                </span>
                <span className="font-bold">See</span>
              </Row>
              <Row>
                <span>
                  Nathan
                  <Small>Posted this morning</Small>
                </span>
                <span className="font-bold">See</span>
              </Row>
              <Row>
                <span className="text-[#5c5c5c]">2 open spots</span>
                <span className="font-bold">Invite</span>
              </Row>
            </div>
          </Screen>
        </>
      ),
    },
    {
      title: "all video is behind premium",
      today: (
        <>
          nine reviews since july wish they could post one, and most of those are 4 or 5 stars. &quot;great
          app, i wish i didn&apos;t have to pay to post videos, but i get it.&quot; (nov 22)
        </>
      ),
      change:
        "give everyone one short clip a week. it fits how retro already works, friends see what video feels like in a week, and the second clip is where you ask for money.",
      risk: "some people pay only for video, and one a week might be enough for them. so keep it to 15 seconds, and leave longer ones and recaps with sound in premium.",
      measure:
        "premium starts from people who posted their free clip, against today's rate. and cancellations in the first month.",
      mock: (
        <>
          <Screen label="the free one">
            <p className="text-[17px] font-bold">Add to Thursday</p>
            <div className="grid grid-cols-2 gap-2">
              <Photo label="photo" className="h-24" />
              <Photo label="clip, 0:12" className="h-24" />
            </div>
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              <b>This is your clip for the week</b>
              <Small>Up to 15 seconds. You get a new one Monday.</Small>
            </div>
            <Mock>Add clip</Mock>
          </Screen>
          <Screen label="the second one">
            <div>
              <Small>You used this week&apos;s clip on Thursday</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Which one stays?</p>
            </div>
            <div>
              <Row>
                <span>Swap it for this one</span>
                <span>Free</span>
              </Row>
              <Row>
                <span>Save this for Monday</span>
                <span>Free</span>
              </Row>
              <Row>
                <span>Keep both, any length</span>
                <span>Premium</span>
              </Row>
            </div>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "someone with a 367 number (quebec) couldn't pick a country or press next (jun 16). worth checking newer canadian area codes.",
    '"easier to go back in a group of photos" (oct 5). let a tap on the left side do it.',
    "one person couldn't join without a phone number (oct 24). an email, plus one friend who confirms it's them, could cover that.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i film reels with strangers, mostly chess, soccer and climbing, so my camera roll needs a home.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "passion-nails"],
};
