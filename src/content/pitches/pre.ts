import type { Pitch } from ".";

export const pre: Pitch = {
  slug: "pre",
  company: "pre",
  url: "https://www.presocial.app",
  title: "how would i help pre become the app every uoft night starts on?",
  goal: 'your words: less "we should", more "omw". nights at uoft get planned on instagram stories. pre should be in that story.',
  proof: {
    headline: "i'm already who pre is for.",
    points: [
      "i go to design and hackathon nights in toronto and waterloo",
      "i make reels of new people and new things every week",
      "i design and build real apps, end to end",
    ],
    media: {
      src: "/media/about/sidequesters-hack-the-ridge.png",
      alt: "Lucas and friends at Hack the Ridge",
      width: 1024,
      height: 948,
      caption: "sidequesters, my people",
    },
  },
  problem: {
    sentence:
      "you can rsvp on pre, but nobody sees it, because the decision to go happens on instagram stories.",
    evidence: [
      '"get pre for iphone" is the main button, so android friends get left out of the plan',
      "4 ratings on the app store so far",
      "the night is shared on ig, not in the app",
    ],
    media: {
      src: "/media/for/pre-home.webp",
      alt: "The presocial.app homepage",
      width: 1440,
      height: 900,
      caption: "presocial.app, nov 28",
    },
  },
  plan: {
    name: "the pre story",
    intro: "every rsvp should be a story that brings the next person in.",
    steps: [
      {
        title: "rsvp story card, in 2 weeks",
        text: "when you rsvp, pre makes an ig story card with the event, the time and friends going, with a link back to the event.",
        why: "your friends see it where they already are, and one tap gets them in.",
      },
      {
        title: "web join for everyone",
        text: "the link opens the event in your web app first, so android and desktop friends can join the plan.",
        why: "nobody gets left out of the group chat.",
      },
      {
        title: "uoft night reels",
        text: "each week i film a pre night at uoft and post it with the event link.",
        why: "real nights, real people, and a door in.",
      },
    ],
  },
  ask: {
    goal: "story cards live by week 2. 12 reels. rsvps shared to ig on every event.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
