import { A } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "flick",
  company: "Flick",
  title: "flick tv should already be on when you walk in",
  intro: (
    <>
      <p>
        you&apos;re called flick and it&apos;s a tv, but there&apos;s nothing to flick through. it opens on a
        page of posters, and you have to choose seven minutes of something you know nothing about.
      </p>
      <p>
        so this one&apos;s on when you arrive. every film gets its first ten seconds. flick, or stay. swiping
        the screen works too.
      </p>
    </>
  ),
  body: (
    <>
      <p>
        this matters most for the festival. <A href="https://flick.art/tv">every entry streams on flick tv</A>{" "}
        and viewers pick the audience choice, which is $2,000 to somebody. on december 27 there was a film on
        that page with one like on it. bao shen, by phạm huy, 91 seconds long. i don&apos;t think people
        decided against it. i think they saw a poster.
      </p>
      <p>
        if the openings play in turn, starting with whichever film has been shown the least, everyone who
        entered gets looked at. and you can only vote for what you stayed for, so it&apos;s a bit harder to
        win by having the biggest group chat.
      </p>
      <p>
        it does punish slow openings. some good films need a minute, and a director could hate me for this.
        maybe they choose which ten seconds. i&apos;d run it on the festival tab only, until january 15, and
        compare how many different films get finished in a day.
      </p>
      <p>
        i&apos;m lucas, i study systems design at waterloo, and i spent last summer at parrot, from your yc
        batch, building onboarding for a mascot. i shoot and cut my own reels, mostly chess and soccer with
        strangers, and my first youtube video goes up in january.
      </p>
      <p>
        you have a brand and motion design internship on your{" "}
        <A href="https://flick.art/careers">careers page</A>. i&apos;d love that for summer 2027, or a design
        engineering version of it if you&apos;d let me build things too.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "none of these films exist. yet.",
  work: ["parrot", "sweaterify"],
};
