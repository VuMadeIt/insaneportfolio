import type { Pitch } from ".";

export const bambi: Pitch = {
  slug: "bambi",
  company: "Bambi",
  url: "https://joinbambi.com",
  title: "how would i make toronto see bambi's plans?",
  goal: "your line: not just a match. a plan.",
  proof: {
    headline: "i design the first screen people see.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "my portfolio runs live physics in react three fiber. vibe coded fast, then every detail tuned by hand",
      "i film reels every week with strangers in toronto and waterloo: chess, soccer and climbing",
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
    sentence: "bambi's whole pitch is the plan. joinbambi.com never shows a real one.",
    evidence: [
      'your date ideas page: "these are illustrative date ideas, not offers or live invitations"',
      "the app store screenshots are full of toronto plans. the canadian listing has 1 rating",
      "@bambi_app has 9 tiktok followers and 5 likes. @joinbambi on x has 3",
    ],
    media: {
      src: "/media/for/bambi-site.webp",
      alt: "Bambi's App Store screenshots of Toronto date plans, the joinbambi.com date ideas page saying the ideas are illustrative, and the bambi_app TikTok with 9 followers",
      width: 1600,
      height: 780,
      caption: "the app store, joinbambi.com/date-ideas and @bambi_app, nov 29",
    },
  },
  plan: {
    name: "plans you can see",
    intro: "the plan is the product. put real ones where people look.",
    steps: [
      {
        title: "this week in toronto, on the web",
        text: "joinbambi.com/toronto lists open plans: what, where, when. no faces or names. apply opens the app.",
        why: "your blog and ai info page are built for search. real plans turn those visits into downloads.",
      },
      {
        title: "group plans for launch week",
        text: "start each city with open group plans, like 6 strangers and one courtside game. your open and group modes already do this.",
        why: "a group plan fills faster than a one on one, so a new city never looks empty.",
      },
      {
        title: "the plan reel, 3 a week",
        text: "i ask strangers in toronto for their perfect first date plan. the best one goes up on bambi, with their ok, and the reel ends on apply to join.",
        why: "every reel adds a real plan and shows the app working.",
      },
    ],
    mockup: {
      src: "/media/for/bambi-plans-mock.webp",
      alt: "Lofi wireframe: a joinbambi.com/toronto page of this week's open plans with group and one on one filters, and a reel asking a stranger for their perfect first date plan",
      width: 1440,
      height: 900,
      caption: "lofi mock: plans you can see. tap to open full size.",
    },
  },
  ask: {
    goal: "toronto plans on the web by week 2. 48 plan reels. 9 tiktok followers to 5,000.",
    deadline: "summer 2027, as your design engineering intern in toronto.",
    close: "give me the summer. i'm gonna cook.",
  },
};
