import type { Pitch } from ".";

export const aristotle: Pitch = {
  slug: "aristotle",
  company: "Aristotle",
  url: "https://www.heyaristotle.com",
  title: "how would i let students hear aristotle before they sign up?",
  goal: "your line: the ai tutor you can talk to.",
  proof: {
    headline: "i built onboarding for a character people talk to.",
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
    sentence: "aristotle is a tutor you talk to. a student taps through 10 questions and never hears it.",
    evidence: [
      "i went through try it for free as a student: name, grade, subject, exam nerves, pace, hobbies, and 4 more",
      "then 2 loading screens, then create your account. no voice anywhere before the wall",
      "@hey_aristotle on tiktok: 72 followers. learn out loud, with nobody hearing it",
    ],
    media: {
      src: "/media/for/aristotle-onboard.webp",
      alt: "Aristotle's onboarding: parent or student, a motivation question, an exam nerves question, and the create your account screen",
      width: 1596,
      height: 844,
      caption: "try it for free on a phone, nov 29. the last screen is the account wall",
    },
  },
  plan: {
    name: "hear it first",
    intro: "keep the 10 questions. let aristotle ask them.",
    steps: [
      {
        title: "question 1, out loud",
        text: "aristotle says hi, i'm aristotle, what's your name? the student answers by talking, or taps to type.",
        why: "the first thing they meet is the voice, not a form.",
      },
      {
        title: "same 10 questions, by voice",
        text: "grade, subject and the rest, asked like a tutor would. it hears geometry, proofs and checks math.",
        why: "same data for your plan. and it's already a session.",
      },
      {
        title: "20 seconds of tutoring",
        text: "your plan is ready plays a short sample on the whiteboard in their subject, then the account wall.",
        why: "they sign up for the tutor they just heard.",
      },
    ],
    mockup: {
      src: "/media/for/aristotle-voice-mock.webp",
      alt: "Lofi wireframe: Aristotle asking the first onboarding question out loud, a student answering by voice, and a 20 second whiteboard sample before sign up",
      width: 1440,
      height: 900,
      caption: "lofi mock: hear it first. tap to open full size.",
    },
  },
  ask: {
    goal: "voice onboarding live by week 6. 48 learn out loud reels, me and strangers.",
    deadline: "summer 2027, as your design engineering intern in sf.",
    close: "give me the summer. i'm gonna cook.",
  },
};
