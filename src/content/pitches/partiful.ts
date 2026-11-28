import type { Pitch } from ".";

export const partiful: Pitch = {
  slug: "partiful",
  company: "Partiful",
  url: "https://partiful.com",
  title: "how would i fill partiful explore in toronto?",
  goal: "your line: cultivate friendships through social events.",
  proof: {
    headline: "i build the app part, and i go to the events.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i film reels of me playing chess, soccer and climbing with strangers in toronto",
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
    sentence: "explore toronto shows 1 event, and it's in waterloo. london shows 26.",
    evidence: [
      'partiful.com/explore/toronto-canada: "trending in toronto", 1 card, a thrift market in waterloo',
      "toronto already runs on partiful: a 1,800 spot picnic, a 450 spot boat party, a trivia night at three dollar bill",
      "london gets live music, trivia and run club filters. toronto doesn't",
    ],
    media: {
      src: "/media/for/partiful-toronto.webp",
      alt: "Partiful explore Toronto showing a single trending event",
      width: 1000,
      height: 621,
      caption: "partiful explore, toronto, nov 28",
    },
  },
  plan: {
    name: "toronto picks",
    intro: "the parties are already on partiful. explore just can't see them.",
    steps: [
      {
        title: "partiful picks toronto",
        text: "a weekly picks list for toronto like nyc has, seeded from public toronto events that already have guests.",
        why: "a 1,800 spot picnic should be the first thing you see.",
      },
      {
        title: "post to explore",
        text: "when a public event in a city with few listings gets its first 10 rsvps, ask the host to put it on explore. one tap.",
        why: "every guest becomes someone who sees the next one.",
      },
      {
        title: "going solo, 3 reels a week",
        text: "i find a toronto event on explore, go alone, meet people, and post it tagging @partiful.",
        why: '"i went to a stranger\'s party" is the reel people send their friends.',
      },
    ],
  },
  ask: {
    goal: "toronto picks live by week 6. 48 reels. explore toronto full.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
