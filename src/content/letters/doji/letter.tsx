import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "doji",
  company: "Doji",
  title: "let people argue with the avatar",
  intro: (
    <>
      <p>
        i read all 54 written reviews of doji i could find. people love it, and then a lot of them say some
        version of: who is this tall thin person wearing my clothes? the newest one is from december 8.
      </p>
      <p>
        you&apos;ll probably keep getting closer. but i know how long my legs are and a model has to guess, so
        i&apos;d let people pull it into shape. the trousers keep their real length, which is where it gets
        useful.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 3 stars, nov 1, 2025">
        &quot;great idea but making a taller, skinny version of myself doesn&apos;t help me understand how the
        clothes will fit. i&apos;d love to use the app when you let me keep my short legs and curvy
        hips.&quot;
      </Quote>
      <p>
        someone last september asked for a place to type measurements. that would work, but nobody knows their
        measurements, and a form about your body isn&apos;t a fun thing to fill in. dragging your own waist
        down two centimetres is a bit silly, and you know right away when it&apos;s right.
      </p>
      <p>
        then the app can say things a photo can&apos;t. these are 9 cm too long, you&apos;d need them hemmed.
        i think people would trust the looks that fit a lot more if a few of them didn&apos;t.
      </p>
      <p>
        two problems with it. you need the garment&apos;s real measurements, and plenty of shops don&apos;t
        publish them, so i&apos;d start with trousers, where the inseam is usually listed. and some people
        will make themselves thinner than they are. i&apos;d let them. your{" "}
        <A href="https://www.doji.com/manifesto">manifesto</A> says &quot;try letting the mirror be a
        conversation&quot;, and that&apos;s all this is.
      </p>
      <p>
        i&apos;m lucas, i study systems design at waterloo. i spent last summer at parrot (yc f25) designing
        and building their onboarding, where a mascot talks to you in imessage. before that i designed pages
        for warframe, a game where people spend a very long time on their outfits.
      </p>
      <p>
        your <A href="https://www.doji.com/careers">designer</A> role is for someone with more years than i
        have. if your founding designer could use an intern in williamsburg for summer 2027, i&apos;d love
        that to be me.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "drawn in code, so be nice to the face.",
  work: ["parrot", "sweaterify"],
};
