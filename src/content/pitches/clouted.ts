import type { Pitch } from ".";

export const clouted: Pitch = {
  slug: "clouted",
  company: "Clouted",
  url: "https://clouted.com",
  title: "how would i get a new clipper to their first clouted payout?",
  goal: "your line: earn for every view generated.",
  proof: {
    headline: "i build the app part, and i'm on camera.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i film reels of me playing chess, soccer and climbing with strangers",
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
      "i signed up as a clipper. the tutorial's example pays $3,000 per 1m views. every live campaign pays $750 to $1,000.",
    evidence: [
      "campus drivers has 506 sample clips. none show their views or what they earned",
      'makeclout.com says clippers "typically earn $1,000 to $5,000" a month. at $0.75 per 1k, $1,000 is 1.33m views',
      "your illenium case study: 30m views from about 1,000 clips. 30k views a clip is $22.50 on today's board",
    ],
    media: {
      src: "/media/for/clouted-tutorial.webp",
      alt: "Clouted's tutorial showing an Illenium campaign at $3000 per 1M views, above the live board at $0.75 per 1K",
      width: 786,
      height: 867,
      caption: "the tutorial vs the live board, nov 29",
    },
  },
  plan: {
    name: "show what worked",
    intro: "you already track every view. show clippers that data before they cut, not after.",
    steps: [
      {
        title: "views on every sample clip",
        text: "sort the 506 sample clips by views, and show what each one earned under its hook.",
        why: "clippers copy what they see. show them the hooks that hit, and brands get better clips.",
      },
      {
        title: "a live campaign in the tutorial",
        text: 'swap the $3,000 per 1m example for a live one: "$0.75 per 1k. a 30k view clip earns $22.50."',
        why: "a first payout that matches the promise keeps the clipper for the second.",
      },
      {
        title: "me clipping campus drivers, 3 reels a week",
        text: "i clip live campaigns on camera and post each clip's views and payout on @cloutedhq.",
        why: "real numbers from a real clipper recruit better than $5k a month.",
      },
    ],
    mockup: {
      src: "/media/for/clouted-worked-mock.webp",
      alt: "Lofi mock of Clouted sample clips sorted by views with earnings, and a tutorial using a live campaign rate",
      width: 1440,
      height: 900,
      caption: "lofi mock. the numbers are made up",
    },
  },
  ask: {
    goal: "views on samples by week 4. live tutorial by week 6. 48 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
