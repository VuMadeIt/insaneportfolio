import type { Pitch } from ".";

export const botfood: Pitch = {
  slug: "botfood",
  company: "Bot Food",
  url: "https://ralhf.ai",
  title: "how would i show what contexxt maxxing actually does?",
  goal: "your line: your ai is only as good as the info you feed it.",
  proof: {
    headline: "i make ai products feel obvious in the first minute.",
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
    sentence: "ralhf's payoff is a better answer. ralhf.ai never shows one.",
    evidence: [
      'your example, "plan a trip that fits how we travel", is drawn as icons. no before, no after',
      "it's a mac and windows download, so people install before they see it work",
      "@feedthebots has 2 instagram followers, 6 on tiktok and 2 on x",
    ],
    media: {
      src: "/media/for/botfood-site.webp",
      alt: "ralhf.ai on a phone: the Contexxt Maxxing hero, the plan a trip example drawn as icons, and the feedthebots Instagram profile with 2 followers",
      width: 1194,
      height: 844,
      caption: "ralhf.ai and @feedthebots on a phone, nov 28",
    },
  },
  plan: {
    name: "the side by side",
    intro: "show the same question, answered with and without your library.",
    steps: [
      {
        title: "one question, answered twice",
        text: "after the first collection, ralhf asks for one real question and runs it with and without your library.",
        why: "the first win happens in minute one, in the app.",
      },
      {
        title: "share the side by side",
        text: "a 9:16 card with only the two answers, never the library, ending on contexxt maxx yours.",
        why: "for a privacy product, the proof can be shared without the data.",
      },
      {
        title: "i context maxx on camera, 3 a week",
        text: "my own library, real questions, before and after. posted on my account, tagging @feedthebots.",
        why: "a toronto student showing it work beats a feature list.",
      },
    ],
    mockup: {
      src: "/media/for/botfood-side-mock.webp",
      alt: "Lofi wireframe: RaLHF running one question with and without the personal context library, and a 9:16 before and after share card",
      width: 1440,
      height: 900,
      caption: "lofi mock: the side by side. tap to open full size.",
    },
  },
  ask: {
    goal: "the side by side in the beta by week 6. 48 reels from my own library.",
    deadline: "summer 2027, as your design engineering intern in toronto.",
    close: "give me the summer. i'm gonna cook.",
  },
};
