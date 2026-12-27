import { Quote } from "@/components/letter/Letter";
import type { Letter } from "@/content/letters";
import { Sketch } from "./Sketch";

export const letter: Letter = {
  slug: "locket",
  company: "Locket",
  title: "let a friend rest, so somebody new can have the spot",
  intro: (
    <>
      <p>
        i like that locket stops at 20 friends. it&apos;s in your app store description, &quot;to keep things
        friendly&quot;, and one parent&apos;s review this month tells other parents to pick you over snapchat
        because of it.
      </p>
      <p>
        but then friend 21 asks, and the only free way to say yes is to remove someone. try it with mei. pick
        who can rest for a bit.
      </p>
    </>
  ),
  body: (
    <>
      <Quote from="app store, 3 stars, dec 23">
        &quot;i feel bad that i can only have 20 friends. i have to turn down so many friends so i can save
        room.&quot;
      </Quote>
      <p>
        &quot;i feel bad&quot; is what i kept thinking about. removing dev is a statement. dev moved, or got
        busy, or lost their phone, and you still like dev.
      </p>
      <p>
        so resting isn&apos;t removing. your old photos stay, nobody gets a notification about it, and if dev
        ever sends you one it still arrives and you make room again. 20 stays 20. it just gets to be the 20
        from this month.
      </p>
      <p>
        two things would worry me. one is gold, since more friends is a reason people pay. i&apos;d look at
        whether people who rest someone go on to buy it less, or stick around longer and buy it more. the
        other is somebody working out that they&apos;re resting, so i&apos;d never show it to them, not even
        as a hint.
      </p>
      <p>
        i&apos;m lucas, i study systems design at waterloo. last summer i built the onboarding at parrot (yc
        f25), and i made my mom&apos;s nail salon a booking site and the app her staff use. she would be the
        first person on my widget and she&apos;d send me her lunch.
      </p>
      <p>
        could i come work on this with you in summer 2027? i&apos;m after a design engineering internship, and
        i shoot and edit videos as well if that&apos;s ever useful.
      </p>
    </>
  ),
  Sketch,
  frame: "phone",
  note: "20 made up friends. try resting mom.",
  work: ["parrot", "passion-nails"],
};
