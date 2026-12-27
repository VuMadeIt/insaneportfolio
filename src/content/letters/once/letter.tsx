import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Late } from "./Late";
import { Recap } from "./Recap";
import { Upload } from "./Upload";

export const audit: Audit = {
  slug: "once",
  company: "Once",
  title: "three things i'd fix first in once",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i shoot and cut my own reels, so an app where
        the whole party holds the camera is my kind of thing. i&apos;d like to be your product design or
        design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://once.film/">your site</A>, your store
        screenshots, and the written reviews on your us, canada and uk app store pages. most of them are very
        happy couples. these three are about what could&apos;ve gone better.
      </p>
    </>
  ),
  findings: [
    {
      title: "nobody knows if their photos made it",
      today: (
        <>
          a wedding guest came home and a lot of theirs were missing (uk, june). you looked into it and found
          why: weak internet at the venue, and the app got closed before it finished uploading. someone else
          lost over half of a bachelorette (canada, august). if there&apos;s a message telling guests to keep
          it open, these two missed it.
        </>
      ),
      change:
        "count the photos that are only on this phone, right under the camera. when it's zero, say it's safe to close. if someone leaves early, remind them once, when they're likely home.",
      risk: "a warning at a wedding can kill the mood. so it's one quiet line, not a popup, and it's gone when they're in.",
      measure: "photos taken against photos in the album, for every event.",
      mock: <Upload />,
    },
    {
      title: "the photo they already took",
      today: (
        <>
          three people wanted to add photos from their own camera, or after the event. one host paid for the
          roll and says it wasn&apos;t clear up front that guests couldn&apos;t (us, september). your answer
          is that shooting inside the app is what makes it feel like a disposable. that&apos;s a good reason.
        </>
      ),
      change:
        'so let the host choose. off by default, up to three each, and marked "added later". and if it\'s off, tell guests on the invite, not after.',
      risk: "it could turn into one more shared folder. three each, and only until the reveal, keeps it a film.",
      measure: "hosts who turn it on, and shots that go unused.",
      mock: <Late />,
    },
    {
      title: "the recap's too short for the night",
      today: (
        <>
          on your own site, someone calls the recap video a nice surprise, but &quot;a bit short compared to
          the number of photos we had&quot; (may). it&apos;s the one thing from the night people will send to
          someone who wasn&apos;t there.
        </>
      ),
      change:
        "let them pick 15, 30 or 60 seconds. every guest gets at least one photo in, and it runs in the order it happened.",
      risk: "a minute of blurry dance floor is long. so start on 30, and let the host tap out the ones they don't want.",
      measure: "recaps that get shared, and new films started from them.",
      mock: <Recap />,
    },
  ],
  smaller: [
    "two people didn't like finding out that more than five costs money (uk, may and june). say \"free for 5\" on the first screen, before they've named the film.",
    "one couple put leaflets on every table and nobody used it (uk, october). give each table one thing to photograph. people like a job.",
    "your screenshots already have a new year's eve party in them. if you see this before the 31st, put that one first.",
  ],
  me: [
    "i shoot and cut my own reels with strangers. my first youtube video comes out the first week of january.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
