import type { Pitch } from ".";

export const dottie: Pitch = {
  slug: "dottie",
  company: "Dottie",
  url: "https://dottie.app",
  title: "how would i help dottie turn a waitlist into toronto's favourite plans?",
  goal: "your mission: turn strangers into familiar faces. the people who want that already find you on tiktok. they should get to a plan before they get to a form.",
  proof: {
    headline: "i'm already who dottie is for.",
    points: [
      "i'm filming reels of chess, soccer and rock climbing with strangers",
      "i'm all about meeting new people and trying new things",
      "i design and build real apps, end to end",
    ],
    media: {
      src: "/media/about/chess-club-meetings.png",
      alt: "Lucas running a chess club meeting",
      width: 733,
      height: 933,
      caption: "chess club, meeting strangers over a board",
    },
  },
  problem: {
    sentence:
      "someone who sees a dottie plan on tiktok lands on a form and waits, because dottie opens in waves.",
    evidence: [
      '"free for founding members and opening in waves"',
      "the plans that make dottie great are hidden until you're in",
      "curation is the right call, but the first plan shouldn't wait",
    ],
    media: {
      src: "/media/for/dottie-home.webp",
      alt: "The dottie.app homepage",
      width: 1440,
      height: 900,
      caption: "dottie.app, nov 28",
    },
  },
  plan: {
    name: "plan first",
    intro: "get people into one plan first and let the curation come from there.",
    steps: [
      {
        title: "this week's plans, in 3 weeks",
        text: "a public page of this week's open plans in toronto (run clubs, pottery, cold plunges), read only.",
        why: "people see what dottie feels like before they apply.",
      },
      {
        title: "rsvp is the invite",
        text: "rsvp to one plan and the host vouches for you after it. that's your way in.",
        why: "curation by showing up, which fits how you started in nightlife.",
      },
      {
        title: "local curator reels",
        text: "i film one plan a week with its curator and link this week's plans.",
        why: "curators get reach, dottie gets the reel.",
      },
    ],
  },
  ask: {
    goal: "plans page live by week 3. 12 reels. waitlist to first plan in days, not waves.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
