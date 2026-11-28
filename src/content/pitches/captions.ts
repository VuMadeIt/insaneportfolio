import type { Pitch } from ".";

export const captions: Pitch = {
  slug: "captions",
  company: "Captions",
  url: "https://captions.ai",
  title: "how would i let you move one caption in captions?",
  goal: "your line: captions edits with taste, not just speed.",
  proof: {
    headline: "i build the app part, and i edit my own reels.",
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
    sentence: "in captions, you can only move captions for the whole project.",
    evidence: [
      'your help doc: "adjust captions for the entire project". for more than one spot, it says use keyframes',
      "tap a word and you get 14 options, from font to timing. position isn't one of them",
      '"will not allow me move my texts individually" app store review, aug 26. 3 more this year say the same',
    ],
    media: {
      src: "/media/for/captions-move.webp",
      alt: "The Captions help doc saying captions move for the entire project",
      width: 660,
      height: 560,
      caption: "captions.ai/help, move and resize, nov 28",
    },
  },
  plan: {
    name: "drag any line",
    intro: "the app is called captions. moving one should be the easy part.",
    steps: [
      {
        title: "drag a line, it stays there",
        text: "long press a caption line to unlock it from the project position. drag it anywhere and only that line moves.",
        why: "no keyframes for a caption that just needs to get out of the way of a face.",
      },
      {
        title: "tell it where",
        text: '"move the captions off my face" in the chat editor moves just the lines that cover a face.',
        why: "a review on jul 1 says the ai editor couldn't do this. that's the demo.",
      },
      {
        title: "my reels, cut in captions, 3 a week",
        text: "i cut my chess, soccer and climbing reels in captions and post the edit tagging @getcaptionsapp.",
        why: "570k follow you on instagram. i'll give them a creator to watch.",
      },
    ],
  },
  ask: {
    goal: "drag any line live by week 6. 48 reels. fewer reviews about moving text.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
