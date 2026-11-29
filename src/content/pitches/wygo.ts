import type { Pitch } from ".";

export const wygo: Pitch = {
  slug: "wygo",
  company: "Wygo",
  url: "https://wygo.world",
  title: "how would i help wygo become how toronto finds its people?",
  goal: "your words: make the places people live feel like home. right now that only works if you already know the host.",
  proof: {
    headline: "i'm who wygo is for.",
    points: [
      "socratica sundays in waterloo, which run on wygo",
      "if there's a design event in waterloo or toronto, i'm probably there",
      "i'm all about meeting new people and trying new things",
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
    sentence: "i signed up as a new member. wygo opened on today's revenue: CA$0.",
    evidence: [
      'the attending tab says "attend an event and it\'ll show up here". nothing links to one',
      'search "toronto": the top 10 events had all already happened. the newest was sep 16',
      "/discover still says coming soon. @wygo.world: 1,835 followers",
    ],
    media: {
      src: "/media/for/wygo-member.webp",
      alt: "Wygo as a new member: the overview opens on Today's Registrations 0 and Today's Revenue CA$0, a search for toronto lists events from July to September, and the Attending Events tab is empty",
      width: 1600,
      height: 750,
      caption: "wygo.world as a new member, nov 29",
    },
  },
  plan: {
    name: "a home for going",
    intro: "keep the push to host. just show it after someone has been.",
    steps: [
      {
        title: "a home for going, in 2 weeks",
        text: "ask going or hosting at signup. members land on this week near you: all, tonight, weekend, plus a shuffle from shufflr, my 1st place design sprint project.",
        why: 'after 2 events, a "host your own" card shows up there. the nudge lands when it makes sense.',
      },
      {
        title: "search the future first",
        text: "ctrl+k lists upcoming events first, folds past ones away, and suggests communities to follow.",
        why: "following starts empty. search already finds toronto dnd and uw/ux, it just leads with september.",
      },
      {
        title: "go outside reels, 3 a week",
        text: "i already film chess, soccer and climbing with strangers. 3 a week on my account, each one tags the wygo community and ends on its next event.",
        why: "the host reposts it, so every reel lands in two audiences.",
      },
    ],
    mockup: {
      src: "/media/for/wygo-home-mock.webp",
      alt: "Lofi wireframe: a signup question asking going or hosting, a members' home listing this week's events with all, tonight and weekend filters, and search showing upcoming events before past ones",
      width: 1440,
      height: 900,
      caption: "lofi mock: a home for going. tap to open full size.",
    },
  },
  ask: {
    goal: "the members' home live by week 2. 50 reels tagging @wygo.world. 1,835 followers to 5,000.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
