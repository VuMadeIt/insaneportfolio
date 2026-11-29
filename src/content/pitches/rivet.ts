import type { Pitch } from ".";

export const rivet: Pitch = {
  slug: "rivet",
  company: "Rivet",
  url: "https://www.rivetdating.com",
  title: "how would i make rivet feel like real people again?",
  goal: "your line: real people help each other find love.",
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
    sentence:
      "half your us reviews since september bring up ai. your store page says 100% verified profiles.",
    evidence: [
      "11 of 22 us app store reviews since sep 1 mention ai, most about the couple images",
      'nov 19: "the app shows you an ai image of the couple together. honestly it felt creepy"',
      'sep 16: "most of the accounts look super fake and ai generated." the ai makes real people look fake',
    ],
    media: {
      src: "/media/for/rivet-store.webp",
      alt: "Rivet App Store screenshots: Matches, handpicked by community, and 100% verified profiles",
      width: 454,
      height: 480,
      caption: "rivet's app store screenshots, nov 29",
    },
  },
  plan: {
    name: "real first",
    intro: "keep social matching. make every face a real one by default.",
    steps: [
      {
        title: "real pair cards",
        text: "matchers see both daters' real photos side by side, with a real photo badge from your verification.",
        why: "the matcher is judging chemistry. real faces are the signal.",
      },
      {
        title: "ai couple, opt-in",
        text: "the ai you two together image is off unless both daters turn it on, and it's always labeled ai.",
        why: "the people who like it keep it. the reviews asking you to stop get their way.",
      },
      {
        title: "irl matchers, 3 a week",
        text: "would these two go on a date? strangers in nyc and toronto vote on camera, tagging @rivetdating.",
        why: "your tiktok has 28.6k likes on 1,097 followers. real faces travel.",
      },
    ],
    mockup: {
      src: "/media/for/rivet-real-mock.webp",
      alt: "Lofi wireframe: a pair card with two real photos, an opt-in setting for AI couple images, and an IRL matchers reel",
      width: 1440,
      height: 900,
      caption: "lofi mock: real first. tap to open full size.",
    },
  },
  ask: {
    goal: "real pair cards live by week 6. 48 reels. reviews that stop saying ai.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
