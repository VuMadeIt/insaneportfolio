import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Count } from "./Count";
import { First } from "./First";
import { Publish } from "./Publish";

export const audit: Audit = {
  slug: "sellraze",
  company: "SellRaze",
  title: "three things i'd fix first in sellraze",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern in summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your pricing page, your store screenshots and your
        app reviews. none of it comes from listing something, and you&apos;ve shipped fixes since some of
        these reviews, so tell me what&apos;s already gone.
      </p>
    </>
  ),
  findings: [
    {
      title: "one marketplace failing shouldn't sink the post",
      today: (
        <>
          a paying seller hit errors posting to depop and ebay, and the photos they&apos;d just taken were
          gone (us, october 2025). a canadian seller says it&apos;s a different marketplace every day
          (november 8). some of that may be the marketplaces&apos; doing. it still looks like you.
        </>
      ),
      change:
        "post to each one separately and show each one's answer. three go live, the fourth says what it needs, and the photos are saved before anything's sent.",
      risk: "a list of four statuses is a lot for one jacket. so when they all work, it's one line.",
      measure: "listings that end up live everywhere they were meant to, within an hour.",
      mock: <Publish />,
    },
    {
      title: "make the 25 add up",
      today: (
        <>
          premium is up to 25 new listings a month. a seller with 22 listings and one draft was told
          they&apos;d used all 25, and support couldn&apos;t explain it. they also say deleting a draft took
          the live listing down with it (us, august 26).
        </>
      ),
      change:
        "a page that adds up: what's live, what was taken down, what counts. drafts never count, and deleting one can't touch anything live.",
      risk: "it shows people exactly when to delete and repost. that's fair, it's their plan.",
      measure: "support messages about listing counts.",
      mock: <Count />,
    },
    {
      title: "let the camera do the onboarding",
      today: (
        <>
          a canadian reviewer answered over 15 questions, thinking the app was free, and landed on a
          subscription page (november 24). your homepage button says{" "}
          <A href="https://sellraze.com">get sellraze free</A>, and your store page says listing needs a
          subscription.
        </>
      ),
      change:
        "start with the good part. photo, price, finished listing, and a line that says which bit costs money. ask the questions after.",
      risk: "people will use it for free prices and leave. some come back with a closet to clear.",
      measure: "trials started per install, and refunds asked for in the first week.",
      mock: <First />,
    },
  ],
  smaller: [
    "one of your store screenshots shows a price range of $20 to $25 next to an average price of $175. that's the screen about selling with confidence.",
    "that same october reviewer wanted the app to open on the camera and got reels. if it still opens on video, let sellers pick their first screen.",
    "your homepage says 600,000+ sellers and your store screenshots say 400k. pick the newer one.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "passion nails: my mom's salon. i made the booking site and the staff app.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "passion-nails"],
};
