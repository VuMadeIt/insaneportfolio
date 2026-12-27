import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Budget } from "./Budget";
import { Fit } from "./Fit";

export const audit: Audit = {
  slug: "doji",
  company: "Doji",
  title: "three things i'd fix first in doji",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. your{" "}
        <A href="https://www.doji.com/careers">designer</A> role needs more years than i have, so i&apos;m
        asking to be your product design or design engineering intern in williamsburg, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id6737292650">app store page</A> and all 54 written reviews i
        could find (us, uk and canada). 23 of them are 5 stars.
      </p>
    </>
  ),
  findings: [
    {
      title: "the avatar always says yes",
      today: (
        <>
          over a dozen reviews say the avatar isn&apos;t their body, usually taller and thinner.
          &quot;i&apos;d love to use the app when you let me keep my short legs and curvy hips.&quot; (nov
          2025) and in your screenshot, the item page has a price, try on and shop, and nothing about how it
          would fit.
        </>
      ),
      change:
        "let people correct two numbers, inside leg and waist, right where they're looking at the trousers. then compare them to the garment and say it plainly, including when it's a no.",
      risk: "you need real garment measurements and many shops don't list them. i'd start with trousers, where the inseam usually is listed, and show nothing when it isn't.",
      measure:
        'shop taps after a "these fit you", and returns, if any store will share them. a no should make the yes worth more.',
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/doji-item.webp"
            alt="Doji item page for a Balenciaga bag with Try On and Shop buttons"
            width={640}
            height={1145}
          />
          <Fit />
        </>
      ),
    },
    {
      title: "prices jump from $21 to $3,000",
      today: (
        <>
          that&apos;s one screen on your store page. someone asked for a max price per category this month
          (dec 12), and two older reviews wish more of it was in reach. the price filter i can see is further
          down, under &quot;shop similar&quot;.
        </>
      ),
      change:
        "ask for a budget once and use it on every shelf. don't hide the expensive things, since trying on a $3,000 bag is half the fun. give them their own shelf, so nobody falls for one by accident.",
      risk: 'people may set it low and buy less. brands may not love the second shelf either. i\'d word it as play, not as "too expensive".',
      measure: "shop taps per session, for people who set a budget against those who don't.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/doji-browse.webp"
            alt="Doji browse screen with items from $21 to $3,000"
            width={640}
            height={1145}
          />
          <Budget />
        </>
      ),
    },
    {
      title: "the closet fills up before you're asked",
      today: (
        <>
          &quot;it loaded my purchase history from gmail account without even asking permission&quot; (dec 17,
          2 stars). maybe there was a permission screen and they missed it. either way, a nice feature landed
          as a privacy scare.
        </>
      ),
      change:
        "ask at the closet, when it's empty and the reason is obvious. say what gets read, show what was found, and add nothing until they pick.",
      risk: "fewer people will connect gmail than if it's part of sign-up. the ones who do will know why, and a closet with six things you chose beats sixty you didn't.",
      measure: "closets with five or more items after a week, and how many people disconnect gmail.",
      mock: (
        <>
          <Screen label="in the empty closet">
            <div>
              <Small>Closet, 0 items</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Want us to look for your clothes?
              </p>
            </div>
            <div>
              <Row>
                <span>We read order emails from clothing shops</span>
              </Row>
              <Row>
                <span>We don&apos;t keep the emails</span>
              </Row>
              <Row>
                <span>You choose what goes in</span>
              </Row>
            </div>
            <Mock>Look in Gmail</Mock>
            <Mock quiet>Add by photo or link</Mock>
          </Screen>
          <Screen label="then you pick">
            <div>
              <Small>From your last 12 months</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                We found 9 things
              </p>
            </div>
            <div>
              {[
                ["Uniqlo, black jeans", true],
                ["Aritzia, wool coat", true],
                ["Nike, running socks", false],
                ["Gift for someone else?", false],
              ].map(([name, on]) => (
                <Row key={String(name)}>
                  <span>{name}</span>
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-[6px] border-[1.5px] border-[#111] text-[14px] ${on ? "bg-[#111] text-white" : ""}`}
                  >
                    {on ? "✓" : ""}
                  </span>
                </Row>
              ))}
            </div>
            <Mock>Add 2 to my closet</Mock>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "someone deleted their account, logged back in and it was still there (apr 20). if deleting takes time, show the date it's gone.",
    "after an update people couldn't find other people's looks and style themes (nov 11). say where things moved, the first time they look.",
    '"tooltips are everywhere" (mar 2). one per session, and only on something they haven\'t used.',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks. it's a game where people care a lot about outfits.",
    "hack canada: a design system with 30+ pieces.",
  ],
  work: ["parrot", "sweaterify"],
};
