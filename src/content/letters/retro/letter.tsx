import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

const STORE = "https://apps.apple.com/us/app/id6443709020";

export const letter: Letter = {
  slug: "retro",
  company: "Retro",
  title: "let people make their first week before you ask for four friends",
  intro: (
    <>
      <p>
        your <A href="https://retro.app/ethos">ethos page</A> says if you&apos;ve taken a photo in the last
        month, you have enough to get started. but four app store reviews this december are about getting
        stuck on the step where you have to bring other people in first.
      </p>
      <p>
        so here&apos;s sign up with the order flipped. you pick your week, then you pick who it&apos;s for.
        the invite is the week itself.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 3 stars, dec 20">
        &quot;when i invited a friend to join, they couldn&apos;t finish creating their account unless they
        invited two friends. [...] now i still only have one friend on retro :(&quot;
      </Quote>
      <p>
        that one&apos;s the worst version of it, because they did invite someone. <A href={STORE}>another</A>{" "}
        got through with two people and gave up, and one just didn&apos;t want to hand over their contacts.
      </p>
      <p>
        i get why it&apos;s there. nathan&apos;s talked about{" "}
        <A href="https://886studios.substack.com/p/5-thing-we-learned-from-the-founders">density</A>, and an
        empty retro is a sad retro. i kept the number four for that reason. the spots are on the first screen
        and they stay there, open, until someone&apos;s in them. try &quot;just me for now&quot; to see the
        version that worries me most.
      </p>
      <p>
        the text your friend gets is the part i&apos;d spend the most time on. right now i&apos;m guessing at
        what it looks like on your side, but i&apos;d want it to open on the photos, in the browser, with
        nothing to install until they want to add one back.
      </p>
      <p>
        what i can&apos;t see from here is your funnel. maybe the wall works, and the people it loses
        would&apos;ve left anyway. i&apos;d run both for two weeks and compare how many new people have three
        friends posting by week two, not how many finish sign up. if the wall wins, keep the wall.
      </p>
      <p>
        i&apos;m lucas, systems design at waterloo. last summer i built the onboarding for polly at parrot (yc
        f25), from flows to production code. i also film myself playing chess and soccer with strangers, so i
        have a camera roll that badly needs a home.
      </p>
      <p>
        i&apos;d love to spend summer 2027 on this with you, as a design engineering intern. and if
        you&apos;ve already fixed the invite step by the time you read this, i&apos;d like to hear what
        worked.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "a sketch, but it works. pick a few photos.",
  work: ["parrot", "passion-nails"],
};
