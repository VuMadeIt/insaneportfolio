/**
 * Pitch pages at /for/<slug>: six slides for one startup, in the order of Lucas's deck template
 * (their goal, proof he uses it, one problem, a named plan, numbers, the ask). Lowercase on purpose:
 * it is Lucas talking. Every number is public or from his own case studies.
 */

export type Media = { src: string; alt: string; width: number; height: number; caption?: string };

export type Pitch = {
  slug: string;
  company: string;
  url: string;
  title: string;
  goal: string;
  proof: { headline: string; points: string[]; media: Media };
  problem: { sentence: string; evidence: string[]; media: Media };
  plan: { name: string; intro: string; steps: { title: string; text: string; why: string }[] };
  ask: { goal: string; deadline: string; close: string };
};

export const numbers: { value: string; text: string; href: string }[] = [
  { value: "1.4M+", text: "unique visitors in 2 weeks on the warframe pages i redesigned", href: "/work" },
  {
    value: "1,040",
    text: "hours back for my mom: i built her salon's booking site and staff app",
    href: "/work/passion-nails",
  },
  { value: "YC F25", text: "design engineer at parrot, summer 2026", href: "https://parrotapp.com" },
  {
    value: "$1,400",
    text: "2 tracks won at hack the 6ix 2026 with tabi",
    href: "https://devpost.com/software/a-nhsi8g",
  },
  { value: "30+", text: "pieces in hack canada's first design system, for 900 hackers", href: "/work" },
  { value: "$14M+", text: "a year through the maple leaf foods penalty app i pm'd", href: "/work" },
];

export const pitches: Pitch[] = [
  {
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
  },
  {
    slug: "tempo",
    company: "Tempo",
    url: "https://www.tempo.new",
    title: "how would i help tempo go from 3 taglines to the first tool every design engineer opens?",
    goal: "you're building for the design engineering movement. i'm one of those people: i design in code every day.",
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
      sentence:
        "tempo.new tells 3 different stories, so a designer who gets the link can't tell what tempo is.",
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
      intro: "the hero already won. the rest of tempo should catch up.",
      steps: [
        {
          title: "one line everywhere, week 1",
          text: "title, link preview, og image and the yc page all say design with code.",
          why: "a shared link is most designers' first look at tempo.",
        },
        {
          title: "built in tempo, weekly",
          text: "every week i rebuild a ui people know in tempo, by hand, and post the 30 second screen recording on x, instagram and tiktok.",
          why: 'it proves your best line: "control every pixel by hand (not with ai), because sometimes taste is hard to prompt."',
        },
        {
          title: "the design engineer starter",
          text: "a public repo and guide: a real react site, taken from figma habits to tempo, step by step.",
          why: "made for the new grad designers you're already hiring.",
        },
      ],
    },
    ask: {
      goal: "positioning fixed in week 1. 12 built in tempo videos. 1 starter kit.",
      deadline: "summer 2027, 16 weeks, as your design engineer intern.",
      close: "give me 16 weeks. i'm gonna cook.",
    },
  },
];

export const pitchBySlug = (slug: string) => pitches.find((p) => p.slug === slug);
