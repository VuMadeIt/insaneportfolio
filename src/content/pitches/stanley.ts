import type { Pitch } from ".";

export const stanley: Pitch = {
  slug: "stanley",
  company: "Stanley",
  url: "https://studio.getstanley.ai",
  title: "how would i turn stanley's best posts into reels cut in studio?",
  goal: "your line: you create. he keeps you posting.",
  proof: {
    headline: "i've built for imessage, and i'm in your build in public tracks.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "i was at soon, and i'll be at hackai dec 4 to 6. both run a stan build in public track",
      "i film reels of me playing chess, soccer and climbing with strangers. my clips die in my camera roll too",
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
    sentence: "stanley texts you about your last reel. then it drafts text.",
    evidence: [
      'getstanley.ai/how-it-works: "saw your last reel. the hook was great. want me to draft two more like it?"',
      'the faq: "text posts remain the core of what stanley does." its instagram rituals review a reel or turn it into a threads post. none make one',
      "studio already takes clips from your phone, but only through a qr code in an editor open on a computer. neither site links to the other",
    ],
    media: {
      src: "/media/for/stanley-reel-text.webp",
      alt: "getstanley.ai how it works: Stanley in iMessage saying saw your last reel, want me to draft two more like it",
      width: 1280,
      height: 600,
      caption: "getstanley.ai/how-it-works, nov 29",
    },
  },
  plan: {
    name: "your best post, as a reel",
    intro: "stanley knows which posts work. studio can cut the video. one text joins them.",
    steps: [
      {
        title: "the upload link, by text",
        text: "stanley texts a phone upload link for a new studio project, so clips go from the camera roll to studio with no computer open and no qr code.",
        why: "the clips are on the phone, and so is stanley.",
      },
      {
        title: "your best post, as a reel",
        text: "when a post beats your average, stanley sends a 30 second script. you film 2 takes, studio cuts them, and the cut comes back in the thread to post.",
        why: "reels to threads, in reverse. stanley already knows what performs.",
      },
      {
        title: "build in public reels, 3 a week",
        text: "i film my builds and my chess, soccer and climbing reels, all cut in studio, tagging @stanleybystan.",
        why: "you sponsor build in public. i'll be the proof it works.",
      },
    ],
    mockup: {
      src: "/media/for/stanley-reel-mock.webp",
      alt: "Lofi wireframe: today Stanley in iMessage drafts text and Studio is a separate site with a QR code, next to a thread where Stanley offers to turn a top post into a reel, sends a phone upload link and returns a finished 28 second cut to post",
      width: 1440,
      height: 900,
      caption: "lofi mock: your best post, as a reel. tap to open full size.",
    },
  },
  ask: {
    goal: "the upload link by week 2. post to reel by week 8. 48 reels cut in studio.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
