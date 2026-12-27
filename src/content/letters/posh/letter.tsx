import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Door } from "./Door";

export const audit: Audit = {
  slug: "posh",
  company: "Posh",
  title: "three things i'd fix first in posh",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern, summer 2027, in new york.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your{" "}
        <A href="https://apps.apple.com/us/app/id1556928106">app store page</A>, your{" "}
        <A href="https://support.posh.vip/en/">help center</A> and the last 301 written reviews i could find
        (us, uk and canada). 145 are 5 stars and 119 are 1 star. 31 of the unhappy ones mention a refund.
      </p>
    </>
  ),
  findings: [
    {
      title: "when the door says no, there's nothing to press",
      today: (
        <>
          five reviews since june are from people with a posh ticket who didn&apos;t get in. today the way out
          is profile, settings, contact support, i am an attendee,{" "}
          <A href="https://support.posh.vip/en/articles/10723777-how-to-request-ticket-refunds">
            request a refund
          </A>
          . then it goes to the organizer, who is the one who said no.
        </>
      ),
      change:
        'one button on the ticket, only that night: "they won\'t let me in". pick why. posh already knows if the door is scanning, so the clear cases get money back without asking the organizer.',
      risk: "people will press it from the couch, and organizers will hate it. so it needs your location at the venue, and it only works if you weren't scanned in.",
      measure: "bank disputes per thousand tickets, and 1 star reviews in the two days after a big weekend.",
      mock: <Door />,
    },
    {
      title: "the door has rules the page didn't mention",
      today: (
        <>
          turned away because a friend &quot;was in pink shorts&quot; (june). asked to take off halloween
          makeup at a costume party (nov 5). a free party that was $24 at the door (nov 2025). all three found
          out after they got there.
        </>
      ),
      change:
        "four lines every organizer has to fill in before they can sell: what to wear, age, last entry, and what else you'll pay. show them above the buy button, and again that afternoon.",
      risk: "one more step for organizers, and they're your customers. so fill it in from their last event, and tell them why: a rule you showed is a dispute you win.",
      measure: "refund requests that mention the door, for events with the four lines and without.",
      mock: (
        <>
          <Screen label="proposed: above the buy button">
            <Photo label="flyer" className="h-24" />
            <b>Before you pay</b>
            <div>
              <Row>
                <span>Wear</span>
                <span>No shorts, no caps</span>
              </Row>
              <Row>
                <span>Age</span>
                <span>21, real ID</span>
              </Row>
              <Row>
                <span>Last entry</span>
                <span>12:30 AM</span>
              </Row>
              <Row>
                <span>Also pay</span>
                <span>Coat check, $5</span>
              </Row>
            </div>
            <Mock>Get a ticket, $25</Mock>
          </Screen>
          <Screen label="and that afternoon">
            <div>
              <Small>Friday, 4 PM</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Tonight. Not in shorts
              </p>
            </div>
            <span>Be at the door by 12:30 AM. Bring your ID and $5 for your coat.</span>
            <Mock>Add to calendar</Mock>
            <Mock quiet>I can&apos;t go anymore</Mock>
            <Small>Saying it at 4 PM gives the waitlist a chance.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "your friend's ticket needs its own app",
      today: (
        <>
          to take a ticket from a friend you sign up with a phone number, download the app and accept it
          there. your{" "}
          <A href="https://support.posh.vip/en/articles/10723763-how-to-transfer-tickets">help page</A> says
          the website won&apos;t work. some tickets can&apos;t be sent at all, so &quot;whole parties must
          arrive at the same time&quot; (oct 30).
        </>
      ),
      change:
        "text the friend a ticket that opens in the browser, with their name on it and a wallet button. offer the app the next morning, when there's a reason: who was there, and what's next.",
      risk: "fewer downloads on the night. and a link is easy to copy, so the first phone that opens it keeps it, and the code changes every minute.",
      measure: "friends who get in with a sent ticket, and how many of them buy their own within two months.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/posh-ticket.webp"
            alt="Posh screen saying You're in, with buttons to assign tickets"
            width={640}
            height={1238}
          />
          <Screen label="proposed: what the friend opens">
            <div>
              <Small>posh.vip, in the browser</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Joe got you a ticket
              </p>
            </div>
            <Photo label="code" className="h-32" />
            <div>
              <Row>
                <span>Name at the door</span>
                <span>Kit</span>
              </Row>
              <Row>
                <span>Come when you want</span>
                <span>Before 12:30 AM</span>
              </Row>
            </div>
            <Mock>Add to wallet</Mock>
            <Small>Joe doesn&apos;t have to be there.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "picking friday also shows thursday parties that end after midnight (oct 11). a night belongs to the day it starts.",
    "people can't remove a saved card without writing to support (july and dec). that one looks bad even when nothing is wrong.",
    "somebody has to pick their city again every time (oct 2). remember the last one.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i built the booking site and staff app for my mom's nail salon, so i know a small business on the other side of a booking.",
  ],
  work: ["passion-nails", "parrot"],
};
