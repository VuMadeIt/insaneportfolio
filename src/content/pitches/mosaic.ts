import type { Pitch } from ".";

export const mosaic: Pitch = {
  slug: "mosaic",
  company: "Mosaic",
  url: "https://motion.so",
  title: "how would i get a new creator to their first motion cut?",
  goal: "your line: raw footage in, finished video out.",
  proof: {
    headline: "i build the app part, and i have hours of raw footage.",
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
    sentence: 'i signed up as a creator, uploaded a clip, and hit "add credits to continue" 4 minutes in.',
    evidence: [
      "7 onboarding screens and a chat with motion before the first upload. none of them say the balance is 0",
      'motion had already planned a great cut: hook on the checkmate, captions above instagram\'s buttons. then: "continuing needs 200 credits"',
      "the 300 credit bonus and the 200 credit referral reward both need a purchase first",
    ],
    media: {
      src: "/media/for/motion-wall.webp",
      alt: "Motion's chat showing Add credits to continue with a balance of 0 credits, next to the settings page showing a shared credit pool of 0 and no plan",
      width: 1600,
      height: 750,
      caption: "my new motion account, nov 29",
    },
  },
  plan: {
    name: "show the cut, then ask",
    intro: "motion already knows what it would make. let people see it before the wall.",
    steps: [
      {
        title: "the plan on your own frames",
        text: "at the wall, show 3 frames from my clip: the hook, the setup and the payoff, with the captions where they'd sit.",
        why: "you pay to render something you've already seen. it costs no render time.",
      },
      {
        title: "your first 15 seconds on us",
        text: "move part of the 300 credit first purchase bonus up front: one watermarked 15 second cut per new account.",
        why: "a creator who sees their own clip cut posts it, and the watermark is an ad.",
      },
      {
        title: "my footage, cut by motion, 3 reels a week",
        text: "chess, soccer, climbing with strangers. i drop the raw files in motion and post the cut tagging @motion_so.",
        why: "growth intern and engineering intern, in one person.",
      },
    ],
    mockup: {
      src: "/media/for/motion-preview-mock.webp",
      alt: "Lofi wireframe: today's chat ending on add credits to continue, next to a preview card with three frames from the clip, a 15 second timeline and a button to render the first 15 seconds free",
      width: 1440,
      height: 900,
      caption: "lofi mock: show the cut, then ask. tap to open full size.",
    },
  },
  ask: {
    goal: "the frame preview by week 2. a free first cut by week 6. 48 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
