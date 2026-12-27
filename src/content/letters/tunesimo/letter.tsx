import { A, Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "tunesimo",
  company: "Tunesimo",
  title: "a friend should always win the widget",
  intro: (
    <>
      <p>
        a lot of your december reviews want the old name back. i can&apos;t help with that. but a couple of
        them are about something smaller: they look at the widget for their friends and get the round up, or
        the mascot.
      </p>
      <p>here&apos;s one rule instead. if any friend played a song today, a friend gets the widget.</p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 1 star, dec 11">
        &quot;i like the idea of being able to see what my friends are listening to from my home or lock
        screen. unfortunately, it feels like the majority of the time the widget just shows &lsquo;tap to see
        daily round up&rsquo;&quot;
      </Quote>
      <p>
        your{" "}
        <A href="https://help.tunesimo.com/en/articles/3-widget-is-not-displaying-what-s-currently-playing">
          help page
        </A>{" "}
        says ios lets a widget refresh every 15 minutes or so. so when a promo takes a turn, that isn&apos;t a
        banner passing by. it&apos;s the whole app, for a while, on the one screen people gave you.
      </p>
      <p>
        in the sketch the recap still shows up on sunday. it sits in the corner of somebody&apos;s song and
        waits. i also had it say how old the song is, because &quot;20 min ago&quot; is fine and a stale
        &quot;now playing&quot; makes people think it&apos;s broken.
      </p>
      <p>
        fewer people will tap the recap this way, probably. what i&apos;d want to know is whether they keep
        the widget. i&apos;d give the rule to some new users for a month and count how many still have it on
        their home screen.
      </p>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i built the onboarding for a mascot who lives in
        imessage at parrot (yc f25) last summer, so i have nothing against mascots. i also film reels with
        strangers, mostly chess, soccer and climbing.
      </p>
      <p>
        i&apos;m looking for a design engineering internship for summer 2027 and i&apos;d move to sf for this
        one. what are you listening to?
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "songs and friends are made up. drag the slider.",
  work: ["parrot", "sweaterify"],
};
