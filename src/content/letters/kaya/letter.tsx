import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Beta } from "./Beta";
import { Home } from "./Home";
import { Log } from "./Log";

export const audit: Audit = {
  slug: "kaya",
  company: "KAYA",
  title: "three things i'd fix first in kaya",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i film reels with strangers, and some of them
        are climbing. your careers page has nothing open, but it says where to write, so i&apos;m asking
        anyway: i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, the web pages for{" "}
        <A href="https://kaya-app.kayaclimb.com/location/Squamish-295658">squamish</A> and one climb there,
        and the written reviews your app store pages show in the us, canada and the uk. some of those are
        years old, so every quote has its date.
      </p>
    </>
  ),
  findings: [
    {
      title: "the beta you need is six seconds long",
      today: (
        <>
          your site says find the beta that fits you. on the web page for detached flake, the videos show a
          name and a face, no height. the newest is 57 seconds and starts before anyone&apos;s on the rock.
          and at the crag they &quot;take sooooo long to load&quot;, when youtube &quot;plays no problem&quot;
          (aug 2025).
        </>
      ),
      change:
        "let whoever posts mark three points: start, crux, top. then show the crux on a loop, from someone about your height, saved with the guide.",
      risk: "most people won't mark anything. so ask viewers: after someone replays the same few seconds three times, that's probably the crux.",
      measure: "how long from opening a climb to putting the phone down.",
      mock: (
        <>
          <Beta />
          <Screen label="when you post one">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              Where&apos;s the hard bit?
            </p>
            <div>
              <Row>
                <span>Off the ground</span>
                <span>0:19</span>
              </Row>
              <Row strong>
                <span>The reach</span>
                <span>0:31</span>
              </Row>
              <Row>
                <span>Top</span>
                <span>0:44</span>
              </Row>
            </div>
            <Mock>That&apos;s right</Mock>
            <Mock quiet>Move it</Mock>
            <Small>A guess from when you stop moving. The whole video stays too.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "log the day, not each climb",
      today: (
        <>
          &quot;how many extra steps do i need to do a simple task! i know what i&apos;m doing&quot; (dec
          2024). that&apos;s about logging: a date that won&apos;t stick, a short menu that has to be opened
          up, and a warning every time the date changes. the same person wants indoor and outdoor kept apart.
        </>
      ),
      change:
        "one list at the end of the day. it knows the area and the date, and shows the climbs near where you were. tap the ones you did.",
      risk: "phones get the boulder wrong when three are side by side. so it's a list to tap, and it never logs anything by itself.",
      measure: "climbs logged on the day they were climbed.",
      mock: <Log />,
    },
    {
      title: "a gym app, a guidebook and a feed walk into a phone",
      today: (
        <>
          this one keeps coming up. &quot;so many features it can feel a bit daunting&quot; (mar 2023).
          &quot;bloated with features and hard to navigate&quot; (jan 2024). &quot;like strava exclusively for
          climbing, a little hard to navigate though&quot; (feb 2024). one person only wants to know
          &quot;where the climbs are&quot; (oct 2025).
        </>
      ),
      change:
        "don't cut anything. change what's first. at the gym it's the new set, at the crag it's the map, on the couch it's your friends.",
      risk: "a home screen that moves around is annoying. so there are only three, the tabs never move, and you can pin one.",
      measure: "taps to the first useful thing, in each place.",
      mock: <Home />,
    },
  ],
  smaller: [
    'someone asked what the benchmarks of an area are (dec 2024). you know: 1,280 people logged superfly and it\'s a 4.5. put ten of those in a list called "start here".',
    "a gym left kaya two months into someone's paid year (oct 2023). pause the rest of the year when that happens, and tell them before they find out.",
    '"my microwave camera was dying" is a real note on detached flake, and it\'s better than any rating. show one good note at the top of each climb.',
  ],
  me: [
    "i shoot and cut my own reels. my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "passion-nails"],
};
