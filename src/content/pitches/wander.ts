import type { Pitch } from ".";

export const wander: Pitch = {
  slug: "wander",
  company: "Wander",
  url: "https://www.wander.one",
  title: "how would i help wander turn 12 million views into the way toronto finds its people?",
  goal: "your words: bring the social part of social media back. the views are already there. the next step is turning them into people at a hang.",
  proof: {
    headline: "i'm already who wander is for.",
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
      "12 million views turned into about 10,000 sign ups. that's 1 per 1,200 views, because every reel ends at a download button.",
    evidence: [
      "wander.one has one action: download",
      "the app is iphone only, so android viewers have nowhere to go",
      "3.8 stars from 13 ratings after 10,000 sign ups",
    ],
    media: {
      src: "/media/for/wander-home.webp",
      alt: "The wander.one homepage with one download button",
      width: 1440,
      height: 900,
      caption: "wander.one, nov 28",
    },
  },
  plan: {
    name: "hang links",
    intro: "every reel should drop people into one real hang, not an app store page.",
    steps: [
      {
        title: "hang links, in 3 weeks",
        text: "wander.one/h/rock-climb-sat: a web page for every hang with who's going, the vibe and a join button. android and desktop can join from the browser.",
        why: "a viewer who sees a pickleball reel wants that pickleball hang, not a new app.",
      },
      {
        title: "reels that end on a hang",
        text: "each week i join a different wander hang (chess, soccer, climbing), film it and pin its hang link.",
        why: "i'm already making these reels, so wander gets them for free and every one has a door in.",
      },
      {
        title: "the recap card",
        text: "after every hang, wander makes a story card with the photos and the next hang's link for people to post.",
        why: "each hang becomes the ad for the next one.",
      },
    ],
  },
  ask: {
    goal: "hang links live by week 3. 12 reels. sign ups from 10,000 to 25,000.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
