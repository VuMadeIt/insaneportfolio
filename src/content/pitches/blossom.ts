import type { Pitch } from ".";

export const blossom: Pitch = {
  slug: "blossom",
  company: "Blossom",
  url: "https://www.blossomsocial.com",
  title: "how would i help blossom turn real portfolios into the content?",
  goal: "800k members and $7b linked. the proof is in the portfolios, so the portfolios should be the posts.",
  proof: {
    headline: "i make the content blossom needs.",
    points: [
      "i film reels with strangers every week: chess, soccer, climbing",
      "at parrot (yc f25) i owned onboarding end to end, flow to production",
      "i build real apps: my mom's salon runs on one i made",
    ],
    media: {
      src: "/media/about/chess-club-meetings.png",
      alt: "Lucas running a chess club meeting",
      width: 733,
      height: 933,
      caption: "chess club, strangers over a board",
    },
  },
  problem: {
    sentence: "your best tiktok this year was someone's real portfolio. most posts sit around 1k views.",
    evidence: [
      '47.3k views: "credit cards always paid off! check out my full portfolio for free on blossom"',
      "median 1.3k views on your latest posts, about 1 post every 2 weeks",
      "23.7k tiktok followers, next to 800k members in the app",
    ],
    media: {
      src: "/media/for/blossom-tiktok.webp",
      alt: "Blossom's TikTok stats on tokgauge",
      width: 1280,
      height: 900,
      caption: "@blossomsocial, nov 21",
    },
  },
  plan: {
    name: "portfolios are the post",
    intro: "the verified portfolio is the thing nobody else has. show it.",
    steps: [
      {
        title: "share cards",
        text: "one tap turns a verified holding or trade into a 9:16 story card with the verified badge on it.",
        why: "your 47k post was exactly this, made by hand.",
      },
      {
        title: "finding investors, weekly",
        text: "i stop strangers on the street, ask what's in their portfolio, then open it on blossom.",
        why: "a street interview with receipts.",
      },
      {
        title: "members post too",
        text: "a reel template so your top members post their own portfolio clips and tag blossom.",
        why: "800k members is a bigger channel than any one account.",
      },
    ],
  },
  ask: {
    goal: "share cards live by week 6. 48 reels. tiktok from 23.7k to 50k.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
