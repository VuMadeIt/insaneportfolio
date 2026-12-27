import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "kindred",
  company: "Kindred",
  title: "let people line up four homes and go to bed",
  intro: (
    <>
      <p>
        a member with 56 nights of hosting saved up spent weeks this spring trying to get into new york. they
        could ask two homes at a time, and hosts took days to answer, or didn&apos;t.
      </p>
      <p>
        you can keep the limit of two. just let people decide what happens after a no, before the no arrives.
        pick four and see.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 3 stars, apr 28">
        &quot;you are restricted to sending 2 requests at a time, which makes it very difficult when nobody
        responds to you. then you might miss out on other places.&quot;
      </Quote>
      <p>
        i&apos;d guess the limit is there for hosts, so their inbox isn&apos;t full of people who asked thirty
        homes. that&apos;s a good reason and i didn&apos;t want to break it. in this version nobody gets more
        requests than they do now. the guest just stops being the one who has to notice.
      </p>
      <p>
        the rule for silence is the part to argue about. i gave a host two days and then moved on, without
        telling them off. maybe it should be one day when the trip is next week.
      </p>
      <p>
        there&apos;s a cost: some people will line up a fourth choice they don&apos;t really want, then back
        out of it. so i&apos;d watch cancellations first and nights booked second. if cancellations go up,
        make it three.
      </p>
      <p>
        (these reviews are from april. if you&apos;ve changed how requests work since, i&apos;d love to hear
        what you picked.)
      </p>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i built onboarding at parrot (yc f25) last
        summer, and a booking site for my mom&apos;s nail salon, where i learned how much people hate waiting
        to hear back. i also make videos with people i&apos;ve just met.
      </p>
      <p>
        your <A href="https://jobs.ashbyhq.com/kindred">open roles</A> are remote in the us or canada, and
        i&apos;m in toronto. would you take a design engineering intern for summer 2027?
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "the hosts are made up. order matters.",
  work: ["passion-nails", "parrot"],
};
