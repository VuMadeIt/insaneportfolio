import type { Pitch } from ".";

export const viggle: Pitch = {
  slug: "viggle",
  company: "Viggle",
  url: "https://viggle.ai",
  title: "how would i help viggle turn the wait into the best part?",
  goal: "50 million people use viggle. the worst moment for all of them is the progress bar.",
  proof: {
    headline: "i make the reels and build the ui.",
    points: [
      "i film reels every week, so i live in apps like yours",
      "design engineer at parrot (yc f25), onboarding from flow to production",
      "at warframe i prototype interactive ui in react before handoff",
    ],
    media: {
      src: "/media/work/parrot.webp",
      alt: "Parrot app screens",
      width: 1920,
      height: 1080,
      caption: "parrot, yc f25",
    },
  },
  problem: {
    sentence: "when a render fails, people lose the video and the credit.",
    evidence: [
      '"videos kept failing to upload... but my credits keep going down. 5 times in a row today." google play, nov 24',
      '"15-18 minutes instead of the usual 1-2... it would never generate." app store',
      "new free users start with 2 credits, so one failed render is half their first day",
    ],
    media: {
      src: "/media/for/viggle-play.webp",
      alt: "Viggle on Google Play: 4.6 stars, 172K reviews",
      width: 1280,
      height: 900,
      caption: "google play, nov 28",
    },
  },
  plan: {
    name: "the wait is the product",
    intro: "if people have to wait, give them something to do with it.",
    steps: [
      {
        title: "an honest queue",
        text: "show your spot in line and a real eta. if a render fails, the credit comes back right there on screen.",
        why: "trust is cheaper than new users.",
      },
      {
        title: "direct while you wait",
        text: "a low-res preview you can live-tune with your thumb while the real render runs.",
        why: "the live-tuning from your design engineer post, used on your slowest moment.",
      },
      {
        title: "reels that show the magic",
        text: "i film the real life version of a trend, then the viggle version, every week.",
        why: "the side by side is the ad.",
      },
    ],
  },
  ask: {
    goal: "honest queue live by week 4. failed render refunds at 100%. 12 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
