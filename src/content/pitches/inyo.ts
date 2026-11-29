import type { Pitch } from ".";

export const inyo: Pitch = {
  slug: "inyo",
  company: "Inyo",
  url: "https://joininyo.com",
  title: "how would i get every kate applicant into inyo's texts?",
  goal: "your line: a matchmaker in your messages.",
  proof: {
    headline: "i built the onboarding for an imessage character.",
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
    sentence: "inyo lives in imessage. the kate application is a web form with no phone number.",
    evidence: [
      "meet kate asks 10 questions, from mbti to 2 photos. nothing in it lets inyo text you back",
      'your homepage button already opens imessage with "im ready to join inyo!"',
      "the emory show signs you in with your emory email and a 3 digit code from an email",
    ],
    media: {
      src: "/media/for/inyo-form.webp",
      alt: "Inyo's Meet Kate application: name, age, height, ethnicity, job, MBTI, Instagram, two photos, a fun fact and why you fit",
      width: 792,
      height: 725,
      caption: "the meet kate application on joininyo.com/pitch, nov 29",
    },
  },
  plan: {
    name: "apply by text",
    intro: "kate is the hook. the thread is the product. connect them.",
    steps: [
      {
        title: "kate's button texts inyo",
        text: "i'm interested opens imessage with i'm here for kate, like your homepage button does.",
        why: "applicants land in the thread where inyo lives.",
      },
      {
        title: "the 10 questions, as a chat",
        text: "inyo asks them one at a time, photos as attachments. kate still reads every answer.",
        why: "same answers for kate. now inyo knows them too.",
      },
      {
        title: "not picked, still matched",
        text: "everyone kate passes on gets their first inyo intro that week.",
        why: "one kate, hundreds of applicants. every one becomes a member.",
      },
    ],
    mockup: {
      src: "/media/for/inyo-text-mock.webp",
      alt: "Lofi wireframe: Kate's page with a text inyo button, Inyo asking the application questions in iMessage, and a match for an applicant Kate passed on",
      width: 1440,
      height: 900,
      caption: "lofi mock: apply by text. tap to open full size.",
    },
  },
  ask: {
    goal: "kate by text live by week 3. 48 reels casting the next kate in nyc and toronto.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
