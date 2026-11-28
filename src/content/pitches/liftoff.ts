import type { Pitch } from ".";

export const liftoff: Pitch = {
  slug: "liftoff",
  company: "Liftoff",
  url: "https://liftoffrank.com",
  title: "how would i help liftoff make every rank one you can defend?",
  goal: "your site says it: a rank you can defend. 546.7m sets later, that's the whole game.",
  proof: {
    headline: "i've built a mascot app before.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a duolingo-style mascot in imessage, flow to production",
      "i film reels playing sports with strangers every week",
      "i design and ship in react, so mocks become real screens fast",
    ],
    media: {
      src: "/media/work/parrot.webp",
      alt: "Parrot, the Spanish-learning app Lucas designed onboarding for",
      width: 1920,
      height: 1080,
      caption: "parrot, yc f25",
    },
  },
  problem: {
    sentence: "the easiest lifts give the biggest ranks, and lifters notice.",
    evidence: [
      '"hex bar shrugs and glute kickback machine... olympian or titan... they both took like no effort." app store, jun 6',
      '"ranks are more weight-based than makes sense." app store, sep 5',
      'your own methodology page: "the data is self-reported"',
    ],
    media: {
      src: "/media/for/liftoff-review.webp",
      alt: "Liftoff App Store reviews about the ranking system",
      width: 1280,
      height: 900,
      caption: "app store reviews, nov 28",
    },
  },
  plan: {
    name: "prove it on camera",
    intro: "film the set, earn the rank. the clip is the post.",
    steps: [
      {
        title: "verified ranks",
        text: "film a set in the app, a rep counter checks it, and the rank gets a verified badge on the leaderboard.",
        why: "a rank you can defend, literally.",
      },
      {
        title: "the rank up clip",
        text: "every verified pr exports a 9:16 clip with the rank up animation and the mascot on top, ready for tiktok.",
        why: "your 2 biggest tiktoks (3.3m views) were bench press replies to real lifters.",
      },
      {
        title: "reels from the gym floor",
        text: "i film strangers trying to rank up one lift, 3 a week.",
        why: "real lifts beat edits. your 2026 posts top out around 10k views.",
      },
    ],
  },
  ask: {
    goal: "verified ranks in beta by week 6. 48 reels. a rank up clip people actually post.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
