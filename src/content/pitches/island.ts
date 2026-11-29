import type { Pitch } from ".";

export const island: Pitch = {
  slug: "island",
  company: "Island",
  url: "https://getisland.app",
  title: "how would i make island the reel people remember?",
  goal: "your line: can you remember the last reel you watched?",
  proof: {
    headline: "i make apps people want to show their friends.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "my portfolio runs live physics in react three fiber. vibe coded fast, then every detail tuned by hand",
      "i film reels 3 times a week: me playing chess, soccer and climbing with strangers",
    ],
    media: {
      src: "/media/work/parrot.webp",
      alt: "Polly onboarding at Parrot",
      width: 1920,
      height: 1080,
      caption: "polly onboarding at parrot, designed and built in code",
    },
  },
  problem: {
    sentence:
      "techcrunch put island next to focus friend, which went viral. getisland.app links to no tiktok or instagram.",
    evidence: [
      "the footer has blog, press kit, privacy, terms and contact. the pixel islands you drew only live in the app",
      "a sep 14 review: achievements that need friends, and no random players suggested",
      "40 ratings on the us app store, while 82% of players stop right at their limit",
    ],
    media: {
      src: "/media/for/island-site.webp",
      alt: "getisland.app on a phone: the opening line about the last reel you watched, the footer with no social links, and the Sep 14 App Store review asking for random players",
      width: 1194,
      height: 844,
      caption: "getisland.app and the us app store on a phone, nov 28",
    },
  },
  plan: {
    name: "the storm report",
    intro: "your islands already show how the day went. let people post them.",
    steps: [
      {
        title: "the storm report",
        text: "every evening, a 9:16 story of your island: clear skies or a storm, minutes over, credit.",
        why: "totals only, like the app already sends. the art does the talking.",
      },
      {
        title: "a neighbour for solo players",
        text: "join alone and island pairs you with a new player for a weekly race until you add a friend.",
        why: "the leaderboard and soul link need friends. new players have none.",
      },
      {
        title: "i film it, 3 a week",
        text: '"what\'s your screen time?" strangers at waterloo and in toronto, then what their island would look like.',
        why: "every reel ends on a storm report, tagging island.",
      },
    ],
    mockup: {
      src: "/media/for/island-storm-mock.webp",
      alt: "Lofi wireframe: a 9:16 storm report story, a neighbour race screen for solo players, and a street reel frame asking what's your screen time",
      width: 1440,
      height: 900,
      caption: "lofi mock: the storm report. tap to open full size.",
    },
  },
  ask: {
    goal: "the storm report and neighbours shipped by week 6. 48 reels tagging island.",
    deadline: "summer 2027, as your design engineering intern in toronto or nyc.",
    close: "give me the summer. i'm gonna cook.",
  },
};
