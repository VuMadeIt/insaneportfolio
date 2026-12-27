import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Requests } from "./Requests";

export const audit: Audit = {
  slug: "kindred",
  company: "Kindred",
  title: "three things i'd fix first in kindred",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo in canada. i&apos;d like to be your product
        design or design engineering intern, summer 2027, remote.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id1603228195">app store page</A> and the 37 written reviews
        from this year (us, uk and canada). most of the good ones are about the people and the homes. most of
        the bad ones are about the parts in between, so that&apos;s what this is about.
      </p>
    </>
  ),
  findings: [
    {
      title: "people with credits can't get a yes",
      today: (
        <>
          you can ask two homes at a time, and then you wait. someone who had hosted 56 nights spent weeks
          trying to get to new york (apr 5). someone else sent six requests in a week and heard nothing within
          48 hours (apr 28).
        </>
      ),
      change:
        "keep the limit of two, but let guests line up more homes behind them. a day without an answer, or a no, and the next one gets asked. the first yes cancels the rest.",
      risk: "a host could say yes just after a guest gets another yes. so the guest confirms at the end, and a quiet host is told they can still answer but aren't the only one.",
      measure:
        "days from first request to a confirmed stay, and how many people with credits book again within six months.",
      mock: (
        <>
          <Screen label="one list, one note">
            <div>
              <Small>New York, May 8 to 12</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Put them in order
              </p>
            </div>
            <div>
              {["Fort Greene, 1 bed", "Astoria, studio", "Crown Heights, 1 bed", "Harlem, 2 bed"].map(
                (h, i) => (
                  <Row key={h}>
                    <span>
                      {i + 1}. {h}
                      <Small>
                        {
                          [
                            "Usually answers in a day",
                            "Usually answers in 3 days",
                            "Usually answers in hours",
                            "New host",
                          ][i]
                        }
                      </Small>
                    </span>
                    <span aria-hidden>≡</span>
                  </Row>
                ),
              )}
            </div>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">
              <Small>Your note, sent to each host</Small>
              Visiting my sister, just me. I&apos;ll water anything that needs it.
            </div>
            <Mock>Ask the first two</Mock>
          </Screen>
          <Requests />
        </>
      ),
    },
    {
      title: "the fees come as a surprise",
      today: (
        <>
          your store page says $350 for 7 nights. five of the 37 reviews are about fees, mostly that they add
          up by the night: &quot;kindred also charges its own service fee per night, and that money goes to
          the platform&quot; (jul 10)
        </>
      ),
      change:
        "show the full total on the home itself, before anyone writes a note to a host. say what each part is and who gets it.",
      risk: "fewer people will ask for a home once they see it. my guess is most of them would have dropped off later anyway, with a host already waiting.",
      measure:
        "requests that turn into stays, not requests sent. and how many support messages mention fees.",
      mock: (
        <>
          <Today
            label="today, from your app store page"
            src="/media/for/kindred-price.webp"
            alt="Kindred listing in Amsterdam with $350 for 7 nights next to $3,200 for standard rentals"
            width={640}
            height={725}
          />
          <Screen label="proposed (example split)">
            <div>
              <Small>Amsterdam, 7 nights</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                $350 and 7 credits
              </p>
            </div>
            <div>
              <Row>
                <span>
                  Cleaning, once
                  <Small>Goes to the cleaner</Small>
                </span>
                <span>$126</span>
              </Row>
              <Row>
                <span>
                  Service, $32 a night
                  <Small>Goes to Kindred: support and cover for damage</Small>
                </span>
                <span>$224</span>
              </Row>
              <Row>
                <span>
                  The home
                  <Small>7 of your 12 credits</Small>
                </span>
                <span>$0</span>
              </Row>
            </div>
            <Small>Nothing gets added later.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "nobody checks the key before the guest does",
      today: (
        <>
          one guest dragged luggage through snow for over an hour because the app had old pickup instructions
          (sept 17). another got to brussels with a small child and the keys weren&apos;t there (aug 18).
          support asked for a photo of the empty box.
        </>
      ),
      change:
        "the cleaner is the last person in the home, so they take a photo of the key in its place. the guest sees that photo and when it was taken. if there isn't one by noon, a person at kindred gets told, not the guest.",
      risk: "it's one more job for cleaners, and some doors use a code. so: one photo, only for homes with a real key, or a tap that says the code worked.",
      measure: "arrivals where the guest contacts support in the first hour.",
      mock: (
        <>
          <Screen label="the cleaner, on the way out">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">Last thing: the key</p>
            <Photo label="photo of the key in the lockbox" className="h-32" />
            <div>
              <Row>
                <span>Door locked</span>
                <span>✓</span>
              </Row>
              <Row>
                <span>Alarm set</span>
                <span>✓</span>
              </Row>
            </div>
            <Mock>Send and finish</Mock>
          </Screen>
          <Screen label="the guest, on arrival day">
            <div>
              <Small>Rue Haute 41, from 3 PM</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Your key is there
              </p>
              <Small>Checked today, 11:52 AM</Small>
            </div>
            <Photo label="same photo" className="h-24" />
            <span>Black lockbox, left of the blue door. Code 4471.</span>
            <Mock quiet>It&apos;s not here</Mock>
            <Small>
              Calls a person. If it isn&apos;t fixed in 30 minutes, we book you somewhere for tonight.
            </Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    'saying no to a request blocks those dates on the host\'s calendar (may 23). ask "is the home still free then?" first.',
    "a first-time guest missed that a home was for one person (dec 21). if they said two in search, say it before they can ask.",
    "a host missed the damage deadline because it was in a separate email (oct 29). put the date at the top of the chat they were already using.",
  ],
  me: [
    "passion nails: my mom's salon. i built the booking site and the app her staff use, so i've designed for both sides of a visit.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["passion-nails", "parrot"],
};
