import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "pifyi",
  company: "PI.FYI",
  title: "let the first rec pick who someone follows",
  intro: (
    <>
      <p>
        a few of your app store reviews tell the same small story. someone loves the idea, signs up, and lands
        in a feed full of people they never chose. one of them counted around 80 follows.
      </p>
      <p>
        you already ask for recs during sign up. so what if that was the whole thing? say one thing you&apos;d
        make a friend try, meet the people who&apos;d say it too, follow the ones you like.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 3 stars, oct 8">
        &quot;now i have to go in and unfollow a bunch of groups. overwhelming and unpleasant first exposure
        to the site but it seems genuinely interesting&quot;
      </Quote>
      <p>
        that last bit is what got me. they were annoyed and they still wanted in. another one in september
        said the home feed was &quot;people i don&apos;t know, so you&apos;d have to clean it up i
        guess.&quot;
      </p>
      <p>
        type something weird into the sketch and you&apos;ll get the case i kept going back and forth on,
        where nobody has said it yet. i didn&apos;t want to pad that screen with popular accounts. it says
        you&apos;re first, and leaves it there. that might be too quiet for a real launch.
      </p>
      <p>
        the risk is obvious: smaller feeds on day one. you probably auto-follow people because an empty feed
        killed somebody&apos;s first session. i&apos;d try it on a slice of new sign ups for two weeks, then
        look at who posts a second rec. with the <A href="https://www.pi.fyi/about">about page</A> aiming for
        $25,000 a month from members, that&apos;s who i&apos;d want more of.
      </p>
      <p>
        i&apos;m lucas. i study systems design at waterloo and i built onboarding at parrot (yc f25) last
        summer. the other half of my week is making videos with strangers, mostly chess and soccer so far, and
        i&apos;m starting a youtube channel in january. &quot;name one thing you&apos;d make a friend
        try&quot; is a question i&apos;d happily walk around asking people with a camera.
      </p>
      <p>
        could i come do both for pi in summer 2027? design engineering intern, in new york or from toronto.
      </p>
      <p className="text-muted">
        ps. the join page says 746,090 members and the about page says 423,988. one of them is probably just
        behind.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "the people in it are made up. try typing your own.",
  work: ["parrot", "shufflr"],
};
