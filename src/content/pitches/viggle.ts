import type { Pitch } from ".";

export const viggle: Pitch = {
  slug: "viggle",
  company: "Viggle",
  url: "https://viggle.ai",
  title: "how would i help viggle turn 50 million users into creators who bring the next 50 million?",
  goal: "your words: let anyone become a director. 50 million creators already do. each of their videos should bring in the next one.",
  proof: {
    headline: "i make reels, and i build with ai.",
    points: [
      "i'm filming reels every week (chess, soccer, climbing with strangers)",
      "design engineer at parrot (yc f25): onboarding from flow design to production",
      "i prototype in react before handoff at warframe",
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
    sentence:
      "a viggle video ends when it's posted. the person watching it has no one tap way to make their own.",
    evidence: [
      'viggle.ai opens with "the experience engine for physical intelligence", which speaks to researchers, not meme makers',
      "300M+ videos made, each one a dead end for the viewer",
      "the mobile app is where remixing should feel instant",
    ],
    media: {
      src: "/media/for/viggle-home.webp",
      alt: "The viggle.ai homepage",
      width: 1440,
      height: 900,
      caption: "viggle.ai, nov 28",
    },
  },
  plan: {
    name: "make this",
    intro: "every viggle video should be a template the viewer can step into.",
    steps: [
      {
        title: "a make this link, in 4 weeks",
        text: "each exported video gets a short link that opens meme maker with the same template loaded. the viewer adds a photo and they're done.",
        why: "it turns 300M+ videos into 300M+ invitations.",
      },
      {
        title: "trend to template, weekly",
        text: "i film the real life version of a trend, then the viggle version, and post both with the make this link.",
        why: "the side by side is the reel. the link is the growth.",
      },
      {
        title: "live tuning on mobile",
        text: "prototype the touch and gesture controls from your design engineer post: drag to change motion, see it update right away.",
        why: "the same craft that makes a template feel easy.",
      },
    ],
  },
  ask: {
    goal: "make this links live by week 4. 12 trend reels. a share to remix rate we can track weekly.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
