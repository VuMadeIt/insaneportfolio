import type { Pitch } from ".";

export const degrees: Pitch = {
  slug: "degrees",
  company: "Degrees",
  url: "https://trydegrees.com",
  title: "how would i get more of your graph onto degrees?",
  goal: "your line: one bar. everyone you know.",
  proof: {
    headline: "i build the app part, and i film nights out.",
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
    sentence: 'if no friend has a code, there\'s no way in. "get on the list" is a download button.',
    evidence: [
      'trydegrees.com/company: "get on the list" links to #join, which is "download degrees" and an app store button. no form',
      'app store: "get a code from a friend, every member can bring five people"',
      "the app store still says the bar drops friday at 7pm. your site says thursday at noon",
    ],
    media: {
      src: "/media/for/degrees-home.webp",
      alt: "The trydegrees.com homepage with a download button",
      width: 1000,
      height: 703,
      caption: "trydegrees.com, nov 28",
    },
  },
  plan: {
    name: "the friday recap",
    intro: "every friday night is proof. it should bring in the people one degree out.",
    steps: [
      {
        title: "a real list",
        text: "get on the list takes a phone number. when someone in your contacts joins, you're the first person they can invite.",
        why: "someone who wants in is your best lead. right now they leave.",
      },
      {
        title: "the recap card",
        text: "saturday morning: \"14 of your people at beckett's\". one tap to post it as a story, with an invite link for whoever's missing.",
        why: "the people who see it are already friends of friends. that's your whole graph.",
      },
      {
        title: "every friday in nyc, on camera",
        text: "summer 2027: i film the reveal, the walk in and who i meet, and post it tagging @degrees.nyc.",
        why: '"i didn\'t plan this and half the bar knew me" is the reel.',
      },
    ],
  },
  ask: {
    goal: "the list and recap cards live by week 6. 16 fridays filmed. more invites sent.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
