import type { Pitch } from ".";

export const glif: Pitch = {
  slug: "glif",
  company: "Glif",
  url: "https://glif.app",
  title: "how would i get a new glif account from 50 free credits to a first ad?",
  goal: 'your line: "you approve the plan before anything renders."',
  proof: {
    headline: "i build the app part, and i film.",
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
    sentence:
      "i made a ugc hook test on a new account. glif said i had 22 credits left. the sidebar said 13.",
    evidence: [
      'ugc studio\'s button says "208 credits per take". new accounts start with 50',
      'the 28 credit hook test only showed up after i asked for "a cheaper option"',
      "about 9 of the 37 credits i used went to chat turns, and glif's own count left them out",
    ],
    media: {
      src: "/media/for/glif-balance.webp",
      alt: "Glif chat after a 5 second UGC hook test saying you have roughly 22 left, while the banner and sidebar show 13 credits remaining",
      width: 1280,
      height: 1097,
      caption: "my new glif account, nov 29",
    },
  },
  plan: {
    name: "start with what 50 buys",
    intro:
      "glif already plans before it renders. make the first plan one a new account can afford, and count every credit.",
    steps: [
      {
        title: "one balance",
        text: "the agent quotes the same number as the sidebar, and each approve shows the chat cost next to the model cost.",
        why: "right before the upgrade ask is the worst time to be off by 9.",
      },
      {
        title: "the hook test first",
        text: 'on a new account, ugc studio leads with the 5 second hook test, about 37 credits with chat, not 208 per take. the test ends on "make this 15s".',
        why: "someone who hears their ad talk wants the long one. that's the upgrade.",
      },
      {
        title: "me vs your ai creator, 3 reels a week",
        text: "i film an ad for a product myself, glif makes the same one, and people guess which is real. on @heyglif too, which has 37 tiktok followers.",
        why: '"which one is ai?" is the comment section you want.',
      },
    ],
    mockup: {
      src: "/media/for/glif-free-mock.webp",
      alt: "Lofi wireframe: today UGC Studio shows 208 credits per take to a 50 credit account and the chat miscounts the balance, next to a new account flow that leads with a 37 credit hook test, one balance, and a make this 15s upgrade",
      width: 1440,
      height: 900,
      caption: "lofi mock: start with what 50 buys. tap to open full size.",
    },
  },
  ask: {
    goal: "one balance by week 2. the hook test first by week 6. 48 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
