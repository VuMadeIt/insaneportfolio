import type { Pitch } from ".";

export const flora: Pitch = {
  slug: "flora",
  company: "FLORA",
  url: "https://flora.ai",
  title: "how would i get more people to see how flora work gets made?",
  goal: "your line: see it made, then make it.",
  proof: {
    headline: "i build in react three fiber, and i film reels.",
    points: [
      "my portfolio runs live physics in react three fiber, the same stack as flora",
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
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
    sentence: "how it was made lives behind a link. feeds don't play links.",
    evidence: [
      "your social media creative post: creatives pick a tool after they see something and go looking for how it was made",
      "flora.ai/view links already open any canvas with clone, no login",
      "@florafaunaai has 55.5k followers on instagram and 91 on tiktok",
    ],
    media: {
      src: "/media/for/flora-tiktok.webp",
      alt: "The FLORA TikTok profile with 91 followers",
      width: 1000,
      height: 333,
      caption: "@florafaunaai on tiktok, nov 29",
    },
  },
  plan: {
    name: "canvas replay",
    intro: "one button turns a canvas into the video of how it was made.",
    steps: [
      {
        title: "replay",
        text: "the canvas plays back in run order: the prompt, the branches, the pick, the final. 15 seconds, 9:16.",
        why: "every node already keeps its generation history, and the timeline editor renders mp4s. replay connects the two.",
      },
      {
        title: "clone from the post",
        text: "the end card says clone this canvas and links the view page.",
        why: "your sharing update said share workflows on social and tag us. this makes the post the share.",
      },
      {
        title: "i post 3 a week",
        text: "replays of my own canvases on tiktok and instagram, tagging @florafaunaai.",
        why: "the social role covers instagram, x, linkedin and youtube. tiktok is open.",
      },
    ],
    mockup: {
      src: "/media/for/flora-replay-mock.webp",
      alt: "Lofi wireframe: three frames of a 15 second vertical replay of a FLORA canvas, ending on a clone this canvas card",
      width: 1440,
      height: 900,
      caption: "lofi mock: a canvas replay. tap to open full size.",
    },
  },
  ask: {
    goal: "replay live by week 6. 48 reels. every canvas can be a post.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
