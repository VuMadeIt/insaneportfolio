import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { City } from "./City";
import { Waitlist } from "./Waitlist";

export const audit: Audit = {
  slug: "luma",
  company: "Luma",
  title: "three things i'd fix first in luma",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo, from toronto. i&apos;d like to be your product
        design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, signed out, on december 27: four events on{" "}
        <A href="https://luma.com/toronto">luma.com/toronto</A> and 302 written app store reviews. 240 of them
        are 4 or 5 stars. people love how it looks, so this is about the waiting and the guessing.
      </p>
    </>
  ),
  findings: [
    {
      title: "a waitlist doesn't tell you when to stop waiting",
      today: (
        <>
          a coding meetup on december 27 was full seven hours before it started. the waitlist form asks for a
          name, an email and a promise, and doesn&apos;t say where you&apos;d be in line or when you&apos;d
          hear. the host typed in a link to another session with room. that one was a week earlier. someone
          with a pending request says they &quot;don&apos;t know whether to make plans or cancel&quot; (sep
          5).
        </>
      ),
      change:
        "ask how late you'd still say yes. show the place in line, hold an open spot for 20 minutes, and take people off the list at the time they picked. then offer the same host's next event with room.",
      risk: "hosts who pick guests by hand don't have a line. for those, show the answer-by time only, and remind the host before it passes.",
      measure:
        "no-shows from the waitlist, and people who go to the host's next event after missing this one.",
      mock: (
        <>
          <Waitlist />
          <Today
            label="today, joining the waitlist"
            src="/media/for/luma-waitlist.webp"
            alt="Luma waitlist form asking for a name, an email and a promise to update your RSVP"
            width={640}
            height={1141}
          />
        </>
      ),
    },
    {
      title: "it keeps moving people to another city",
      today: (
        <>
          seven reviews since august 2025 say so. one in san francisco gets portland, one near new york gets
          dallas, and one set the city by hand and it &quot;always resets to nyc&quot; (oct 2, 2025). three of
          the seven still gave 5 stars.
        </>
      ),
      change:
        "make the city something you set, and never change it without asking. when the phone disagrees, ask once: keep your city, or switch until you go home.",
      risk: 'people who really moved could sit in the old city. if they say "until sunday" three weeks in a row, offer to make it home.',
      measure: "city changes by hand per person. it should drop close to zero after the first week.",
      mock: (
        <>
          <City />
          <Screen label="when you open an event somewhere else">
            <Photo label="the event's own cover" className="h-28" />
            <div>
              <b>Demo night</b>
              <br />
              <Small>Saturday, 7:00 PM</Small>
            </div>
            <Row strong>
              <span>This one is in Montreal</span>
              <span>5 h away</span>
            </Row>
            <Mock>Register</Mock>
            <Mock quiet>Ones like it in Toronto</Mock>
            <Small>Looking at it doesn&apos;t move your feed.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "going to your email loses your place",
      today: (
        <>
          two recent 1 star reviews. one left to copy the sign in code, and the app had gone &quot;back to
          registration start&quot; (nov 29). the other tapped an event in an email and landed on the
          app&apos;s home page, with a browser open too (dec 10). both are the reviewers&apos; words, not
          something tested here.
        </>
      ),
      change:
        "save the form the moment the code is sent, and come back to the code box with everything filled in. put a button in the same email that finishes the sign up without the code. every event link opens that event.",
      risk: "a button in an email can be forwarded. so it works once, for ten minutes, and only on the phone that asked for it.",
      measure: "people who ask for a code and finish registering, and time between the two.",
      mock: (
        <>
          <Screen label="the email">
            <Small>Luma</Small>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">482 913</p>
            <span>Or skip the typing:</span>
            <Mock>Finish signing up</Mock>
            <Small>For Social Reading Night, Tuesday 6:00 PM. Works once, on the phone you started on.</Small>
          </Screen>
          <Screen label="back in the app, either way">
            <div>
              <Small>Social Reading Night</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Welcome back. One thing left
              </p>
            </div>
            <div>
              <Row>
                <span>Name</span>
                <span>Lucas</span>
              </Row>
              <Row>
                <span>Ticket</span>
                <span>Standard, free</span>
              </Row>
              <Row strong>
                <span>Code</span>
                <span>_ _ _ _ _ _</span>
              </Row>
            </div>
            <Mock>Register</Mock>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "people ask for a way to save an event before deciding (jan 24, june 18, aug 31). show saved ones side by side by date, so choosing between them is one screen.",
    "searching the exact title doesn't find the event for one person (april 9). if it's private or not listed, say that instead of showing nothing.",
    "a host says some invites never went out even though it said they did (may 12). list who didn't get one and why, next to a resend button.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "i built the booking site and the staff app for my mom's nail salon, so i've designed both sides of an appointment.",
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, and shipped it to production.",
  ],
  work: ["passion-nails", "parrot"],
};
