import { A } from "@/components/letter/Letter";
import { Mock, Photo, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Rest } from "./Rest";

export const audit: Audit = {
  slug: "locket",
  company: "Locket",
  title: "three things i'd fix first in locket",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id1600525061">app store page</A> and 511 written reviews from
        this year (us, uk and canada). 425 of those are 4 or 5 stars, so these are fixes around a thing that
        works.
      </p>
    </>
  ),
  findings: [
    {
      title: "saying yes to friend 21 means removing someone",
      today: (
        <>
          20 is a good limit, and some reviews love you for it. but it only works one way. &quot;i feel bad
          that i can only have 20 friends. i have to turn down so many friends&quot; (dec 23)
        </>
      ),
      change:
        "let a friend rest. they're never told, old photos stay, and if they send a photo it still arrives. 20 stays 20, it's just the 20 from this month.",
      risk: "more friends is a reason to buy gold, so this could cost some sales. and if anyone ever works out they're resting, it's worse than being removed. never hint at it.",
      measure:
        "gold purchases and week eight use, for people who rested someone against people who removed someone.",
      mock: <Rest />,
    },
    {
      title: "a phone number is the only key",
      today: (
        <>
          eight reviews since july ask for email, many from people with no number at all. and one person
          signed up with a new number and landed inside a stranger&apos;s account, photos and all (dec 18).
          numbers get reused.
        </>
      ),
      change:
        "add email as a second way in. when a number that's been quiet for months signs in on a new phone, ask one question before showing anything, and make \"that's not me\" start a fresh account.",
      risk: "a check like this will lock out some real owners. so it only runs on a new phone after a long gap, and email is the way back in.",
      measure:
        'sign-ups that stop at the phone step, and how often "that\'s not me" gets tapped. even a few is worth it.',
      mock: (
        <>
          <Screen label="sign up">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">How should we find you?</p>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">Phone number</div>
            <Mock>Next</Mock>
            <Mock quiet>I don&apos;t have a number, use email</Mock>
            <Small>With email, friends add you by link.</Small>
          </Screen>
          <Screen label="old number, new phone">
            <div>
              <Small>This number already has a Locket</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Name one friend on it
              </p>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3 text-[#5c5c5c]">First name</div>
            <Mock>Check</Mock>
            <Mock quiet>That&apos;s not me, start fresh</Mock>
            <Small>No hints and no photos until this is sorted.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "the photo you took an hour ago costs money",
      today: (
        <>
          six reviews this year want to send from their camera roll without paying. one has a broken camera
          and can&apos;t send anything (sept 15). i get why it&apos;s closed: a photo from right now is the
          whole idea.
        </>
      ),
      change:
        "open it for photos from today, one a day, with the real time on it. it's still what you're doing. anything older stays in gold.",
      risk: "fewer live photos, more nice ones. that would quietly turn locket into something else. it's why it's one a day, and why friends see \"2 hours ago\".",
      measure: "photos taken in the app per person. if that drops at all, turn it off.",
      mock: (
        <>
          <Screen label="next to the camera button">
            <div>
              <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">From today</p>
              <Small>One a day. Older photos are in Gold.</Small>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Photo label="8:40 AM" className="h-20" />
              <Photo label="12:15 PM" className="h-20 outline-2 outline-[#111]" />
              <Photo label="1:02 PM" className="h-20" />
            </div>
            <Mock>Send to 20 friends</Mock>
          </Screen>
          <Screen label="what your friend sees">
            <Photo label="photo" className="h-40" />
            <div className="flex justify-between">
              <b>jo</b>
              <Small>taken 2 hours ago</Small>
            </div>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "a 100 day streak ended after one busy day (oct 31). let a friend save it for you once a month.",
    'you can\'t save more than one photo at a time (dec 24). a "save all from this month" would cover most of it.',
    "adding three friends for free gold didn't work for two people this month (dec 19, dec 21). show who counted and why.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "passion nails: my mom's salon. i built the booking site and the app her staff use. she'd be the first person on my widget.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "passion-nails"],
};
