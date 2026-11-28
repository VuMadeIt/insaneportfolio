import type { Pitch } from ".";

export const wygo: Pitch = {
  slug: "wygo",
  company: "Wygo",
  url: "https://wygo.world",
  title: "how would i help wygo become how toronto finds its people?",
  goal: "your words: make the places people live feel like home. right now that only works if you already know the host.",
  proof: {
    headline: "i'm who wygo is for.",
    points: [
      "socratica sundays in waterloo, which run on wygo",
      "if there's a design event in waterloo or toronto, i'm probably there",
      "i'm all about meeting new people and trying new things",
    ],
    media: {
      src: "/media/about/socratica-create-a-thon.png",
      alt: "Lucas at a Socratica create-a-thon",
      width: 1024,
      height: 682,
      caption: "at socratica",
    },
  },
  problem: {
    sentence: "wygo.world/discover says coming soon. you can find a community, but not what's on this week.",
    evidence: [
      "discover sends you to 3 hand-picked communities, not to the events happening near you",
      "hosts bring the people, wygo sells the tickets. that's luma's game, not yours",
      "@wygo.world: 1,834 followers, 63 posts",
    ],
    media: {
      src: "/media/for/wygo-discover.webp",
      alt: "wygo.world/discover showing a Coming Soon sign",
      width: 1440,
      height: 900,
      caption: "wygo.world/discover, nov 28",
    },
  },
  plan: {
    name: "the side quest loop",
    intro: "every event should bring the people for the next one.",
    steps: [
      {
        title: "discover v0 in 2 weeks",
        text: "what's on this week in toronto and waterloo, plus a shuffle (time, budget, vibe) from shufflr, my 1st place design sprint project.",
        why: "fast to ship, and we learn what people tap.",
      },
      {
        title: "go outside reels, 3 a week",
        text: "i already film chess, soccer and climbing with strangers. 3 a week on my account, each one tags the wygo community and ends on discover.",
        why: "the host reposts it, so every reel lands in two audiences.",
      },
      {
        title: "recap cards",
        text: "turn each event's photo gallery into a story card the host posts, tagged @wygo.world.",
        why: "every event becomes the ad for the next one.",
      },
    ],
    mockup: {
      src: "/media/for/wygo-discover-mock.webp",
      alt: "Lofi wireframe: a discover screen listing this week's events, and a recap screen that turns the photo gallery into a story card",
      width: 1440,
      height: 900,
      caption: "lofi mock: discover v0 and the recap card. tap to open full size.",
    },
  },
  ask: {
    goal: "discover live by week 2. 50 reels tagging @wygo.world. 1,834 followers to 5,000.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
