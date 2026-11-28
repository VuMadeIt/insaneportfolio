import type { Pitch } from ".";

export const stanley: Pitch = {
  slug: "stanley",
  company: "Stanley",
  url: "https://studio.getstanley.ai",
  title: "how would i get stanley to cut the reel it texts you about?",
  goal: "your line: built for anyone who films great videos and then lets them die in their camera roll.",
  proof: {
    headline: "i've built for imessage, and i'm in your build in public tracks.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "i was at soon, and i'll be at hackai dec 4 to 6. both run a stan build in public track",
      "i film reels of me playing chess, soccer and climbing with strangers. my clips die in my camera roll too",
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
    sentence: "stanley texts you about your last reel. it can't cut the next one.",
    evidence: [
      'getstanley.ai: "hey! i\'m stanley, saw your last reel". no link to studio anywhere on it',
      "studio.getstanley.ai is its own site, with its own sign up",
      "so the clips go to one stanley, and the posts come from another",
    ],
    media: {
      src: "/media/for/stanley-imessage.webp",
      alt: "getstanley.ai, Stanley in iMessage",
      width: 1280,
      height: 900,
      caption: "getstanley.ai, nov 28",
    },
  },
  plan: {
    name: "send stanley the clips",
    intro: "the thread is already where creators talk to stanley. the footage should go there too.",
    steps: [
      {
        title: "clips in the thread",
        text: "drop raw clips into the imessage thread, studio cuts them, and the cut comes back in the same thread.",
        why: "no new site, no new login, no timeline.",
      },
      {
        title: "the cut and the post ship together",
        text: "every studio cut lands in stanley's content calendar with a caption already drafted.",
        why: "the reel and the post about it go out the same day.",
      },
      {
        title: "build in public reels, 3 a week",
        text: "i film my builds and my chess, soccer and climbing reels, all cut in studio, tagging @stanleybystan.",
        why: "you sponsor build in public. i'll be the proof it works.",
      },
    ],
  },
  ask: {
    goal: "clips in the thread by week 6. 48 reels cut in studio.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
