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
    sentence: "tempo.new tells 3 different stories. someone who gets the link can't tell what tempo is.",
    evidence: [
      'the browser tab: "the ide for the whole team"',
      'the link preview: "ai software factory for product teams"',
      'the page itself: "design with code"',
    ],
    media: {
      src: "/media/for/tempo-home.webp",
      alt: "The tempo.new home page: design with code",
      width: 1440,
      height: 900,
      caption: "tempo.new, nov 28. the hero is the right story.",
    },
  },
  plan: {
    name: "one story: design with code",
    intro: "the hero already won. everything else should match it.",
    steps: [
      {
        title: "one line everywhere, in week 1",
        text: "title, link preview, og image and the yc page all say design with code.",
        why: "a shared link is most people's first look at tempo.",
      },
      {
        title: "built in tempo, weekly",
        text: "every week i rebuild a ui people know in tempo, by hand, and post the 30 second recording.",
        why: 'it proves your best line: "control every pixel by hand (not with ai), because sometimes taste is hard to prompt."',
      },
      {
        title: "the design engineer starter",
        text: "a public repo and guide that takes a real react site from figma habits to tempo.",
        why: "for the new grad designers you're already hiring.",
      },
    ],
  },
  ask: {
    goal: "positioning fixed in week 1. 16 built in tempo videos, 1 a week. 1 starter kit.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
