import type { Pitch } from ".";

export const looki: Pitch = {
  slug: "looki",
  company: "Looki",
  url: "https://www.looki.ai",
  title: "how would i get the looki app up to the L1's 4.7 stars?",
  goal: "your line: live the story. skip the edit.",
  proof: {
    headline: "i design and build the app part, and i film real days.",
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
    sentence: "people love the camera. the app is where they lose it.",
    evidence: [
      "the L1 has 4.7 stars from 239 reviews on looki.ai. the app has 3.5 from 26 on the us app store",
      '"you only get a 30 second vlog next day... it picks things you don\'t want instead of things you do like" app store, jul 12',
      "other app reviews: crashes on setup, lots of disconnects",
    ],
    media: {
      src: "/media/for/looki-appstore.webp",
      alt: "The Looki app on the App Store with a 3.5 rating",
      width: 1000,
      height: 703,
      caption: "looki on the us app store, nov 29",
    },
  },
  plan: {
    name: "pick your cut",
    intro: "the vlog should feel like yours, not a guess.",
    steps: [
      {
        title: "keep or skip, before it renders",
        text: "in the morning, looki shows the 12 clips it picked. swipe keep or skip, add one it missed, then it cuts the vlog.",
        why: "comics got editing in journal on nov 5. the vlog is next, and a review says it picks the wrong moments.",
      },
      {
        title: "the first 5 minutes",
        text: "pairing, first capture and first comic in one flow, with a clear fix when it disconnects.",
        why: "2 of the last 6 one star reviews are the app crashing right away.",
      },
      {
        title: "i wear the L1, 3 reels a week",
        text: "chess, soccer, climbing with strangers. looki cuts it, i post it tagging @looki.ai.",
        why: "your tiktok has 1,024 followers. pov of a real day is the ad.",
      },
    ],
  },
  ask: {
    goal: "pick your cut live by week 6. 48 reels. the app closer to the camera's stars.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
