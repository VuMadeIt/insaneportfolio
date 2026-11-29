import type { Pitch } from ".";

export const bevyl: Pitch = {
  slug: "bevyl",
  company: "Bevyl",
  url: "https://www.bevyl.ai",
  title: "how would i make a brand's first bevyl cut sell what the brand sells?",
  goal: "your line: real footage converts. ai vibes don't.",
  proof: {
    headline: "i build the app part, and i film.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i film reels of me playing chess, soccer and climbing with strangers. all raw footage",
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
    sentence:
      'i set bevyl up as a nail salon. my first quick cut was a diy tutorial: "why your diy gel manicure keeps lifting after three days."',
    evidence: [
      'its caption: "salon-level extensions right at home. book your next appointment with beauty, a family nail salon in ontario"',
      "onboarding asks 7 questions and fine-tune has 9 settings. none asks what the video should get viewers to do",
      "my company answer became the brand name, word for word, in every caption. that cut used 1 of my 3 trial edits",
    ],
    media: {
      src: "/media/for/bevyl-first-cut.webp",
      alt: "Bevyl's first Quick Cut for a nail salon, titled Stop Rushing Your Nail Prep, with a DIY gel manicure hook",
      width: 1200,
      height: 803,
      caption: "my first quick cut, nov 29",
    },
  },
  plan: {
    name: "sell the visit",
    intro: "the cut was good. it just sold the wrong thing. one question fixes that.",
    steps: [
      {
        title: "ask what the video is for",
        text: "one question before the first cut: book a visit, buy online, follow, or learn how. it saves to the brand kit, and every hook and caption is written to it.",
        why: "a salon that teaches diy loses the booking it asks for in the same caption.",
      },
      {
        title: "check the hook against the goal",
        text: 'before the cut shows, bevelina checks the hook against the goal and the pain point from onboarding. mine was "they can\'t picture which nail art will suit them".',
        why: "you already asked for the pain point. the first cut is where it should pay off.",
      },
      {
        title: "show the name in a caption",
        text: 'when someone answers "company", show it inside a sample caption: "book at beauty nails". one tap to fix it.',
        why: "a name that reads wrong in every caption makes the ai feel like ai.",
      },
    ],
    mockup: {
      src: "/media/for/bevyl-goal-mock.webp",
      alt: "Lofi mock of a goal question before Bevyl's first cut, with a hook check and a brand name preview",
      width: 1440,
      height: 900,
      caption: "lofi mock. the hooks are made up",
    },
  },
  ask: {
    goal: "goal question live by week 4. hook check by week 8.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
