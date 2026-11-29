import type { Pitch } from ".";

export const datedrop: Pitch = {
  slug: "datedrop",
  company: "Date Drop",
  url: "https://www.date-drop.com",
  title: "how would i make tuesday drops something students post?",
  goal: "your line: date without swiping.",
  proof: {
    headline: "i build things people talk about, then film them.",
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
    sentence: "6,322 stanford students joined date drop. @trydatedrop has 588 instagram followers.",
    evidence: [
      "your state of dating posts already turn answers into stories: virginia tech likes sarcasm. they live on a blog",
      "each campus runs its own account: @ucddatedrop 690 followers, @penndatedrop 125",
      "not live at waterloo, uoft, mcgill or ubc yet. i'm at waterloo",
    ],
    media: {
      src: "/media/for/datedrop-proof.webp",
      alt: "Stanford's Date Drop page showing 6,322 students, next to the trydatedrop Instagram profile with 588 followers",
      width: 792,
      height: 844,
      caption: "stanford.trydatedrop.com and @trydatedrop, nov 28",
    },
  },
  plan: {
    name: "the tuesday card",
    intro: "every drop already makes a number worth posting.",
    steps: [
      {
        title: "a story for every drop",
        text: "each tuesday, every campus account gets a 9:16 card: matches tonight, the top value, next drop link.",
        why: "counts only, never people. made from data you already have.",
      },
      {
        title: "waitlist schools too",
        text: "the same card shows a school's waitlist rank, with the share link you already give people.",
        why: "waterloo students post the race, not a form.",
      },
      {
        title: "i film it, 3 a week",
        text: "would you go on a date drop? strangers at waterloo and in toronto, tagging @trydatedrop.",
        why: "the reels point to the card. the card points to sign up.",
      },
    ],
    mockup: {
      src: "/media/for/datedrop-card-mock.webp",
      alt: "Lofi wireframe: a Penn Tuesday drop story card, a Waterloo waitlist rank card, and one template across campus accounts",
      width: 1440,
      height: 900,
      caption: "lofi mock: the tuesday card. tap to open full size.",
    },
  },
  ask: {
    goal: "the tuesday card on every campus account by week 4. 48 reels. waterloo off the waitlist.",
    deadline: "summer 2027, as your design engineering intern in sf.",
    close: "give me the summer. i'm gonna cook.",
  },
};
