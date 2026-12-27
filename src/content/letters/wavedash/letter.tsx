import { A } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "wavedash",
  company: "Wavedash",
  title: "a clip that hands you the controls",
  intro: (
    <>
      <p>
        a game clip normally ends with &quot;you should get this&quot;, and then there&apos;s a store page,
        and a download, and nobody gets it.
      </p>
      <p>
        wavedash has no download. so when the clip ends, you could just be playing. here&apos;s one from nico.
      </p>
    </>
  ),
  body: (
    <>
      <p>
        you already have most of this. there&apos;s a record button under your games that saves{" "}
        <A href="https://wavedash.com/games/sumbasurf/clips">up to a minute</A>, and your{" "}
        <A href="https://docs.wavedash.com/sdk/setup">launch params</A> can pass a game anything through its
        link. the missing piece is small: when someone hits record, the game gets to attach a note about where
        they were.
      </p>
      <p>
        in a surf game that&apos;s the beach and the wave. in a racing game it&apos;s the corner. the game
        reads the note when it opens and puts you there. games that don&apos;t bother still get a clip with a
        play button on the end, which is better than a store page.
      </p>
      <p>
        developers might care more than players. your creator fund pays by playtime, and this makes every clip
        a way in.
      </p>
      <p>
        the hard part is loading. the trick only works if the game is ready when the video stops, so i&apos;d
        load it while the clip plays, and i&apos;d start with your lightest five games. a big unity build
        won&apos;t make it in seven seconds.
      </p>
      <p>
        i&apos;m lucas, i study systems design at waterloo. i was a product designer on warframe at digital
        extremes, and last summer i built onboarding at parrot (yc f25). i also shoot and cut my own videos.
      </p>
      <p>
        your jobs page asks for a reason you should talk, so this is mine. i&apos;d like to intern with you in
        summer 2027 and design and build things like this one.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "a real game, if a short one. sorry nico.",
  work: ["parrot", "reboot"],
};
