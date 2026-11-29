import type { Pitch } from ".";

export const mosaic: Pitch = {
  slug: "mosaic",
  company: "Mosaic",
  url: "https://motion.so",
  title: "how would i grow motion with the footage people already have?",
  goal: "your line: raw footage in, finished video out.",
  proof: {
    headline: "i build the app part, and i have hours of raw footage.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i film reels of me playing chess, soccer and climbing with strangers",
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
    sentence: "motion.so/pricing is a 404, two days before black friday ends.",
    evidence: [
      'the banner says 25% off pro, ends nov 30. under it: "404, this page could not be found"',
      "plans only show up as a settings popup after you click pricing",
      "the only social linked on motion.so is x",
    ],
    media: {
      src: "/media/for/motion-pricing.webp",
      alt: "motion.so/pricing showing a 404 under a Black Friday banner",
      width: 1000,
      height: 469,
      caption: "motion.so/pricing, nov 28",
    },
  },
  plan: {
    name: "raw in, reel out",
    intro: "the best ad for motion is someone's raw footage turning into a real video.",
    steps: [
      {
        title: "a real /pricing page",
        text: "plans, credits and the deal on one page anyone can link to. the settings popup stays for people signed in.",
        why: "a sale with no page to send people to is a sale no one shares.",
      },
      {
        title: "raw vs cut on every share",
        text: 'shared motion videos open on a page with the raw clips next to the cut, and "make one from your footage" under it.',
        why: '"this was 40 minutes of footage" sells it better than a prompt.',
      },
      {
        title: "my footage, cut by motion, 3 reels a week",
        text: "chess, soccer, climbing with strangers. i drop the raw files in motion and post the cut tagging @motion_so.",
        why: "growth intern and engineering intern, in one person.",
      },
    ],
  },
  ask: {
    goal: "/pricing live in week 1. raw vs cut pages by week 6. 48 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
