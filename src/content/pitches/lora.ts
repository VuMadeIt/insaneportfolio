import type { Pitch } from ".";

export const lora: Pitch = {
  slug: "lora",
  company: "Lora",
  url: "https://www.getlora.com",
  title: "how would i turn lora's chart site into new people in orbit?",
  goal: "your line: understand yourself, so you can show up for others.",
  proof: {
    headline: "i build the app part, and i meet strangers on camera.",
    points: [
      "at parrot (yc f25) i built onboarding for polly, flow design to production",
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
    sentence: "you make your whole chart on the web, then get the app opens a plain download page.",
    evidence: [
      "birthchart.getlora.com asks for name, email, birth date, time and city, then draws the full chart",
      "the get the app link only carries utm tags. nothing about the chart you just made",
      '"telling friends to download the app so i can add them to my orbit" app store review, oct 2',
    ],
    media: {
      src: "/media/for/lora-chart.webp",
      alt: "A birth chart on birthchart.getlora.com with a Get Lora on your phone popup",
      width: 1000,
      height: 703,
      caption: "my chart on birthchart.getlora.com, nov 28",
    },
  },
  plan: {
    name: "bring your chart",
    intro: "every chart made on the web should already be a lora account waiting to open.",
    steps: [
      {
        title: "the chart comes with you",
        text: "get the app carries the chart you made. you open lora and it's already there, with your big three on the first screen.",
        why: "the chart they just made is the best reason to open the app.",
      },
      {
        title: '"compare with me" link',
        text: "every web chart gets a link. a friend opens it, makes their chart, and lands in your orbit with your match already done.",
        why: "your reviews say people already beg friends to download it. give them the link.",
      },
      {
        title: "guess the stranger's big three, 3 reels a week",
        text: "chess, soccer, climbing. i guess the person's big three on camera, we check it in lora, and i post it tagging @get_lora.",
        why: "a stranger finding out their chart is the hook. the app is the reveal.",
      },
    ],
  },
  ask: {
    goal: "chart to app live by week 6. 48 reels. more friends in orbit.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
