import type { Pitch } from ".";

export const phia: Pitch = {
  slug: "phia",
  company: "Phia",
  url: "https://phia.com",
  title: "how would i get phia's best moment out of safari and into the feed?",
  goal: "your line: never overpay again.",
  proof: {
    headline: "i build onboarding, and i film strangers.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "i film reels of me playing chess, soccer and climbing with strangers",
      "i searched aritzia super puff on phia.com: 4 listings from $72 to $150",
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
    sentence: "the price reveal is the best part of phia. it happens alone in safari.",
    evidence: [
      'app store: "should i buy this?" is a tap on one item, inside safari',
      "@phiaco has 296k followers on instagram. @phia on tiktok has 11.9k",
      "app store: the app already finds outfits in your camera roll and brings the pieces into your closet",
    ],
    media: {
      src: "/media/for/phia-search.webp",
      alt: "Phia search results for Aritzia Super Puff, resale listings from $72 to $150",
      width: 1280,
      height: 860,
      caption: "phia.com search, nov 29",
    },
  },
  plan: {
    name: "price my fit",
    intro: "point lens at a whole outfit. phia prices every piece and makes a card worth posting.",
    steps: [
      {
        title: "price my fit",
        text: "lens splits the outfit into pieces, the way closet sync already does, and prices each one new and resale, with a total.",
        why: "350m items and resale prices are already there. this adds them up.",
      },
      {
        title: "the fit card",
        text: '"this fit: $774 new, $331 on resale." one tap to tiktok or stories, ending on join.phia.com.',
        why: "the number is the hook. it's why how much is your outfit videos work.",
      },
      {
        title: "i film it, 3 a week",
        text: "how much is your fit, according to phia. street interviews in toronto and nyc, tagging @phia.",
        why: "your tiktok has 11.9k. a stranger's fit priced on camera is the video.",
      },
    ],
    mockup: {
      src: "/media/for/phia-fit-mock.webp",
      alt: "Lofi wireframe: Phia Lens on a whole outfit, each piece priced new and resale, and a shareable fit card",
      width: 1440,
      height: 900,
      caption: "lofi mock: price my fit and the fit card. tap to open full size.",
    },
  },
  ask: {
    goal: "price my fit live by week 6. 48 reels. every fit has a number.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
