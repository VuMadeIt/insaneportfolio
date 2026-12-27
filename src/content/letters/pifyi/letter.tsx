import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { FirstRec } from "./FirstRec";

export const audit: Audit = {
  slug: "pifyi",
  company: "PI.FYI",
  title: "three things i'd fix first in pi.fyi",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern, summer 2027, in new york or from toronto. i&apos;d happily film things for
        you too.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id6474037926">app store page</A>, your{" "}
        <A href="https://www.pi.fyi/about">about page</A> and this year&apos;s 114 written reviews (us, uk and
        canada). even the annoyed ones tend to say they love the idea.
      </p>
    </>
  ),
  findings: [
    {
      title: "you start out following strangers",
      today: (
        <>
          three reviews describe the same first day: a feed full of people and groups they didn&apos;t choose.
          one counted around 80. &quot;now i have to go in and unfollow a bunch of groups [...] but it seems
          genuinely interesting&quot; (oct 8)
        </>
      ),
      change:
        "you already ask for recs in sign up. make that the whole thing. one rec, then the people who'd say it too, then you follow the ones you like.",
      risk: "smaller feeds on day one. you probably auto-follow because an empty feed lost people. i'd fill the gap with the best recs of the week, clearly marked as not from people you follow.",
      measure: "new people who post a second rec within two weeks. try it on a slice of sign-ups first.",
      mock: <FirstRec />,
    },
    {
      title: "a rec, an ask or a comment?",
      today: (
        <>
          &quot;i can&apos;t tell the difference between a recommendation and a comment and when you should be
          using each&quot; (nov 3, 4 stars). four other reviews since june say the app is hard to find your
          way around.
        </>
      ),
      change:
        "stop asking people to choose a type. give them the start of a sentence, and let the sentence decide where it goes. show that place before they post.",
      risk: "regulars already know the difference and will be faster with today's buttons. keep those one tap away for them.",
      measure: "posts from people in their first week, and how many land in the wrong place and get moved.",
      mock: (
        <>
          <Screen label="one box, two ways to start">
            <p className="text-[17px] font-bold">New post</p>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">
              <b>I&apos;d tell a friend to try</b>
              <br />
              the 6 am swim
            </div>
            <div className="rounded-[14px] border-[1.5px] border-[#cfcfcf] p-3 text-[#5c5c5c]">
              <b>Does anyone know</b>
              <br />a good...
            </div>
            <Small>Goes on your profile as a rec, and in Places.</Small>
            <Mock>Post rec</Mock>
          </Screen>
          <Screen label="and under someone else's">
            <div>
              <b>otis recommends</b>
              <p>cold leftover pizza</p>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">Say something to otis...</div>
            <div>
              <Row>
                <span>I&apos;d recommend this too</span>
                <span className="font-bold">Add</span>
              </Row>
              <Row>
                <span>I&apos;d recommend something else</span>
                <span className="font-bold">Reply</span>
              </Row>
            </div>
          </Screen>
        </>
      ),
    },
    {
      title: "the old internet with a paywall on bold text",
      today: (
        <>
          four reviews since july are about paying to customize. one is fine with paying for a profile, but
          not with &quot;using a token model to add bold text or links to a post&quot; (oct 7), and says it
          stops them from posting.
        </>
      ),
      change:
        "make everything about writing free. charge for how your page looks, and let people wear a theme for a day before they pay, so their friends see it.",
      risk: "tokens bring in something now. if formatting is a big part of it, do links first, since a rec without a link is worth less to everyone.",
      measure: "posts per member per week, and memberships that start from a borrowed theme.",
      mock: (
        <>
          <Screen label="writing: always free">
            <p className="text-[17px] font-bold">New rec</p>
            <div className="rounded-[14px] border-[1.5px] border-[#111] p-3">
              <b>Tudor Monastery Farm.</b> Start with{" "}
              <span className="underline underline-offset-4">episode one</span>, stay for the pigs.
            </div>
            <div className="flex gap-2">
              {["B", "i", "Link", "Photo"].map((t) => (
                <span
                  key={t}
                  className="grid h-11 min-w-11 place-items-center rounded-full bg-[#f1f1f1] px-3 text-[14px]"
                >
                  {t}
                </span>
              ))}
            </div>
            <Mock>Post</Mock>
          </Screen>
          <Screen label="themes: wear one for a day">
            <Photo label="your page, in Orchard" className="h-28" />
            <div>
              <p className="text-[20px] font-bold tracking-[-0.02em]">Orchard, by helena</p>
              <Small>Yours until tomorrow, 9 AM. 6 friends have seen it.</Small>
            </div>
            <Mock>Keep it with a membership</Mock>
            <Mock quiet>Go back to mine</Mock>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "the unsubscribe link in your emails opens the app and asks people to finish sign up (nov 24). it should just unsubscribe them.",
    '"10 notifications a day guys about things i don\'t follow" (aug 20). they uninstalled. start with replies to you, and nothing else.',
    "the join page says 746,090 members and the about page says 423,988. one of them is probably just behind.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "i film reels with strangers, mostly chess, soccer and climbing, and my first youtube video comes out in january.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "shufflr"],
};
