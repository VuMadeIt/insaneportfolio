import type { Pitch } from ".";

export const liquid: Pitch = {
  slug: "liquid",
  company: "Liquid Interactive",
  url: "https://liquidinteractive.ai",
  title: "how would i help liquid photos get swiped by people who've never heard of it?",
  goal: "your words: the media becomes the interface. that's something people need to see to get.",
  proof: {
    headline: "i design in code and i post.",
    points: [
      "prototyped interactive ui in react at warframe (slot machine, black rain)",
      "lucasvu.work runs on three.js and a physics engine i wrote",
      "i film reels every week, so my camera roll is full of liquid material",
    ],
    media: {
      src: "/media/work/japan-cover.webp",
      alt: "Lucas's Japan trip project",
      width: 1920,
      height: 1080,
      caption: "we should go to japan, my trip planner",
    },
  },
  problem: {
    sentence:
      "liquid photos is made to be shared, but there's no liquid instagram or tiktok to share it from.",
    evidence: [
      "liquidinteractive.ai links to no social accounts",
      "1 app store rating, 4 months after launch",
      '"i love taking my sketchbook drawings and making them move." your only review, an artist',
    ],
    media: {
      src: "/media/for/liquid-appstore.webp",
      alt: "Liquid Photos on the App Store with 1 rating",
      width: 1280,
      height: 900,
      caption: "app store, nov 28",
    },
  },
  plan: {
    name: "make it liquid, in public",
    intro: "you can't explain a swipe. you have to show it.",
    steps: [
      {
        title: "3 reels a week",
        text: "real camera rolls: hikes, my chess, soccer and climbing days, pulled apart and swiped through.",
        why: "one good reel explains liquid better than the site.",
      },
      {
        title: "swipe it yourself",
        text: "every exported video ends with a short link to the browser version.",
        why: "works on any phone, so ios 26 isn't a wall.",
      },
      {
        title: "draw it, make it move",
        text: "a sketch template for artists, since your only reviewer is one.",
        why: "artists post their process, and that's free reach.",
      },
    ],
  },
  ask: {
    goal: "ig and tiktok live in week 1. 36 reels. 100 app store ratings.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
