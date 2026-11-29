import type { Pitch } from ".";

export const setlog: Pitch = {
  slug: "setlog",
  company: "setlog",
  url: "https://setlog.kr",
  title: "how would i bring setlog's best format home to the us?",
  goal: "your line: vlog with friends.",
  proof: {
    headline: "i build fast, and i film with friends and strangers.",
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
    sentence: "japan has 77,889 ratings. the us has 548, and your instagram is in korean.",
    evidence: [
      "app store: 548 ratings in the us, 77,889 in japan, 6,634 in korea",
      "@setlog_app has 8,507 followers on instagram and 370 on tiktok, both in korean. i couldn't find an english account",
      "mia on eo: the day in our life format started among asian americans in the us but never broke out there",
    ],
    media: {
      src: "/media/for/setlog-stores.webp",
      alt: "setlog on the US App Store: 548 ratings, Editors' Choice, #98 in Social Networking",
      width: 980,
      height: 105,
      caption: "setlog on the us app store, nov 29",
    },
  },
  plan: {
    name: "the vlog is the invite",
    intro: "the us launch runs on the format you found in korea.",
    steps: [
      {
        title: "the end card",
        text: "people already export the day log and post it to reels. every export ends on a card: join our room, with the names and the link.",
        why: "mia said the format was a pain to coordinate and edit. setlog fixed that. the end card spreads it.",
      },
      {
        title: "english campus crews",
        text: "10 students per campus, starting at waterloo, toronto and nyc, like the korea beta crew.",
        why: "the beta crew worked because students got something for it. same playbook, in english.",
      },
      {
        title: "i film it, 3 a week",
        text: "day in our life reels with my friends and strangers, made in setlog, tagging @setlog_app.",
        why: "mia tested content on instagram before building. i'd do the same for the us.",
      },
    ],
    mockup: {
      src: "/media/for/setlog-invite-mock.webp",
      alt: "Lofi wireframe: a daily setlog vlog, an end card that says join our room, and a campus crew screen",
      width: 1440,
      height: 900,
      caption: "lofi mock: the vlog is the invite. tap to open full size.",
    },
  },
  ask: {
    goal: "end card live by week 6. 48 reels. 10 english campus crews.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
