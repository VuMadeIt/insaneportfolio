import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { NotMe } from "./NotMe";

export const audit: Audit = {
  slug: "shelf",
  company: "Shelf",
  title: "three things i'd fix first in shelf",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern in new york, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id1667391175">app store page</A> and the 92 written reviews
        since september (us, uk and canada).
      </p>
    </>
  ),
  findings: [
    {
      title: "no music account, no shelf",
      today: (
        <>
          five reviews since october are from people who don&apos;t use spotify, apple music or youtube music.
          some never got past sign-up. &quot;i use an mp3 player so the fact i must link one [...] is
          annoying&quot; (nov 10)
        </>
      ),
      change:
        "let people start by naming three things they love, from any category. show a first result from those three, then offer to connect an app to make it better.",
      risk: "three titles make a thin result, and a bad first one is worse than a wait. so it should say it's a first guess, and pick the kind of result that works with little data.",
      measure:
        "how many sign-ups reach a first result, and how many of the typed-in ones connect an app within a week.",
      mock: (
        <>
          <Screen label="first screen">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              Name three things you love
            </p>
            <div>
              <Row>
                <span>
                  Tamino
                  <Small>Artist</Small>
                </span>
                <span>✓</span>
              </Row>
              <Row>
                <span>
                  Piranesi
                  <Small>Book</Small>
                </span>
                <span>✓</span>
              </Row>
              <Row>
                <span className="text-[#5c5c5c]">A show, film, game...</span>
              </Row>
            </div>
            <Mock>1 more</Mock>
            <span className="text-center underline underline-offset-4">Connect an app instead</span>
          </Screen>
          <Screen label="first result">
            <div>
              <Small>First guess, from 3 things</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                You like being a little lost
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Photo label="album" className="h-20" />
              <Photo label="book" className="h-20" />
              <Photo label="show" className="h-20" />
            </div>
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              <b>Want a better one?</b> Connect one app you already use, or add five more things.
            </div>
          </Screen>
        </>
      ),
    },
    {
      title: "someone else's shows end up in your results",
      today: (
        <>
          netflix brings in every profile in the house (three reviews, two from people who had picked their
          own). &quot;there are shows my little siblings watch that don&apos;t relate to me.&quot; two people
          looked for a way to remove something and couldn&apos;t find one.
        </>
      ),
      change:
        "put the fix on the result, since that's where it looks wrong. every result lists what it's built on, each with a \"not me\". one follow-up question stops it from coming back next sync.",
      risk: "people will also remove things they're embarrassed by. that's fine for the card, but keep \"me, but leave it out\" separate so it doesn't teach you the wrong thing.",
      measure: "how many people disconnect netflix, and how often a corrected result gets shared.",
      mock: <NotMe />,
    },
    {
      title: "the picks explain themselves, but nobody vouches for them",
      today:
        "the reason under a pick is good, and it's all written by shelf. two people this fall miss seeing what others thought. one says the app now feels \"empty compared to then\" (nov 12). your store page says you can rate and review, so i'd bring that to where the choice gets made.",
      change:
        "keep the reason, make it shorter, and add one person whose taste overlaps with yours on something named. then a way to answer: save it, seen it, or not for me.",
      risk: "new titles won't have anyone yet. show nothing in that case, not a stranger with a star rating.",
      measure: "saves per pick shown, with a person against without.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/shelf-pick.webp"
            alt="Shelf recommending the film Splitsville with a written reason"
            width={640}
            height={1069}
          />
          <Screen label="proposed">
            <Photo label="poster" className="h-40" />
            <div>
              <p className="text-[20px] font-bold tracking-[-0.02em]">Splitsville</p>
              <Small>You gave The Drama five stars. Same messy couples, played louder.</Small>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">
              <b>June, 4 stars</b>
              <Small>Also loved Evenings and Weekends</Small>
              <p className="mt-1.5">&ldquo;Funny until about the bathtub, then very funny.&rdquo;</p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[14px] font-bold">
              <span className="grid h-11 place-items-center rounded-full bg-[#111] text-white">Save</span>
              <span className="grid h-11 place-items-center rounded-full border-[1.5px] border-[#111]">
                Seen it
              </span>
              <span className="grid h-11 place-items-center rounded-full border-[1.5px] border-[#111]">
                Not me
              </span>
            </div>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "profile colours change back or come out different after you save them (five reviews since september). probably a bug, but the profile is the thing people share.",
    "you signed up with gmail on android, and the iphone app only asks for a phone number (sept 13). let either one find the account.",
    "a quiz can only be retaken three times (dec 14). results that change with your taste are the reason to come back.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "sweaterify"],
};
