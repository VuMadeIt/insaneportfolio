import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "mochi",
  company: "Mochi",
  title: "if mochi drew it wrong, the fix should be free",
  intro: (
    <>
      <p>
        somebody asked mochi for a scene in october and it came back in another language. they paid gems for
        the scene, and then more gems to get their own language back.
      </p>
      <p>
        you have the script, so you can tell whose mistake it is. rin&apos;s scene has three things wrong with
        it. tap them.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 4 stars, oct 5">
        &quot;honestly awesome experience but they nickel and dime you for everything. revisions of scenes
        that dont turn out well should be free.&quot;
      </Quote>
      <p>
        i don&apos;t think all revisions should be. changing your mind costs you money to render, and the
        dragon in the sketch still costs gems. but &quot;i wrote red and you drew blue&quot; is a different
        conversation, and right now it seems to have the same price.
      </p>
      <p>
        pointing at the thing helps you as well. you&apos;d only redo the scarf, and you&apos;d get a list of
        what your model gets wrong most, written by the people who care about it the most.
      </p>
      <p>
        people will try to cheat it. i&apos;d check the tap against the script before it&apos;s free, and give
        each scene two or three. what i can&apos;t guess from outside is how much a small fix costs you next
        to a full render. if it&apos;s nearly the same, i&apos;d start with only the clear ones, like the
        wrong language.
      </p>
      <p>
        i&apos;m lucas, i study systems design at waterloo. i built the onboarding at parrot (yc f25) last
        summer, and before that i designed pages for warframe that 1.4 million people saw in two weeks. i make
        videos too, with real people so far.
      </p>
      <p>
        your <A href="https://www.ycombinator.com/companies/mochi/jobs">founding product engineer</A> post
        says new grads are ok. i&apos;m a few years short of that, so could i be your intern for summer 2027?
        i design it and build it.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "rin is made up. so is the dragon.",
  work: ["parrot", "shufflr"],
};
