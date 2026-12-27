import { Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "status",
  company: "Status",
  title: "when the energy runs out, let people leave on a cliffhanger",
  intro: (
    <>
      <p>
        i read your last 500 written reviews on the us app store, from november 24 to christmas. 289 of them
        mention energy. about half of those gave you four or five stars, so these are people who like it and
        got stopped in the middle.
      </p>
      <p>
        so i left the energy alone and changed the last screen. spend your last two, then pick how you walk
        out. it&apos;s free, and it&apos;s what you come back to.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 4 stars, dec 24">
        &quot;this app is super fun and entertaining to make your own arcs and control the worlds, but the
        energy for doing activities or actions is so low! and then i have to wait 12 hours again??&quot;
      </Quote>
      <p>
        they&apos;re making arcs. tv has had to stop people mid-arc forever, and it figured out that where you
        stop is the good part. right now the stop is a timer. it could be the moment you post a blurry photo
        and turn your phone off.
      </p>
      <p>
        then the wait has a job, because the characters need the night to lose their minds about it. and the
        notification in the morning isn&apos;t &quot;your energy is full&quot;, it&apos;s juno asking what
        you&apos;ve done.
      </p>
      <p>
        i&apos;m assuming energy is there because every reply costs you money to make. this adds one more, at
        the end of a session, for people who might not have come back. i&apos;d check it by looking at who
        opens the app the next morning, with and without the exit. if it only makes people angrier about the
        12 hours, i&apos;m wrong and the number is the real problem.
      </p>
      <p>
        i&apos;m lucas. i study systems design at waterloo, i built the onboarding at parrot (yc f25) last
        summer, and before that i designed pages for warframe, so i&apos;ve been around fandoms that notice
        everything. i film videos with strangers too, and i&apos;m starting on youtube in january.
      </p>
      <p>
        i&apos;d love to be your design engineering intern in summer 2027, in new york or from toronto.
        i&apos;d also like to know what happens with the drum kit.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "the band is made up. try leaving three different ways.",
  work: ["parrot", "shufflr"],
};
