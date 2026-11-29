import type { Pitch } from ".";

export const gridbank: Pitch = {
  slug: "gridbank",
  company: "GridBank",
  url: "https://gridbank.io",
  title: "how would i get gridbank creators uploading more?",
  goal: "your line: upload your camera roll for cash.",
  proof: {
    headline: "i build the app part, and my camera roll is full.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i film chess, soccer and climbing with strangers. most of it never gets posted",
    ],
    media: {
      src: "/media/work/passion-nails.webp",
      alt: "The Passion Nails booking site",
      width: 1630,
      height: 912,
      caption: "passion nails, designed and built in code",
    },
  },
  problem: {
    sentence: "creators can't see which of their clips sell, so they guess what to film next.",
    evidence: [
      '"being able to see how many times someone purchased a certain video would be great" app store review, jul 7',
      '"i wish there were more analytics" and the creator level "keeps saying coming soon" review, dec 20',
      '"really hard to track what content you\'ve upload[ed]" review, aug 26',
    ],
    media: {
      src: "/media/for/gridbank-creator.webp",
      alt: "A GridBank creator page with 539 clips and no download counts",
      width: 980,
      height: 540,
      caption: "a creator page on gridbank.io: 539 clips, no downloads shown",
    },
  },
  plan: {
    name: "what sold",
    intro: "a creator who knows what sells films more of it. that's more supply for brands.",
    steps: [
      {
        title: "downloads on every clip",
        text: "each clip in the app shows how many times it was downloaded and what it earned. sort your camera roll by what sold.",
        why: "your reviews ask for exactly this.",
      },
      {
        title: '"brands want more of this"',
        text: "under your best seller, a side quest or brief that matches it. one tap to film the next one.",
        why: "side quests already tell creators what brands need. this points it at the right person.",
      },
      {
        title: "my camera roll, 3 reels a week",
        text: "i upload my chess, soccer and climbing b-roll and post what it earned, tagging gridbank.",
        why: '"i made $x from my camera roll" is the reel that gets creators to download.',
      },
    ],
  },
  ask: {
    goal: "what sold live by week 6. 48 reels. more uploads per creator.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
