import type { Pitch } from ".";

export const dottie: Pitch = {
  slug: "dottie",
  company: "Dottie",
  url: "https://dottie.app",
  title: "how would i help dottie grow through the people who already host toronto?",
  goal: "you came from toronto nightlife. curators who bring their crowd are how dottie grows.",
  proof: {
    headline: "i'm who you're building for.",
    points: [
      "i film reels doing chess, soccer and climbing with strangers",
      "i ran chess club meetings, so i know what hosting takes",
      "design engineer at parrot (yc f25), now designing at warframe",
    ],
    media: {
      src: "/media/about/chess-club-meetings.png",
      alt: "Lucas running a chess club meeting",
      width: 733,
      height: 933,
      caption: "chess club, strangers over a board",
    },
  },
  problem: {
    sentence: "your local curator program is a checkbox at the bottom of a waitlist form.",
    evidence: [
      "dottie.app/ambassador-program shows the same waitlist page as the homepage",
      "the newest app store reviews are from 2024, back in the guest list era",
      "tiktok: 90 followers",
    ],
    media: {
      src: "/media/for/dottie-curator.webp",
      alt: "Dottie's waitlist form with an optional Local Curator checkbox",
      width: 1280,
      height: 900,
      caption: "dottie.app/ambassador-program, nov 28",
    },
  },
  plan: {
    name: "curators first",
    intro: "one curator with a crowd beats a thousand people on a waitlist.",
    steps: [
      {
        title: "a real curator page",
        text: "what you host, what you get, 60 seconds to apply, and stats for every plan you run.",
        why: "run clubs and pottery hosts want reach. show them they'll get it.",
      },
      {
        title: "the curator link",
        text: "every curator gets a plan link and a story card. rsvp through it and you skip the wave.",
        why: "invite-only stays true. the curator is the invite.",
      },
      {
        title: "curator reels",
        text: "i film one plan a week with its curator, ending on their link.",
        why: "curators repost it, so every reel hits two audiences.",
      },
    ],
  },
  ask: {
    goal: "curator page live by week 3. 25 curators. 12 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
