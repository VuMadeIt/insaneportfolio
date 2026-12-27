import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Menu } from "./Menu";
import { Outside } from "./Outside";
import { Viewers } from "./Viewers";

export const audit: Audit = {
  slug: "streamable",
  company: "Streamable",
  title: "three things i'd change on your dashboard",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. your{" "}
        <A href="https://www.ycombinator.com/companies/streamable/jobs/IbXxmgg-design-ux-internship">
          design internship
        </A>{" "}
        is the job i want, for summer 2027. your contract post asks for a brief mockup of a better page, so
        here are three.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: the dashboard preview on{" "}
        <A href="https://streamable.run/">your homepage</A>, your setup guides and your weekly updates. the
        real one&apos;s behind a sign-up, so some of this may already be better than it looks.
      </p>
    </>
  ),
  findings: [
    {
      title: "say what viewers see",
      today: (
        <>
          the preview has a picture, a green dot, a 60-second bitrate chart, latency and dropped frames. when
          the signal goes, a streamer on a street has to turn all that into one answer: am i still on? your
          drop protection already did the work. nothing in the preview says so.
        </>
      ),
      change:
        "one line at the top that's always about the viewer, and one button that fits the moment. the numbers go underneath, for whoever's producing.",
      risk: "some streamers do read bitrate, and hiding it would annoy them. so it moves down a level, and a moderator can keep it open.",
      measure: "streams that get ended by hand within two minutes of a drop.",
      mock: <Viewers />,
    },
    {
      title: "a menu that knows you're live",
      today: (
        <>
          the preview&apos;s sidebar has 13 pages, from dashboard to referrals, all the same size, whether
          you&apos;re setting up on a tuesday or live in front of thousands. most of them are things you set
          once.
        </>
      ),
      change:
        "off air, it's a setup list. on air, it's the three things you'd touch mid-stream, and the rest is one tap down.",
      risk: "menus that move are annoying to learn. so it only changes twice, when you start and when you end, and never in between.",
      measure: "taps from opening the dashboard to the first scene change, on a phone.",
      mock: <Menu />,
    },
    {
      title: "one button for walking out the door",
      today: (
        <>
          <A href="https://streamable.run/guides/how-to-add-moblin-as-an-ingest">your guide</A> for going from
          desk to street says to start moblin, check its ingest shows online, then pick the moblin scene.
          that&apos;s the best part of the product, and it&apos;s three steps while you&apos;re putting your
          shoes on.
        </>
      ),
      change:
        "press one button and go. the desk stays on air until the phone's picture has been steady for five seconds, then it switches.",
      risk: "it could switch when you're not ready, and show your hallway. so it shows what's coming, and never mind is always there.",
      measure: "how many desktop streams go outside at least once a month.",
      mock: <Outside />,
    },
  ],
  smaller: [
    'your android app says "phone signal" and the dashboard says "ingest". the app\'s right. use its words everywhere, and keep ingest for the api.',
    "adding an admin moderator or scene switcher means stopping the server first. if that can't change, let the invite wait and say it starts next stream.",
    "the relay region goes back to global every time the page reloads. remember it, or someone in seoul copies the wrong address.",
  ],
  me: [
    "i film reels with strangers on the street, chess included. i shoot and cut them myself, and my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "reboot"],
};
