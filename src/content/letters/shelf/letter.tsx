import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "shelf",
  company: "Shelf",
  title: "let people throw things off the card when shelf gets them wrong",
  intro: (
    <>
      <p>
        somebody&apos;s little siblings are messing up their results. they wrote about it in november: shelf
        pulled in every show from the family netflix, so now the &quot;which one am i&quot; answers are partly
        about a kid.
      </p>
      <p>
        drag whatever isn&apos;t you off the card. it asks why, once, and the answer changes while you&apos;re
        looking at it.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 4 stars, nov 15">
        &quot;it adds every show that all profiles have watched and i have to manually remove things. this
        affects the &lsquo;which [blank] am i&rsquo; because there are shows my little siblings watch that
        don&apos;t relate to me.&quot;
      </Quote>
      <p>
        two months earlier someone else had the same problem and disconnected netflix altogether, because they
        couldn&apos;t find how to take the shows off. so you lose the whole source over a cartoon.
      </p>
      <p>
        i put the fix on the result and not in settings, since that&apos;s where people notice. nobody opens
        an app to clean their data. they do want to argue with a card that says they&apos;re in their saturday
        cartoon era.
      </p>
      <p>
        the part i&apos;m least sure of is the question after you let go. &quot;someone else&apos;s
        profile&quot; and &quot;i fell asleep&quot; mean very different things for next week, so i think
        it&apos;s worth one tap. but it is a tap, and i&apos;d watch five people use it before defending it.
        there&apos;s an undo either way.
      </p>
      <p>
        your <A href="https://www.koodos.com/careers">careers page</A> says these moments can&apos;t feel like
        generic ai output or a dashboard, they have to feel tactile. that sentence is most of why i&apos;m
        writing.
      </p>
      <p>
        i&apos;m lucas, from systems design at waterloo. my portfolio is a newton&apos;s cradle you can grab,
        with the physics written from scratch, and last summer i built onboarding at parrot (yc f25). i&apos;m
        in react and typescript and haven&apos;t shipped swift yet, so i&apos;d be learning that part with
        you.
      </p>
      <p>
        i&apos;d like to intern with you in summer 2027 as a design engineer, in new york if you&apos;ll have
        me. i also film people i&apos;ve just met, and &quot;guess my era from my shelf&quot; feels like a
        video already.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "drag a cover off, or tap it. the titles are made up.",
  work: ["parrot", "sweaterify"],
};
