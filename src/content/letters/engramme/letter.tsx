import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Cue } from "./Cue";
import { Moment } from "./Moment";
import { Quiet } from "./Quiet";

const study = "https://www.engramme.com/index/what-do-people-need-to-remember";

export const audit: Audit = {
  slug: "engramme",
  company: "Engramme",
  title: "three things a memory app has to get right",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;ve applied for your{" "}
        <A href="https://jobs.ashbyhq.com/engramme/92c1ef96-bd2c-4dee-adbf-898ba574b438">
          product and motion design co-op
        </A>
        . this is what i&apos;d want to work on.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27. your beta isn&apos;t open, so nothing here is about your real
        screens. it starts from your site and <A href={study}>your study</A> of 1,940 questions people had
        about their own memories.
      </p>
    </>
  ),
  findings: [
    {
      title: "show the cue before the answer",
      today: (
        <>
          <A href={study}>your study</A> opens by saying it&apos;s much easier to pick your classmates from a
          list than to name them from nothing. its own example of a common question is the name of a cafe from
          last weekend. a chat box would answer that with one name, and if it&apos;s the wrong cafe, you might
          not notice.
        </>
      ),
      change:
        "show the few it could be, each with a cue: the day, the weather, who was there. you pick, then you get the name.",
      risk: "sometimes you just want the name. so when only one thing fits, skip the picking.",
      measure: "how often people pick, then come back and say it was wrong.",
      mock: <Cue />,
    },
    {
      title: "the same hint can be help or rude",
      today: (
        <>
          your homepage promises recall with no searching and no prompting, so the app decides when to speak.
          your study says what people need depends on what they&apos;re doing: recipes are 13.7 times likelier
          while cooking, places 11 times while travelling. and 11% of questions came up while socializing,
          which is the worst time to look at a phone.
        </>
      ),
      change:
        "let the moment set the volume. cooking gets a card that stays. with people, it's one tap on the wrist, and nothing to read until you want it.",
      risk: "guess the moment wrong and it's a notification app. so there's one hint at a time, and two ignored hints turn that kind off.",
      measure: "hints opened out of hints shown, split by what the person was doing.",
      mock: <Moment />,
    },
    {
      title: '"remember everything" needs a quiet setting',
      today: (
        <>
          &quot;remember everything&quot; is the biggest line on{" "}
          <A href="https://www.engramme.com/">your homepage</A>. your privacy policy covers deleting. but
          between remembering and deleting, there&apos;s an ex, or a bad year, that you want to keep and
          don&apos;t want brought up on a tuesday.
        </>
      ),
      change: "three settings for any person, place or stretch of time: bring it up, only if i ask, forget.",
      risk: "nobody sets this up ahead of time. so put it on the hint itself, right when it stings.",
      measure: 'people who use "only if i ask" and are still here a month later, against people who delete.',
      mock: <Quiet />,
    },
  ],
  smaller: [
    "your privacy policy still thanks people for using memorious, and it's dated february 2025. that's the page a careful person opens before joining the beta.",
    "browsing the web made password questions 4.3 times likelier in your study. say on the signup page whether you'll hold passwords.",
    "your study points out that nobody can ask about what they've fully forgotten. one old memory a week, unasked, would show people that part.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "you want motion and prototypes. my portfolio opens on a newton's cradle with physics i wrote, and i shoot and cut my own reels.",
  ],
  work: ["parrot", "shufflr"],
};
