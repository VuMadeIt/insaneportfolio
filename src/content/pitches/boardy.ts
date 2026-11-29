import type { Pitch } from ".";

export const boardy: Pitch = {
  slug: "boardy",
  company: "Boardy",
  url: "https://www.boardy.ai",
  title: "how would i make every boardy link a door people walk through?",
  goal: "your line: i can introduce you to anyone, try me.",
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
    sentence: "i tapped owen's boardy link. the page never says owen sent me.",
    evidence: [
      "whatsapp.boardy.ai/owen, from his linkedin: a whatsapp qr page. owen's name is only in the prefilled text",
      'andrew on 2.0 (eo, sep 28): imessage was "the whole point of the launch"',
      'boardy.ai/booking: "put your public link in your bio." people will tap it like i tapped owen\'s',
    ],
    media: {
      src: "/media/for/boardy-referral.webp",
      alt: "Boardy referral link opening a WhatsApp QR code page",
      width: 1000,
      height: 703,
      caption: "owen's referral link on desktop, nov 29",
    },
  },
  plan: {
    name: "the door page",
    intro: "every boardy link is someone vouching for you. the page should say so.",
    steps: [
      {
        title: "who sent you",
        text: "the link opens a page with the person who shared it, one line on what boardy did for them, and text boardy on imessage first.",
        why: "a referral you can't see doesn't feel like one.",
      },
      {
        title: "you got in",
        text: 'when the public link lets someone in, both people get a card to post. it ends on "get your own link".',
        why: "the bouncer letting you in is the moment worth sharing.",
      },
      {
        title: "my link in my bio, 3 reels a week",
        text: "my public link goes in my bio. whoever boardy lets in, i meet on camera. chess, soccer, climbing.",
        why: "your tiktok has 6 followers. a stranger boardy let in, met on camera, is the video.",
      },
    ],
    mockup: {
      src: "/media/for/boardy-door-mock.webp",
      alt: "Lofi wireframe: a referral page showing who sent you, and a you got in share card",
      width: 1440,
      height: 900,
      caption: "lofi mock: the door page and the you got in card. tap to open full size.",
    },
  },
  ask: {
    goal: "door page live by week 4. 48 reels. every link says who sent you.",
    deadline: "summer 2027, 16 weeks, as your design engineer intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
