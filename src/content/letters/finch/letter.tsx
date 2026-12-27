import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Grow } from "./Grow";
import { Quiet } from "./Quiet";
import { Today } from "./Today";

export const audit: Audit = {
  slug: "finch",
  company: "Finch",
  title: "three things i'd try in finch",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. you&apos;re{" "}
        <A href="https://jobs.ashbyhq.com/finch/3ecb9486-04a5-4afc-82c0-44255ed441fd">
          hiring a product designer
        </A>{" "}
        with four years behind them. i&apos;m not that yet, so i&apos;d like to be your product design intern,
        summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: that job post, your store screenshots, and the written
        reviews on your us, canada and uk app store pages. people really love this bird. so these are things
        to add, more than things to fix.
      </p>
    </>
  ),
  findings: [
    {
      title: "let goals grow up",
      today: (
        <>
          someone two years in says their friends all quit. after a while there&apos;s no challenge, and
          people tick the list for the money without doing the thing (us, jan). they do it too, and asked for
          photo proof. i don&apos;t think it&apos;s cheating. i think the goal got too small.
        </>
      ),
      change:
        "after two weeks of the same tick, the bird asks if it's still hard. then the goal gets bigger, stays, or retires to a picture in the nest.",
      risk: 'for some people "get out of bed" is hard every single day, and asking could sting. so "still hard" is a real answer, and it won\'t ask about that goal again for a month.',
      measure: "people still checking in at six months, with and without a goal that changed.",
      mock: <Grow />,
    },
    {
      title: "a bad day should be a shorter day",
      today: (
        <>
          one person noticed that when they set their mood to bad, a task gives 7 energy instead of 5. they
          called it a considerate detail (uk, nov 2025), and it is. but in that review it&apos;s the reward
          that changes, not the length of the list.
        </>
      ),
      change:
        "let the same mood check pick how much shows up. on a bad day it's one thing, and the rest are resting, not missed.",
      risk: "hiding a goal someone needs, like medication, would be awful. so anything marked as a must always stays.",
      measure: "people who come back the day after a bad day.",
      mock: <Today />,
    },
    {
      title: "something to do when a friend goes quiet",
      today: (
        <>
          your screenshots show friends ticking goals next to each other. it works while you&apos;re both
          there. your job post asks how social could help people support others in a way no other product can,
          and i think the answer&apos;s in the week your buddy stops opening it.
        </>
      ),
      change:
        "leave a thing in their nest. it sends no notification and asks for nothing. they find it whenever they come back.",
      risk: "a quiet friend might not be okay, and a worm isn't help. so after a while it nudges you to call them, outside the app.",
      measure: "buddies who come back after two quiet weeks, with and without something in the nest.",
      mock: <Quiet />,
    },
  ],
  smaller: [
    "someone missed the free micropet the month it wasn't there, and wasn't sure if it was ever guaranteed (us, march 2025). say it on the first of the month.",
    "the photo proof idea's still good as a keepsake. one photo per goal, just for you, so a year later you can see your own kitchen get cleaner.",
    "\"you also don't get penalized\" is one of the nicest lines in your reviews (us, june 2024). i'd test every new feature against it.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "you ask for hands-on coding as a plus. at parrot i did both, the design and the code.",
  ],
  work: ["parrot", "shufflr"],
};
