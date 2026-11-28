import type { Pitch } from ".";

export const corner: Pitch = {
  slug: "corner",
  company: "corner",
  url: "https://www.corner.inc",
  title: "how would i turn 123k magazine followers into corner maps?",
  goal: "your line: one recommendation from a trusted friend is worth 1,000 reviews.",
  proof: {
    headline: "i build the app part, and i film.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs. you grew up in your mom's restaurant, so you get it",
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
    sentence: "123k people follow your magazine. the top list on your homepage has 1,123 views and 4 saves.",
    evidence: [
      'every post ends with "share this post to corner and add these to your map" @wherethefuckdowego, nov 18',
      "@wherethefuckdowego: 123k followers. @thecornerapp: 43k",
      "1,030 app store ratings in the us and canada, next to 350k tastemakers",
    ],
    media: {
      src: "/media/for/corner-list.webp",
      alt: "A corner.inc list page showing 1,123 views and 4 saves",
      width: 1280,
      height: 900,
      caption: "corner.inc/list, nyc vintage, nov 28",
    },
  },
  plan: {
    name: "the post is the list",
    intro: "the magazine already picks the spots. one tap should put them on your map.",
    steps: [
      {
        title: "every post has its list",
        text: "each carousel ships with its own corner list and a save all button, so nobody has to go through the share sheet.",
        why: "people who liked the post are one tap from your map.",
      },
      {
        title: "web lists that save",
        text: "tap save on corner.inc, sign up, and the list is already on your map when the app opens.",
        why: "1,123 views should be more than 4 saves.",
      },
      {
        title: "toronto lists irl, 3 reels a week",
        text: "i go do a corner list on camera, spot by spot, from your 149 toronto guides, tagging the magazine.",
        why: "the list is the script, the night out is the reel.",
      },
    ],
  },
  ask: {
    goal: "save all live by week 6. 48 reels. web list saves up 10x.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
