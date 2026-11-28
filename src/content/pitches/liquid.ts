import type { Pitch } from ".";

export const liquid: Pitch = {
  slug: "liquid",
  company: "Liquid Interactive",
  url: "https://liquidinteractive.ai",
  title: "how would i help liquid photos turn every exported video into someone's first swipe?",
  goal: "your words: the ai era should let us reach into screens. most people will first see liquid as a video on instagram. that video should lead them back to the swipe.",
  proof: {
    headline: "i design in code and i make reels.",
    points: [
      "i prototype interactive features in react (warframe's slot machine and black rain)",
      "lucasvu.work runs on three.js and a physics engine i wrote",
      "i make reels every week, so my camera roll is full of liquid material",
    ],
    media: {
      src: "/media/work/japan.webp",
      alt: "Lucas's Japan trip project",
      width: 1920,
      height: 1080,
      caption: "we should go to japan, my trip planner",
    },
  },
  problem: {
    sentence:
      "when a liquid photo is exported as a video, the interactive part is lost, so the viewer never learns it was meant to be swiped.",
    evidence: [
      "export to video is how most people will share it",
      "the app needs ios 26 or later, so many viewers can't open it yet",
      "no app store ratings yet, so every share has to sell it",
    ],
    media: {
      src: "/media/for/liquid-home.webp",
      alt: "The liquidinteractive.ai homepage",
      width: 1440,
      height: 900,
      caption: "liquidinteractive.ai, nov 28",
    },
  },
  plan: {
    name: "swipe it yourself",
    intro: "every exported video should end with the real thing.",
    steps: [
      {
        title: "an end card, in 2 weeks",
        text: 'the last second of every export says "swipe it yourself" with a short link that opens the browser version.',
        why: "the browser version works on any phone, so ios 26 stops being a wall.",
      },
      {
        title: "my camera roll, weekly",
        text: "i turn my chess, soccer and climbing photos into liquid journeys and post the reel with the link.",
        why: "real memories show the magic better than demos.",
      },
      {
        title: "watch the swipe",
        text: "track who opens the link and how far they swipe, then tune the first 3 seconds.",
        why: "we learn what makes people reach in.",
      },
    ],
  },
  ask: {
    goal: "end cards live by week 2. 12 reels. link opens tracked on every export.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
