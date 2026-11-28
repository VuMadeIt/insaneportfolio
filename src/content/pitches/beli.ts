import type { Pitch } from ".";

export const beli: Pitch = {
  slug: "beli",
  company: "Beli",
  url: "https://beliapp.com",
  title: "how would i make a beli invite worth opening?",
  goal: "your line: help create a world that celebrates individual taste.",
  proof: {
    headline: "i build the app part, and i film.",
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
    sentence:
      "new users have to text 4 friends to get in. the link those friends get is a page with two download buttons.",
    evidence: [
      '"app locked me out unless i sent an sms invite to four contacts" app store review, 2026',
      "a real beliapp.co invite opens to the logo and 2 store buttons. no name, no list, no taste",
      "931k follow @beli_eats on instagram, for the lists",
    ],
    media: {
      src: "/media/for/beli-invite.webp",
      alt: "A Beli invite link opening to a page with only two download buttons",
      width: 390,
      height: 420,
      caption: "beliapp.co invite link, on a phone, nov 28",
    },
  },
  plan: {
    name: "the invite is the list",
    intro: "people join beli for a friend's taste. the invite should show it.",
    steps: [
      {
        title: "your top 5 in the link",
        text: "every invite opens a web page with who sent it and their top 5 ranked spots in your city. download is under the list.",
        why: '"your friend ranked this #1" is a better reason to download than a logo.',
      },
      {
        title: "invite 1, not 4",
        text: "onboarding asks for one friend whose list you want to see, then lets you in. more invites still unlock features later.",
        why: "a forced sms to 4 contacts is the review people leave.",
      },
      {
        title: "ranking toronto on camera, 3 reels a week",
        text: "i go eat with strangers, we rank the spot in beli on the spot, and the reel ends on the list.",
        why: "your lists are the content. i'll bring the people.",
      },
    ],
  },
  ask: {
    goal: "list invites live by week 6. 48 reels. more invites opened.",
    deadline: "summer 2027, 16 weeks, as your design intern.",
    close: "give me 16 weeks. i'm gonna cook.",
  },
};
