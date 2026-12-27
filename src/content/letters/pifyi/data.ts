export type Person = {
  handle: string;
  tone: [string, string];
  /** Why they rec the same thing. */
  same: string;
  /** What following them brings to the feed. */
  next: { title: string; text: string };
};

/** Made-up members for the sketch. */
export const things: { name: string; people: Person[] }[] = [
  {
    name: "soup for breakfast",
    people: [
      {
        handle: "marguerite_b",
        tone: ["#e8543f", "#ffd9c9"],
        same: "congee, two eggs, too much white pepper. cereal is for people with no plans",
        next: {
          title: "buying one very good spoon",
          text: "not a set. one. it lives in the drawer by itself and i would run back in for it",
        },
      },
      {
        handle: "deniz",
        tone: ["#2f8f5b", "#d6f3b8"],
        same: "red lentil, lemon, the radio on. my grandma was right about everything",
        next: {
          title: "calling instead of texting",
          text: "ninety seconds, no hello, just the news. my friends hated it for a week",
        },
      },
      {
        handle: "tallboykev",
        tone: ["#7a4bd1", "#ffe06b"],
        same: "leftover pho at 7am before a shift. you will feel like a king",
        next: {
          title: "the back seat of the top deck",
          text: "everyone wants the front. let them have it. the back is warm and nobody talks",
        },
      },
    ],
  },
  {
    name: "disposable cameras",
    people: [
      {
        handle: "ro.santos",
        tone: ["#d8443c", "#ffc93d"],
        same: "bring one to a wedding and hand it to the oldest person there",
        next: {
          title: "writing the date on the back",
          text: "with a pen, on the actual photo. future you has no idea what year that haircut was",
        },
      },
      {
        handle: "junebugg",
        tone: ["#1f7f8c", "#ffd3e1"],
        same: "27 shots means you look up. six come out and they're the six that matter",
        next: {
          title: "a drawer for paper stuff",
          text: "tickets, notes, one receipt from a good night. mine is stuck shut and i respect it",
        },
      },
    ],
  },
  {
    name: "going to the movies alone",
    people: [
      {
        handle: "aisle_c",
        tone: ["#23232b", "#ffb400"],
        same: "tuesday, 4pm, a whole row. nobody asks you what you thought of it",
        next: {
          title: "staying for the credits",
          text: "someone was 'assistant to the horse'. you'd have missed that",
        },
      },
      {
        handle: "nadia.k",
        tone: ["#b3367a", "#cfe8ff"],
        same: "i cried at a cartoon about a boat and then got a pretzel. perfect day",
        next: {
          title: "matinee then a long walk home",
          text: "it has to still be light out. that's the whole trick",
        },
      },
    ],
  },
];
