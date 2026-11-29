import type { Pitch } from ".";

export const cosmos: Pitch = {
  slug: "cosmos",
  company: "Cosmos",
  url: "https://www.cosmos.so",
  title: "how would i let cosmos remember why you saved it?",
  goal: "your line: your space for inspiration.",
  proof: {
    headline: "i sweat the small stuff, and i film strangers.",
    points: [
      "my portfolio runs live physics in react three fiber, every detail designed and built in code",
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "i searched autumn interior #8B4513 on cosmos.so. every result was a room in that brown",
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
    sentence: "cosmos keeps the image. the reason you saved it ends up in apple notes.",
    evidence: [
      'app store, nov 5: "the ability to annotate or write notes on your saves". she downloads the image into her notes app instead',
      "help center: notes are their own element, not something on the image",
      "your jan post made saving one tap, no explaining why first. the why needs a place after the save",
    ],
    media: {
      src: "/media/for/cosmos-review.webp",
      alt: "A Nov 5 App Store review asking for notes on saves, with the Cosmos developer response",
      width: 692,
      height: 550,
      caption: "cosmos on the us app store, nov 29",
    },
  },
  plan: {
    name: "pin why",
    intro: "after you save, hold the exact part you saved it for and pin a line.",
    steps: [
      {
        title: "hold the detail",
        text: "press and hold the armrest, the color, the type. a pin drops and you write one line. private unless you share.",
        why: "the save stays one tap. the why is optional and comes after.",
      },
      {
        title: "search your pins",
        text: 'search "green" and it finds your own pins too, next to color and visual search.',
        why: "captions say who made it. pins say why you kept it.",
      },
      {
        title: "i film it, 3 a week",
        text: "why'd you save that? strangers in soho and toronto open cosmos and point at the detail. tagging @cosmos.",
        why: "@cosmos has 575k on instagram and 32.1k on tiktok. the pin is the caption.",
      },
    ],
    mockup: {
      src: "/media/for/cosmos-pin-mock.webp",
      alt: "Lofi wireframe: save an image, hold a detail to drop a pin with a note, then see the pins on the save",
      width: 1440,
      height: 900,
      caption: "lofi mock: pin why. tap to open full size.",
    },
  },
  ask: {
    goal: "pin why live by week 6. 48 reels. every save keeps its why.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
