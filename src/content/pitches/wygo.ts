import type { Pitch } from ".";

export const wygo: Pitch = {
  slug: "wygo",
  company: "Wygo",
  url: "https://wygo.world",
  title: "how would i help wygo go from 3 featured communities to the way toronto finds its people?",
  goal: "your words: turn the places people live into places that feel like home. right now that only works if you already know the host.",
  proof: {
    headline: "i'm already who wygo is for.",
    points: [
      "socratica sundays in waterloo, which run on wygo",
      "if there's a design event in waterloo or toronto, i'm probably there",
      "i'm all about social connection, meeting people, trying new things",
    ],
    media: {
      src: "/media/about/socratica-create-a-thon.png",
      alt: "Lucas at a Socratica create-a-thon",
      width: 1024,
      height: 682,
      caption: "at socratica",
    },
  },
  problem: {
    sentence:
      "wygo.world/discover says coming soon, so the only way to find a community on wygo is to already be in one.",
    evidence: [
      "socratica has 715 followers on wygo. each one found socratica somewhere else first.",
      "hosts bring the people, wygo sells the tickets. that's luma's game, not yours.",
      "@wygo.world: 1,834 followers, 63 posts.",
    ],
    media: {
      src: "/media/for/wygo-discover.webp",
      alt: "wygo.world/discover showing a Coming Soon sign",
      width: 1440,
      height: 900,
      caption: "wygo.world/discover, nov 28",
    },
  },
  plan: {
    name: "the side quest loop",
    intro: "every event on wygo should bring in the people for the next one.",
    steps: [
      {
        title: "discover v0, in 2 weeks",
        text: "one page of what's on this week in toronto and waterloo, built from events already on wygo. no new data, just a front door.",
        why: "small enough to ship fast, real enough to learn what people tap.",
      },
      {
        title: "go outside, weekly reels",
        text: 'your line: "this is why you\'ve gotta go outside." each week i go to a different wygo community, film 30 seconds, end on discover.',
        why: "the host reposts it, so every reel lands in two audiences.",
      },
      {
        title: "recap cards from the gallery",
        text: "you already trade photos for feedback. turn that gallery into a story card the host can post, tagged @wygo.world.",
        why: "every event becomes the ad for the next one.",
      },
    ],
  },
  ask: {
    goal: "discover live by week 2. 12 reels. @wygo.world from 1,834 to 5,000.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
