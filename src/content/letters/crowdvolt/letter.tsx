import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Photo, Row, Screen, Small, Steps } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { LateOffer } from "./LateOffer";

const store = "https://apps.apple.com/us/app/id6784803198";

export const audit: Audit = {
  slug: "crowdvolt",
  company: "CrowdVolt",
  title: "three things i'd fix first in crowdvolt",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern in new york, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your <A href={store}>app store page</A> and all 39 written reviews on
        it. 30 of those are 5 stars, so i went looking in the other nine.
      </p>
    </>
  ),
  findings: [
    {
      title: "offers close when the show starts",
      today: (
        <>
          you can buy and sell all night, but not make an offer. two of the nine reviews are about this.
          &quot;you can&apos;t make offers once it&apos;s started? who designs this type of stuff?&quot; (dec
          3)
        </>
      ),
      change:
        "let offers run after doors, but make them shrink and expire. the buyer sets a start, a floor and a stop time. the seller only sees what each person would pay this minute.",
      risk: "sellers could wait for the price to fall. so they never see the slope, just the current number. the stop time also can't go past last entry, which you'd need from the venue.",
      measure: "tickets sold between doors and last entry, and how many accepted offers get refused.",
      mock: <LateOffer />,
    },
    {
      title: "sellers can't see when they'll be paid",
      today: (
        <>
          one seller waited five days after the event and kept hearing &quot;we&apos;ll escalate this&quot;.
          another sold through dice and was still asked for proof. a third gave you 3 stars because the payout
          asked for too much.
        </>
      ),
      change:
        "one payout screen with a date on it from the moment the ticket sells. if it's held, say why, who has to act, and when the next update is.",
      risk: "a date you miss is worse than no date. start with the ones you control, like dice transfers, and show a range for the rest.",
      measure:
        "support tickets per 100 sales that ask where the money is, and how many people sell a second time.",
      mock: (
        <>
          <Screen label="right after the sale">
            <div>
              <Small>1 GA ticket, sold for $75</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Paid by Tue, Dec 8
              </p>
            </div>
            <Steps
              items={[
                { text: "Sold", when: "Fri 9:12 PM", done: true },
                { text: "Buyer has the ticket", when: "Fri 9:13 PM, confirmed by DICE", done: true },
                { text: "Show ends", when: "Sun 4:00 AM", now: true },
                { text: "We send the money", when: "Mon, Dec 7" },
                { text: "It's in your bank", when: "Tue, Dec 8" },
              ]}
            />
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">Nothing needed from you.</div>
          </Screen>
          <Screen label="when something's held">
            <div>
              <Small>1 GA ticket, sold for $75</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                On hold until Dec 10
              </p>
            </div>
            <Steps
              items={[
                { text: "Sold", when: "Fri 9:12 PM", done: true },
                { text: "Buyer says it didn't scan", when: "Sat 11:40 PM", done: true },
                { text: "We're checking with the venue", when: "Next update Mon, 6 PM", now: true },
                { text: "We send the money", when: "Wed, Dec 9 at the latest" },
              ]}
            />
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              <b>Waiting on us.</b> A screenshot of the transfer would speed it up.
            </div>
          </Screen>
        </>
      ),
    },
    {
      title: "the two prices don't say what they are",
      today: (
        <>
          your own store screenshot reads buy $48, sell $75. if i could buy at 48 and sell at 75 i&apos;d do
          it all day, so one of them means something else, and i can&apos;t tell which. ticket type only comes
          up after you tap.
        </>
      ),
      change:
        'name the price, not just the action: cheapest ticket, best offer. list them by ticket type before the tap, since "before 11 pm" and vip aren\'t the same thing.',
      risk: "it's a taller block on a screen that's mostly photo. i'd give up some photo for it on the event page and leave the feed cards alone.",
      measure: "taps on buy or sell that end in a backed-out sheet.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/crowdvolt-listing.webp"
            alt="CrowdVolt event page for John Summit with Buy $48 and Sell $75 buttons"
            width={640}
            height={906}
          />
          <Screen label="proposed">
            <Photo label="artist photo" className="h-36" />
            <div>
              <p className="text-[20px] font-bold tracking-[-0.02em]">John Summit</p>
              <Small>Sat, July 6, 3 PM, Island Pavilion</Small>
            </div>
            <div>
              <div className="flex justify-between pb-2 text-[13px] text-[#5c5c5c]">
                <span>Ticket</span>
                <span className="flex gap-3 text-right">
                  <span className="w-[72px]">Cheapest</span>
                  <span className="w-[72px]">Best offer</span>
                </span>
              </div>
              {[
                ["GA before 11", "$48", "$39"],
                ["GA", "$75", "$45"],
                ["Backstage VIP", "$120", "$90"],
              ].map(([name, buy, sell]) => (
                <Row key={name}>
                  <span>{name}</span>
                  <span className="flex gap-3">
                    <span className="grid h-9 w-[72px] place-items-center rounded-full bg-[#111] font-bold text-white">
                      {buy}
                    </span>
                    <span className="grid h-9 w-[72px] place-items-center rounded-full border-[1.5px] border-[#111] font-bold">
                      {sell}
                    </span>
                  </span>
                </Row>
              ))}
            </div>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'festivals: "why are they only tracking the first day?" (oct 2). a three-day festival should end three times, once per day.',
    'buyers can "stall accepting the ticket, and then cancel without punishment" (nov 5). a 15 minute accept window that both sides can see would fix most of it.',
    'a 5 star review asks for all-time sales history and a price graph (sept 24). it\'s also the best answer to "what should i offer?"',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "my mom's nail salon: designed and built the booking site and the staff app.",
  ],
  work: ["passion-nails", "parrot"],
};
