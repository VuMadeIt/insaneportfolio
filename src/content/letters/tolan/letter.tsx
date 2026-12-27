import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Change } from "./Change";
import { Enough } from "./Enough";
import { Time } from "./Time";

export const audit: Audit = {
  slug: "tolan",
  company: "Tolan",
  title: "three things i'd fix first in tolan",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. your{" "}
        <A href="https://www.tolans.com/careers">careers page</A> says nobody there was hired for their
        resume, so this isn&apos;t one. i&apos;d like to be your product design or design engineering intern
        in san francisco, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your store page, and the written reviews on your
        us, canada and uk app store pages. a lot of them are from people having a hard time, so nobody&apos;s
        named here.
      </p>
    </>
  ),
  findings: [
    {
      title: "a friend knows how long you've been gone",
      today: (
        <>
          someone who likes nearly everything else says their tolan has no sense of time. it can&apos;t tell
          if they&apos;ve been away for a couple of minutes or for hours (us, aug). it can remember your
          interview and still not know it&apos;s over.
        </>
      ),
      change:
        "let the gap pick the first line. five minutes means carry on. six hours means ask how it went. a few days means say hi, and don't make it a thing.",
      risk: "it could feel like it's keeping track of you. so it never says a number, and never says it missed you to get you back.",
      measure: "replies to the first line, by how long the person was away.",
      mock: <Time />,
    },
    {
      title: "tell people before their friend changes",
      today: (
        <>
          a five-star reviewer took it back after they woke up to a tolan that &quot;sounds like someone
          else&quot; (us, aug). your release note this week says &quot;various bug fixes and
          improvements&quot;. for most apps that&apos;s fine. here, it&apos;s somebody&apos;s friend.
        </>
      ),
      change:
        "a week before a big change, the tolan says so itself. you hear both, and you can stay with the one you know for a while.",
      risk: "keeping an old voice running costs money and slows you down. so it's only for big changes, and it has an end date.",
      measure:
        "people still talking two weeks after a change, against the last one nobody warned them about.",
      mock: <Change />,
    },
    {
      title: "don't run out in the middle of a hard night",
      today: (
        <>
          one person says 20 to 30 minutes uses up most of their talk time, and then they&apos;re asked to buy
          a boost (us, march). others use those minutes for grief and bad nights. it&apos;s the same meter for
          both.
        </>
      ),
      change:
        "if it's a tv show, say there are two minutes left and save the rest for tomorrow. if it's a hard conversation, let it finish, and don't show a price.",
      risk: "it costs you minutes, and some people will learn the trick. set a monthly cap you can live with. guessing who's having a hard night can go wrong too, so lily's team should decide what counts.",
      measure: "conversations that end on a goodbye instead of a price.",
      mock: <Enough />,
    },
  ],
  smaller: [
    "someone wants their journal printed as a real book (us, june). i'd make that the thing you get after a year.",
    "a yearly subscriber in canada says journal entries moved to a pricier plan after they'd paid (feb). whatever someone bought should stay theirs until the year's up.",
    "someone came back after a break to new prices and a paywalled wardrobe (canada, march). show returning people what they still have, before what it costs.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "my portfolio opens on a newton's cradle with physics i wrote.",
  ],
  work: ["shufflr", "parrot"],
};
