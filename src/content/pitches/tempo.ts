import type { Pitch } from ".";

export const tempo: Pitch = {
  slug: "tempo",
  company: "Tempo",
  url: "https://www.tempo.new",
  title: "how would i help tempo become the first tool every design engineer opens?",
  goal: "you hired design engineering interns last summer. i want to be one for summer 2027. i design in code every day.",
  proof: {
    headline: "i already design with code.",
    points: [
      "warframe: slot machine and black rain prototyped in react before handoff",
      "my mom's salon: designed and built in code, used every day by 4 techs",
      "lucasvu.work: three.js and a physics engine i wrote",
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
    sentence: "i downloaded tempo. from the browser tab to the app, it told me 6 different things.",
    evidence: [
      'tab: "the ide for the whole team". link preview: "ai software factory for product teams"',
      'hero: "design with code". footer: "the design tool for design engineers"',
      'the app: "design. code. ship. all in one place." the docs: "the ai software factory"',
    ],
    media: {
      src: "/media/for/tempo-stories.webp",
      alt: "The tempo.new hero, design with code, next to the Tempo desktop app's first screen, Design. Code. Ship. All in one place.",
      width: 1600,
      height: 620,
      caption: "tempo.new and the tempo app, nov 29. the hero is the right story.",
    },
  },
  plan: {
    name: "one story: design with code",
    intro: "the hero already won. everything else should match it.",
    steps: [
      {
        title: "one line everywhere, in week 1",
        text: "tab, link preview, docs, app welcome and the yc page all say design with code.",
        why: "a shared link is most people's first look at tempo.",
      },
      {
        title: "ship the designers page",
        text: "your sitemap says /solutions/designers is written but unrouted. i'd finish it in tempo and ship it.",
        why: "the hero talks to designers. right now that url shows the home page.",
      },
      {
        title: "built in tempo, weekly",
        text: "every week i rebuild a ui people know in tempo, by hand, and post the 30 second recording.",
        why: 'it proves your best line: "control every pixel by hand (not with ai), because sometimes taste is hard to prompt."',
      },
    ],
    mockup: {
      src: "/media/for/tempo-one-mock.webp",
      alt: "Lofi wireframe: a link preview before and after, a designers landing page, and a weekly built in tempo video",
      width: 1440,
      height: 900,
      caption: "lofi mock: one story. tap to open full size.",
    },
  },
  ask: {
    goal: "one story by week 1. the designers page by week 3. 16 built in tempo videos, 1 a week.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
