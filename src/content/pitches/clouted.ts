import type { Pitch } from ".";

export const clouted: Pitch = {
  slug: "clouted",
  company: "Clouted",
  url: "https://clouted.com",
  title: "how would i get more clippers into clouted?",
  goal: "your line: be everywhere.",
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
    sentence: "clouted.com never links to the clipper app. clippers have to find it on their own.",
    evidence: [
      "home, clipping, careers and contact: 0 links to makeclout.com or app.clouted.com",
      "app.clouted.com opens to a login. you can't see a campaign before you sign up",
      "@cloutedhq on tiktok: 746 followers, for a company with 2b+ impressions",
    ],
    media: {
      src: "/media/for/clouted-login.webp",
      alt: "The Clouted clipper app opening to a sign in screen",
      width: 680,
      height: 760,
      caption: "app.clouted.com, nov 28",
    },
  },
  plan: {
    name: "clip for clouted",
    intro: "every campaign you sell needs clippers. the front door should say so.",
    steps: [
      {
        title: '"clip for us" in the nav',
        text: "one link on clouted.com to makeclout.com, next to book a call.",
        why: "brands and clippers both land on clouted.com first.",
      },
      {
        title: "live campaigns, no login",
        text: "a public board on makeclout.com with each live campaign: the artist, clip length and platform. sign up to join.",
        why: '"clip illenium" is a better reason to sign up than a login screen.',
      },
      {
        title: "me on @cloutedhq, 3 reels a week",
        text: "i join as a clipper, clip a live campaign on camera, and post what it earned.",
        why: '"i got paid to clip a song" is the reel that gets clippers.',
      },
    ],
  },
  ask: {
    goal: "nav link in week 1. campaign board by week 6. 48 reels.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
