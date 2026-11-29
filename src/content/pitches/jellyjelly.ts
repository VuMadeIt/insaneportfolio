import type { Pitch } from ".";

export const jellyjelly: Pitch = {
  slug: "jellyjelly",
  company: "JellyJelly",
  url: "https://jellyjelly.com",
  title: "how would i get new people posting on jelly?",
  goal: "your line: the human social network.",
  proof: {
    headline: "i build the app part, and i meet strangers on camera.",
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
    sentence: "a new app with no friends on it is awkward to post on. your reviews say so.",
    evidence: [
      '"opening a new social app without real-world friends feels awky and stops from posting" app store review, aug 18',
      "iqram's latest jelly, a push-up test on a squash court: 45 views",
      "two cameras at once is built for filming you and the person next to you",
    ],
    media: {
      src: "/media/for/jellyjelly-watch.webp",
      alt: "A JellyJelly video on the web with 45 views",
      width: 390,
      height: 764,
      caption: "jellyjelly.com/iqram, on a phone, nov 28",
    },
  },
  plan: {
    name: "jelly with a stranger",
    intro: "the fastest way to have friends on jelly is to make them on camera.",
    steps: [
      {
        title: '"jelly with" tags',
        text: "after a two-camera jelly, scan the other person's qr code (it's already on every profile) to tag them. it shows up on both profiles.",
        why: "every jelly with someone new is a friend on jelly.",
      },
      {
        title: "join from a tag",
        text: "if they don't have jelly yet, the qr opens the jelly they're in on the web, with get the app under it. their feed starts with you.",
        why: "a new user who opens to a video of themselves has a reason to post back.",
      },
      {
        title: "me and a stranger, 3 a week",
        text: "chess, soccer, climbing. i jelly every stranger i play, unedited, and post the reel tagging @jellyjellyapp.",
        why: "no ai, real people, a little awkward. that's the brand.",
      },
    ],
  },
  ask: {
    goal: "jelly with tags live by week 6. 48 stranger jellies. more first posts.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
