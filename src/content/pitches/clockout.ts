import type { Pitch } from ".";

export const clockout: Pitch = {
  slug: "clockout",
  company: "Clockout",
  url: "https://clockoutapp.com",
  title: "how would i make every clockout night sell the next one?",
  goal: "your line: meet ambitious people in your city.",
  proof: {
    headline: "i build fast, and i film strangers.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "my portfolio runs live physics in react three fiber. vibe coded fast, then every detail tuned by hand",
      "i film reels 3 times a week: me playing chess, soccer and climbing with strangers",
    ],
    media: {
      src: "/media/work/parrot.webp",
      alt: "Polly onboarding at Parrot",
      width: 1920,
      height: 1080,
      caption: "polly onboarding at parrot, designed and built in code",
    },
  },
  problem: {
    sentence: "116k follow clockout on instagram. 2 follow it on tiktok.",
    evidence: [
      "@clockout.app on tiktok has your bio, 2 followers and 0 likes",
      "your newsletter runs event photos that members sent in. your features page stops at the rsvp",
      'an app store review asks for "highlights from meetups, to further drive more engagement and attendance"',
    ],
    media: {
      src: "/media/for/clockout-socials.webp",
      alt: "clockout.app on Instagram with 116K followers, and on TikTok with 2 followers",
      width: 760,
      height: 378,
      caption: "@clockout.app on instagram (top) and tiktok (bottom), nov 29",
    },
  },
  plan: {
    name: "the night after",
    intro: "the morning after an event, clockout hands you the night.",
    steps: [
      {
        title: "a recap",
        text: "who went, the photos, and the people you met, each with a connect button.",
        why: "the review asked for meetup highlights. this is where they live.",
      },
      {
        title: "a story card",
        text: "met 6 people at brunch club, next one sun, dec 6. one tap to instagram stories.",
        why: "your instagram already works. every attendee posts a date for the next one.",
      },
      {
        title: "i film it, 3 a week",
        text: "what do you do? at clockout events in toronto and nyc, on tiktok, tagging @clockout.app.",
        why: "the tiktok has 2 followers. the events are the content.",
      },
    ],
    mockup: {
      src: "/media/for/clockout-after-mock.webp",
      alt: "Lofi wireframe: a morning-after event recap, a story card with the next date, and a club page showing last time",
      width: 1440,
      height: 900,
      caption: "lofi mock: the night after. tap to open full size.",
    },
  },
  ask: {
    goal: "the night after live by week 6. 48 reels. a tiktok that matches your instagram.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
