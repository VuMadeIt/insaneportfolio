import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Ask } from "./Ask";
import { Door } from "./Door";
import { Fog } from "./Fog";

export const audit: Audit = {
  slug: "anywhere",
  company: "Anywhere",
  title: "three things i'd fix first in anywhere",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. your map looks like somebody cared how it feels
        to touch. i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: <A href="https://anywhere.place">your site</A>, your store
        page, your launch post, your privacy policy and 11 written app store reviews (10 us, 1 uk). most like
        how the map looks. some of this may already be in the app.
      </p>
    </>
  ),
  findings: [
    {
      title: "does maya know?",
      today: (
        <>
          &quot;tell me when maya leaves work&quot; is on your site and your store page. your policy says an
          ai you connect can read what friends share with you, and what it does with that is up to its
          provider. so maya said yes to a friend, and now an ai can watch her. neither page shows a screen
          where she finds out.
        </>
      ),
      change:
        'ask her. one question, with exactly what each side gets, and an answer that can run out. the ai gets "she left", not her map.',
      risk: "asking every time gets annoying between close friends. so let her say yes to one person for good, and list those in one place she can clear.",
      measure: "people who say yes, and people who are still sharing with that friend a month later.",
      mock: (
        <>
          <Ask />
          <Today
            wide
            label="today, on your site"
            src="/media/for/anywhere-maya.webp"
            alt="Anywhere's site showing a map with an alert that Maya left work"
            width={1200}
            height={764}
          />
        </>
      ),
    },
    {
      title: "nobody can clear all of london",
      today: (
        <>
          the fog is the best reason to open the app when you don&apos;t need a café. but the store page dares
          you to clear all of london, and your site shows a walk through central park worth 119 m. it&apos;s
          also one person walking alone, on a map that&apos;s about friends.
        </>
      ),
      change:
        "make the goal a neighbourhood, and share it. a friend's blocks count for you too, so the last few are a reason to go together.",
      risk: "it shows a friend where you walk. so only blocks inside the neighbourhood you both picked count, with no times, and the ones near home stay foggy for them.",
      measure: "neighbourhoods finished, and walks two friends take on the same day.",
      mock: (
        <>
          <Fog />
          <Screen label="when only a few are left">
            <Small>Kensington Market, with Maya</Small>
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              Three blocks left, 11 minutes
            </p>
            <span>There&apos;s a café you both saved on the way.</span>
            <div>
              <Row>
                <span>Start</span>
                <span>Augusta Ave</span>
              </Row>
              <Row>
                <span>Stop</span>
                <span>the café</span>
              </Row>
              <Row strong>
                <span>Finish</span>
                <span>last block</span>
              </Row>
            </div>
            <Mock>Ask Maya to come</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: "the door asks for a number before there's a map",
      today: (
        <>
          four of the 11 reviews are about this. &quot;i don&apos;t want to give my phone number&quot; (nov
          7). &quot;app shouldn&apos;t require this for use&quot; (nov 10). your replies explain it: the
          number is the login, and it&apos;s how friends find you. that&apos;s a good reason, but people read
          it after they&apos;ve already left.
        </>
      ),
      change:
        "make their own map first, from their photos, with nothing to sign up for. ask for the number when they want to see a friend, and say there what it's for.",
      risk: "some people will stay alone on their map and never add a friend. and a map that only lives on one phone can get lost, so offer the number again as a way to keep it.",
      measure:
        "people who get to a map in the first minute, and how many of them add a number within a week.",
      mock: <Door />,
    },
  ],
  smaller: [
    "your policy says becoming friends can start sharing location. start with the city only, and let people move closer when they want to.",
    "a connected ai can read messages, history and calendar, and send messages. if it isn't there yet, start each one with saved places only and a switch for the rest.",
    "a nov 3 review says only some cities get the special drawings. where a city is still plain, say it's coming and let people ask for theirs.",
  ],
  me: [
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it.",
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "sweaterify"],
};
