import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Lid } from "./Lid";
import { Lost } from "./Lost";
import { NotHere } from "./NotHere";

export const audit: Audit = {
  slug: "matic",
  company: "Matic",
  title: "three things i'd try with matic",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i applied for your{" "}
        <A href="https://jobs.ashbyhq.com/MaticRobots/655f8bb2-26f0-4324-acd6-f9c0d0d24f6b">
          product design internship
        </A>{" "}
        on december 25. this is what i&apos;d want to work on.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your site, your{" "}
        <A href="https://support.maticrobots.com/">help center</A>, your store screenshots and your us app
        reviews. none of it&apos;s from using one, so tell me where the real one&apos;s ahead of this.
      </p>
    </>
  ),
  findings: [
    {
      title: "a peek isn't a refill",
      today: (
        <>
          your{" "}
          <A href="https://support.maticrobots.com/how-to-use-and-schedule-sink-summon">
            sink summon article
          </A>{" "}
          warns that opening the lid resets the water level to full, even if you only wanted to check. so the
          person who&apos;s being careful can end up with a dry mop.
        </>
      ),
      change: 'when the lid closes, ask. "did you fill me up?" yes, or just looking.',
      risk: "one more question on every refill gets old. so if it was sent to the sink because it's empty, it assumes yes, and you can still say no.",
      measure: "cleans that run dry within ten minutes of the lid being opened.",
      mock: <Lid />,
    },
    {
      title: '"not here" should work like "clean this"',
      today: (
        <>
          you can point at a mess and say clean this. to keep matic away from something, the{" "}
          <A href="https://support.maticrobots.com/how-to-add-no-go-areas">help article</A> has you open the
          app, edit the map, edit no-go areas, tap a pencil, draw, and save. for a mirror, fine. for
          tonight&apos;s puzzle on the rug, nobody will.
        </>
      ),
      change:
        'point, say "not here", and say for how long. most things on a floor are only there for an evening.',
      risk: "if it gets the spot wrong, it eats the puzzle. so it drives the edge first and shows you what it understood.",
      measure: "no-go areas made per home, and how many were meant to end.",
      mock: <NotHere />,
    },
    {
      title: "let it say why it's lost",
      today: (
        <>
          when a hallway&apos;s walls and floor look alike, matic can lose its place. the{" "}
          <A href="https://support.maticrobots.com/what-to-do-if-matic-gets-stuck-in-hallways">fix</A> is
          lovely and human: put down something distinct, or turn on a light. but it&apos;s in an article, and
          you&apos;re standing next to the robot.
        </>
      ),
      change:
        "say the reason and the one thing that would help, right there. people will do a small favour for something that asks nicely.",
      risk: "a robot that asks for help a lot isn't autonomous. so it tries on its own first, and never asks about the same spot more than twice.",
      measure: "stuck cleans that get finished without a support ticket.",
      mock: <Lost />,
    },
  ],
  smaller: [
    "your team told a reviewer that the pencil's now on by default for spot cleaning. the no-go screenshot still says to tap it first. make both open ready to draw.",
    "two reviews mention the live view: one phone gets hot after five minutes, another's battery drains fast (us, july and sept 2025). after a minute of nobody touching it, drop to a flat map.",
    'someone uses "go here" to send plates and snacks to other rooms (us, july 2025). call it "take this to" and it\'s a feature.',
  ],
  me: [
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "you want someone who prototypes in code. my portfolio opens on a newton's cradle with physics i wrote.",
  ],
  work: ["parrot", "passion-nails"],
};
