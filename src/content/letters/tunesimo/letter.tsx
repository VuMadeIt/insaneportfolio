import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Widget } from "./Widget";

const played = [
  { song: "Honey", by: "Samia", when: "8:12 PM", full: true },
  { song: "Borderline", by: "Tame Impala", when: "8:11 PM", full: false },
  { song: "Her Loss", by: "Drake, 21 Savage", when: "8:11 PM", full: false },
  { song: "Lovely", by: "Billie Eilish", when: "8:07 PM", full: true },
];

export const audit: Audit = {
  slug: "tunesimo",
  company: "Tunesimo",
  title: "three things i'd fix first in tunesimo",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;d like to be your product design or
        design engineering intern in san francisco, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id1638906106">app store page</A>, your help pages and the 177
        written reviews since november (us, uk and canada). more than half mention airbuds or the new name.
        you&apos;ve read enough of those, so this is about what else is in there.
      </p>
    </>
  ),
  findings: [
    {
      title: "the widget gives friends' space to promos",
      today: (
        <>
          &quot;the majority of the time the widget just shows &lsquo;tap to see daily round up&rsquo; or your
          music mascot&quot; (dec 11). another says the same two days later. your{" "}
          <A href="https://help.tunesimo.com/en/articles/3-widget-is-not-displaying-what-s-currently-playing">
            help page
          </A>{" "}
          says ios refreshes it about every 15 minutes, so one promo holds the home screen for a while.
        </>
      ),
      change:
        "one rule: if any friend played something today, a friend gets the widget. recaps become a small tag on their song. and it says how old the song is, so an old one doesn't look broken.",
      risk: "fewer taps on the recap. if recaps are what sells premium, that could cost money before it pays back. try it with new users first.",
      measure:
        "how many people still have the widget on their home screen after 30 days, next to recap opens.",
      mock: <Widget />,
    },
    {
      title: "inviting a friend means explaining the name",
      today: (
        <>
          the name isn&apos;t my call. the awkward part is having to say it: people don&apos;t know how to ask
          a friend to join. and someone who came back after the change found their account gone (nov 5).
        </>
      ),
      change:
        "make the invite a song. you send what you're playing, it plays in the text, and the app only comes up after. for anyone who had airbuds, say so on the first screen and look for their old account.",
      risk: "a friend can hear the song and never install. that's fine if the second song they get sent is the one that asks.",
      measure: "installs per invite sent, and how many old accounts get found in the first session.",
      mock: (
        <>
          <Screen label="the invite, in a text">
            <div className="ml-6 flex flex-col gap-3 rounded-[24px] bg-[#f1f1f1] p-3">
              <Photo label="cover" className="h-28" />
              <div>
                <b>Honey, Samia</b>
                <Small>Maya is playing this right now</Small>
              </div>
              <Mock>Play 30 seconds</Mock>
            </div>
            <p className="ml-auto rounded-[14px] bg-[#111] px-3 py-2 text-white">ok this one is so you</p>
            <Small>After it plays: &ldquo;See what Maya plays next&rdquo;</Small>
          </Screen>
          <Screen label="first screen, if they had airbuds">
            <div>
              <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                Airbuds is called Tunesimo now
              </p>
              <Small>Same friends, same history.</Small>
            </div>
            <div>
              <Row>
                <span>
                  maya.k
                  <Small>14 friends, joined 2023</Small>
                </span>
                <span className="font-bold">That&apos;s me</span>
              </Row>
            </div>
            <Mock quiet>I&apos;m new here</Mock>
          </Screen>
        </>
      ),
    },
    {
      title: "a skip looks the same as a favourite",
      today: (
        <>
          &quot;there&apos;s no way to tell if someone has actually listened to any of the listed songs&quot;
          (nov 25). three more reviews say their own counts are wrong, and one adds there&apos;s no way to
          report it.
        </>
      ),
      change:
        'show songs that got played through, and fold the rest into one line. put a "that\'s wrong" on your own numbers, so a bad count is a tap and not a 1 star review.',
      risk: "music services mostly don't tell you about skips, so this is a guess from the time between songs. it'll be wrong sometimes, so it says \"skipped around\" and never names what you skipped.",
      measure:
        "reactions per friend's day opened. if the list is more honest, more of it should be worth reacting to.",
      mock: (
        <>
          <Screen label="every play counts the same">
            <p className="text-[17px] font-bold">Theo, today</p>
            <div>
              {played.map((p) => (
                <Row key={p.song}>
                  <span>
                    {p.song}
                    <Small>{p.by}</Small>
                  </span>
                  <Small>{p.when}</Small>
                </Row>
              ))}
            </div>
          </Screen>
          <Screen label="proposed">
            <p className="text-[17px] font-bold">Theo, today</p>
            <div>
              {played
                .filter((p) => p.full)
                .map((p) => (
                  <Row key={p.song}>
                    <span>
                      {p.song}
                      <Small>{p.by}</Small>
                    </span>
                    <Small>{p.song === "Honey" ? "3 times" : "all of it"}</Small>
                  </Row>
                ))}
              <Row>
                <span className="text-[#5c5c5c]">Skipped around, 8:11 PM</span>
              </Row>
            </div>
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              <b>Your week: 156 minutes</b>
              <Small>Apple Music, synced 2 hours ago</Small>
              <span className="mt-1 block underline underline-offset-4">That&apos;s wrong</span>
            </div>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "you have to open each notification to see which song a friend reacted to (nov 23). put the cover back next to it.",
    "someone turned off all notifications because there were too many promos (dec 11). let people keep friends and drop the rest.",
    "your store page lists youtube music, and two november reviews are still begging for it. it may be hard to find in setup.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production. it stars a mascot, so i have nothing against mascots.",
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "sweaterify"],
};
