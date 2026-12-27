import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Exit } from "./Exit";

export const audit: Audit = {
  slug: "status",
  company: "Status",
  title: "three things i'd fix first in status",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern, summer 2027, in new york or from toronto.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id6596771144">app store page</A> and your last 500 written us
        reviews (nov 24 to christmas). 289 of them mention energy, and about half of those still gave you 4 or
        5 stars. i&apos;m assuming energy exists because replies cost you money, so none of this removes it.
      </p>
    </>
  ),
  findings: [
    {
      title: "the story stops on a timer",
      today: (
        <>
          people like that they can &quot;make your own arcs&quot; (dec 24). then the energy runs out, and the
          last thing they see is a wait. tv has always had to stop mid-arc too. it just picks a good place to
          do it.
        </>
      ),
      change:
        "keep one free action for the end. you pick how you walk out, the characters react while you're gone, and the notification is one of them, not a full battery.",
      risk: "it's one more reply you pay for, and it could annoy people more if the wait is still a day. it has to be good enough to screenshot.",
      measure: "who opens the app the next morning, with and without the exit.",
      mock: <Exit />,
    },
    {
      title: "nobody knows what's left, or for how long",
      today: (
        <>
          reviews name waits of 1, 6, 10, 12, 22 and 24 hours. ads for energy run out too, often as a
          surprise: &quot;no ads within your region&quot; (dec 24). and in your screenshot, the event choices
          don&apos;t say what they cost.
        </>
      ),
      change:
        "say it before people start: what you have, what each choice costs, when it comes back, how many ads are left. then a short session feels planned and not cut off.",
      risk: "showing the limit makes it feel smaller on day one. i'd show the full line only from half empty, and the cost always.",
      measure:
        "reviews that mention energy at 1 or 2 stars, and sessions that end at zero against sessions people end themselves.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/status-event.webp"
            alt="Status event with choices such as burn it down and drop receipts, with no energy cost shown"
            width={640}
            height={580}
          />
          <Screen label="proposed">
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              <b>8 energy left</b>
              <Small>Full again at 9 AM. 2 ads left today.</Small>
            </div>
            <p>Anonymous &ldquo;sources&rdquo; are flooding the timeline. How do you respond?</p>
            <div>
              <Row>
                <span>
                  Burn it down
                  <Small>4 characters will answer</Small>
                </span>
                <span className="font-bold">3</span>
              </Row>
              <Row>
                <span>
                  Drop receipts
                  <Small>2 characters will answer</Small>
                </span>
                <span className="font-bold">2</span>
              </Row>
              <Row>
                <span>Stay silent</span>
                <span className="font-bold">Free</span>
              </Row>
            </div>
          </Screen>
        </>
      ),
    },
    {
      title: "characters forget you",
      today: (
        <>
          at least four reviews this month say so. &quot;i&apos;m having to talk them through things that
          happened yesterday&quot; (dec 19). another says keeping it straight means editing a details box with
          a limit of 1,500 letters (dec 15).
        </>
      ),
      change:
        "show what each character remembers as a short list you can fix. pin the big things, cross out the wrong ones. after an event, ask which part should stick.",
      risk: "seeing the list can break the spell. so write it in the character's voice, and keep it one tap behind their profile.",
      measure:
        "how many days people stay in the same world, and how often they correct a memory for the same character twice.",
      mock: (
        <>
          <Screen label="on juno's profile">
            <div>
              <Small>juno</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                things i know about you
              </p>
            </div>
            <div>
              <Row>
                <span>you joined the band in october</span>
                <span className="font-bold">Pinned</span>
              </Row>
              <Row>
                <span>we&apos;re not talking about the drum kit</span>
                <span className="font-bold">Pinned</span>
              </Row>
              <Row>
                <span className="text-[#767676] line-through">you&apos;re married to oldrummer</span>
                <span className="font-bold">Wrong</span>
              </Row>
            </div>
            <Mock quiet>Tell juno something</Mock>
          </Screen>
          <Screen label="right after an event">
            <div>
              <Small>The band meeting is over</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                What should everyone remember?
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Mock>juno took your side</Mock>
              <Mock quiet>You walked out early</Mock>
              <Mock quiet>Nobody needs to know</Mock>
            </div>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "people can't edit or delete a world or a character after making it (dec 25, dec 14, dec 6). let them at least hide it.",
    'someone made a public character without knowing (dec 24). say "anyone can use this" on the button, not after.',
    "ads show up on their own, but run out when you want one for energy (dec 22). save the last few for people who ask.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production. it's a conversation with a mascot in imessage.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks, for a fandom that notices everything.",
    "i film reels with strangers, and my first youtube video comes out in january.",
  ],
  work: ["parrot", "shufflr"],
};
