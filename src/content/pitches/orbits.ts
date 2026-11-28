import type { Pitch } from ".";

export const orbits: Pitch = {
  slug: "orbits",
  company: "Orbits",
  url: "https://tryorbits.com",
  title: "how would i help orbits get bit into every family group chat?",
  goal: "your line: saves 15+ hours every week. i did that for my mom by hand, 1,040 hours back.",
  proof: {
    headline: "i've built for the group chat before.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i make reels, so i'd film bit fixing real family chaos",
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
    sentence: "414k people watched the launch video. 56 have rated the app.",
    evidence: [
      "launch video on x: 414k views, sep 21",
      "app store: 56 ratings, 4.6 stars",
      '"i wish it was on desktop so i could put it on my computer too!!" app store, sep 8',
    ],
    media: {
      src: "/media/for/orbits-appstore.webp",
      alt: "Orbits on the App Store, 56 ratings",
      width: 1280,
      height: 900,
      caption: "app store, nov 28",
    },
  },
  plan: {
    name: "bit in the chat",
    intro: "every family chat bit joins is full of people who could have orbits.",
    steps: [
      {
        title: "the chat is the invite",
        text: "when bit joins a family chat, everyone in it gets a one-tap link into the shared home.",
        why: "growth that comes from the product doing its job.",
      },
      {
        title: "today, on the web",
        text: "a web version of the today screen you can keep open on a laptop.",
        why: "your users are already asking for it.",
      },
      {
        title: "before / after bit reels",
        text: "real family chaos, then bit sorting it out in the chat. 3 a week.",
        why: "15 seconds sells 15 hours.",
      },
    ],
  },
  ask: {
    goal: "the chat invite live by week 4. web today by week 8. 48 reels. 500 ratings.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
