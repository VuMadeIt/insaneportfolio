import { Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "howbout",
  company: "Howbout",
  title: "let people pack their own colours when you move them",
  intro: (
    <>
      <p>
        since october, 33 of the 75 written reviews i could find for howbout are about colour. (us, uk and
        canada app stores.) some are about paying. the saddest ones are about opening the app and finding
        everything grey.
      </p>
      <p>
        i&apos;m not going to tell you to make it free again. i think the move could have gone differently.
        tap one colour, then the one it belongs with.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 2 stars, oct 12">
        &quot;i had everything color coded very specifically, and now everything has reverted back to boring
        grey.&quot;
      </Quote>
      <p>
        that person had a system. gym and football could probably share a green. payday could not share with
        anything. nobody at howbout can know that, but they can answer it in about twenty seconds if somebody
        asks.
      </p>
      <p>
        so it asks. your real calendar is behind it the whole time, so you can see if it still reads. and the
        paid plan is right there while you&apos;re trying to choose, which seems like a better moment for it
        than a pop up when the app opens.
      </p>
      <p>
        it&apos;s late for the people who already moved. i&apos;d still send it to them once, if the old
        colours are saved somewhere on your side. if they aren&apos;t, this is only good for the next time you
        have to take something away, and i&apos;d want to see if people who pack for themselves stay longer
        than people who got moved.
      </p>
      <p>
        i&apos;m lucas. i study systems design at waterloo in canada, and my last two jobs were building
        onboarding at parrot (yc f25) and designing pages for warframe, where 1.4 million people showed up in
        two weeks. i&apos;m also the friend with the camera.
      </p>
      <p>
        do you ever take interns from this far away? i&apos;d love to do summer 2027 with you as a design
        engineer.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "a made up month. sam is also made up.",
  work: ["parrot", "shufflr"],
};
