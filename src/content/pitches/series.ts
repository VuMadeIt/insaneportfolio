import type { Pitch } from ".";

export const series: Pitch = {
  slug: "series",
  company: "Series",
  url: "https://series.so",
  title: "how would i get series past the .edu wall?",
  goal: "your line: find your people on imessage.",
  proof: {
    headline: "i've built onboarding that lives in imessage.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, a mascot that lives in imessage, flow design to production",
      "my mom's salon: booking site + staff app, used every day by 4 techs",
      "i film reels of me playing chess, soccer and climbing with strangers",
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
    sentence: "i'm a college student and i can't sign up. my school email ends in .ca.",
    evidence: [
      'series.so, start connecting, l3vu@uwaterloo.ca: "please use a college email ending in .edu."',
      "your privacy policy has a whole section for canadian users",
      "same message for ox.ac.uk, utoronto.ca and unimelb.edu.au",
    ],
    media: {
      src: "/media/for/series-edu.webp",
      alt: "Series sign up rejecting a uwaterloo.ca email",
      width: 1000,
      height: 703,
      caption: "my uwaterloo email on series.so, nov 29",
    },
  },
  plan: {
    name: "every campus",
    intro: "the network is warm intros. the next warm campus shouldn't bounce off a regex.",
    steps: [
      {
        title: "a school list, not .edu",
        text: "check the email against a list of real schools. .ca, .ac.uk, .edu.au. a new school opens when its first 50 students sign up.",
        why: "a waitlist per school is a launch you can post about.",
      },
      {
        title: "waterloo first",
        text: "i run the first canadian campus: the first text, the intro cards, and the posters. then uoft and mcgill.",
        why: "waterloo kids already live in group chats. i'm one of them.",
      },
      {
        title: "series picks who i meet, 3 reels a week",
        text: "i ask series for an intro, then meet the person on camera. chess, soccer, climbing. posted tagging @series.so.",
        why: "your tiktok has 527 followers and its bio link is a 404. an intro that ends in real life is the video.",
      },
    ],
  },
  ask: {
    goal: "canadian schools live by week 4. 48 reels. waterloo, uoft and mcgill on series.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
