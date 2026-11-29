import type { Pitch } from ".";

export const setlog: Pitch = {
  slug: "setlog",
  company: "setlog",
  url: "https://setlog.kr",
  title: "how would i make setlog's horizontal vlogs land on vertical feeds?",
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
      'you told zvc: "whether the horizontal camera will be embraced, all of that needs to be tested." a nov 16 us review asks for vertical logs back',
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
    name: "the reels cut",
    intro: "keep the horizontal camera. make the export native to reels.",
    steps: [
      {
        title: "stack it 2-up",
        text: "export day log gets a reels option: two friends' clips from the same hour, stacked in one 9:16 frame.",
        why: "the camera stays horizontal and still fills a vertical feed. mia saw people got used to watching several clips at once.",
      },
      {
        title: "end on start your own",
        text: "the last frame says made with friends on setlog, start your own. no room link, so the room stays private.",
        why: "no contacts, no growth loop. just credit on a video people already chose to post.",
      },
      {
        title: "i go in and film it, 3 a week",
        text: "day in our life reels with friends and strangers in toronto and nyc, tagging @setlog_app. every week i send you what i saw.",
        why: "you said \"first we go in, and we'll see with our own eyes.\" i'd be those eyes on campus.",
      },
    ],
    mockup: {
      src: "/media/for/setlog-invite-mock.webp",
      alt: "Lofi wireframe: a reels cut option on day log export, two horizontal clips stacked in a vertical frame, and a start your own end card",
      width: 1440,
      height: 900,
      caption: "lofi mock: the reels cut. tap to open full size.",
    },
  },
  ask: {
    goal: "reels cut live by week 6. 48 reels. a weekly note on what the us does with it.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
