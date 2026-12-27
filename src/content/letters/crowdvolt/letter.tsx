import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "crowdvolt",
  company: "CrowdVolt",
  title: "the best time to make an offer is after doors",
  intro: (
    <>
      <p>
        two people left you a review this fall about the same thing. you can buy and sell all night on
        crowdvolt, but once the show starts you can&apos;t make an offer.
      </p>
      <p>
        i get why it might be off. an offer from 10 pm that somebody accepts at 2 am is a terrible surprise.
        so this offer gets smaller through the night, and then it goes to bed.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 1 star, dec 3">
        &quot;so you can buy and sell tickets the entire time but you can&apos;t make offers once it&apos;s
        started? who designs this type of stuff?&quot;
      </Quote>
      <p>
        a ticket is worth less at midnight than at ten, and everyone involved knows it. the person on the
        couch would take $40 now. the person outside would pay $40 now. neither of them wants to keep
        reopening the app to type a new number, so the line does it for them.
      </p>
      <p>
        the end of the line matters more than the start. it&apos;s where you say &quot;after 2 i&apos;m not
        coming&quot;, and it means a seller can trust that every offer they see is from someone still up.
      </p>
      <p>
        what i&apos;d worry about is sellers just waiting for the bottom. so i wouldn&apos;t show them the
        line, only what you&apos;d pay this minute. and it can&apos;t run past last entry, which you&apos;d
        need from the venue. for a festival i&apos;d draw one line per day, because the other review was about
        you only tracking the first one.
      </p>
      <p>
        i&apos;m lucas, i study systems design at waterloo. last summer i was a design engineer at parrot (yc
        f25) and shipped their onboarding. before that i designed pages for warframe that 1.4 million people
        saw in two weeks. my own site has a newton&apos;s cradle on it with physics i wrote.
      </p>
      <p>
        i read your{" "}
        <A href="https://www.ycombinator.com/companies/crowdvolt/jobs/l6vrtC3-design-engineer">
          design engineer
        </A>{" "}
        post, and the part about going from a sketch to a working prototype in hours is my favourite kind of
        day. i&apos;m still in school, so could i do it as an internship in new york, summer 2027?
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "theo never found the shoe.",
  work: ["parrot", "passion-nails"],
};
