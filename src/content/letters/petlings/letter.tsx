import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Farm } from "./Farm";
import { Postcard } from "./Postcard";
import { Riddle } from "./Riddle";

export const audit: Audit = {
  slug: "petlings",
  company: "Petlings",
  title: "three things i'd try in petlings",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i was a product designer at digital extremes, on
        warframe. i&apos;d like to be your product design or design engineering intern in summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your guide, your update notes, your store
        screenshots and your app reviews. none of it&apos;s from playing, so the feel of the farm is the part
        i&apos;d most want to be corrected on.
      </p>
    </>
  ),
  findings: [
    {
      title: "on a packed farm, let the wrong pets sleep",
      today: (
        <>
          a player going for a high tier pet sometimes can&apos;t pick out the right animal when the
          farm&apos;s full, and merges by accident (us, december 13). another asked for a sleep mode, so pens
          don&apos;t all run around while they&apos;re merging (us, october 26). you&apos;ve written back to
          both.
        </>
      ),
      change:
        "pick the pet you're going for. everything that can't lead there falls asleep, and the right match lights up when you hold one. one undo for the times it still goes wrong.",
      risk: "surprise merges are half the fun. so sleep is off until someone sets a goal, and it ends when they get there.",
      measure: "undos per hundred merges, with a goal set against without.",
      mock: <Farm />,
    },
    {
      title: "new places should knock",
      today: (
        <>
          <A href="https://playpetlings.com/updates/">november&apos;s update</A> added the space farm and the
          dungeon. one player loved the farm and the sea, found space and the arena a bit much, and stopped
          playing and paying (us, december 8). another has finished all 500 stages and wants more (us, october
          30). both are right.
        </>
      ),
      change:
        "send a postcard when a new place opens. open it and it joins your farm. leave it, and nothing on the farm changes.",
      risk: "fewer people see the thing you just built. so the postcard shows a pet you can only get there.",
      measure:
        "players from before the update who are still around two weeks after it, postcard against button.",
      mock: <Postcard />,
    },
    {
      title: "share the pet, hide the recipe",
      today: (
        <>
          the new discovery card has a share button right next to continue. a picture of a pet is cute once.
          with <A href="https://playpetlings.com/guides/merge-and-battle/">more than 2,800 recipes</A>, how
          you made it is the part a friend would want to know.
        </>
      ),
      change:
        "send a riddle: here's a tiger, how did i make it? they guess in the browser, and you both get an egg if they're right.",
      risk: "recipes are on the wiki, so people can look it up. that's fine, they've still opened the game.",
      measure: "installs per riddle opened, against installs per picture opened.",
      mock: <Riddle />,
    },
  ],
  smaller: [
    "a player at stage 500 said replaying it barely pays (us, october 30). show what a run will pay before they start, so it doesn't feel like a letdown after.",
    "one artist quit over art they took to be ai (us, december 16). the reply is kind but doesn't say how the pets are made. if people drew them, say so on the store page.",
    "a merge that turns into something new is a five second video. let people save the clip from the discovery card.",
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "my portfolio opens on a newton's cradle with physics i wrote.",
  ],
  work: ["parrot", "shufflr"],
};
