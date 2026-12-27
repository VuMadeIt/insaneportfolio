import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Overlap } from "./Overlap";

export const audit: Audit = {
  slug: "mozi",
  company: "Mozi",
  title: "three things i'd fix first in mozi",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i live in toronto, which is already in your app
        store screenshots, and i&apos;d like to be your product design or design engineering intern, summer
        2027.
      </p>
      <p className="text-muted">
        this is an outside view, from your{" "}
        <A href="https://apps.apple.com/us/app/id6482482498">app store page</A> and all 46 written reviews i
        could find (us, uk and canada). 33 of them are 5 stars. the newest one is 1 star, and it&apos;s the
        second thing here.
      </p>
    </>
  ),
  findings: [
    {
      title: "it only works if your friends are already on it",
      today: (
        <>
          &quot;literally only one person on the app after six months&quot; (may 2025). even a 5 star review
          says &quot;not enough of my friends have joined&quot; (sept 2025). now you have a link you can send
          in any chat, and i think that&apos;s the answer. but in your screenshot it mostly tells a friend
          where molly is.
        </>
      ),
      change:
        "let the friend answer with two dates, on the page, without the app. they find out if you overlap right there. ask for an account after that, when they want to hear about the next one.",
      risk: "a link gets forwarded, so a stranger could see your trip. show the city and the dates only, and let people switch a link off.",
      measure: "links that get an answer, and answers that turn into an account by the friend's next trip.",
      mock: (
        <>
          <Overlap />
          <Today
            label="today, from your app store page"
            src="/media/for/mozi-link.webp"
            alt="Mozi web page showing Molly's plans in Miami and Toronto"
            width={640}
            height={1152}
          />
        </>
      ),
    },
    {
      title: "a private app can't surprise people with invites",
      today: (
        <>
          the newest review says it &quot;tricks you into spamming your entire contact list&quot; (apr 2026).
          an older one says you can only add people by sharing all your contacts (mar 2025). i can&apos;t tell
          from outside if that&apos;s still how it works. but privacy is the reason people come.
        </>
      ),
      change:
        'ask for three people, not a contact list. your own listing says "you only need three or four friends". type the names, see the exact text, and send it yourself.',
      risk: 'fewer invites go out, by a lot. but "i\'d be embarrassed to invite people" is in your reviews too, and three from a person beats two hundred from an app.',
      measure:
        "invites that get opened, not invites sent. and people with three friends on mozi by the end of week one.",
      mock: (
        <>
          <Screen label="proposed: no contacts needed">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
              Who would you hate to miss?
            </p>
            <div>
              <Row>
                <span>1. Sam</span>
                <span>London</span>
              </Row>
              <Row>
                <span>2. Priya</span>
                <span>New York</span>
              </Row>
              <Row>
                <span className="text-[#5c5c5c]">3. One more</span>
                <span />
              </Row>
            </div>
            <Mock>Write to Sam</Mock>
            <Small>We don&apos;t need your contacts for this.</Small>
          </Screen>
          <Screen label="the text, before it goes">
            <Small>To Sam, from your own messages</Small>
            <div className="rounded-[14px] bg-[#f1f1f1] p-3">
              i&apos;m in london march 3 to 9. are you around? you can put your dates here: mozi.app/maya
            </div>
            <Mock>Open in Messages</Mock>
            <Mock quiet>Change it</Mock>
            <Small>Nothing is sent until you press send there.</Small>
          </Screen>
        </>
      ),
    },
    {
      title: "nothing to do in a month without a trip",
      today: (
        <>
          the best reviews are about travel: jackson hole, kyoto, london. the others say &quot;occasionally
          useful&quot; and &quot;many are lucky if they can take even 1 vacation a year&quot;. your listing
          talks about a free evening and not knowing who&apos;s around. the app should start there.
        </>
      ),
      change:
        "a plan that's just \"free on thursday\". you pick who sees it, it's gone by friday, and nobody has to have an idea yet.",
      risk: "it feels bad to say you're free and hear nothing. so never show who saw it, and suggest one friend who's also free before suggesting posting to everyone.",
      measure: "people who open mozi in a month where they don't leave their city.",
      mock: (
        <>
          <Screen label="proposed: a plan without a plan">
            <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">I&apos;m free</p>
            <div>
              <Row>
                <span>When</span>
                <span>Thursday, after 6</span>
              </Row>
              <Row>
                <span>Where</span>
                <span>Toronto</span>
              </Row>
              <Row>
                <span>Who sees it</span>
                <span>4 friends</span>
              </Row>
              <Row>
                <span>Disappears</span>
                <span>Friday</span>
              </Row>
            </div>
            <Mock>Let them know</Mock>
          </Screen>
          <Screen label="what a friend gets">
            <div>
              <Small>Wednesday, 7:10 PM</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                You and Maya are both free tomorrow
              </p>
            </div>
            <span>You haven&apos;t seen each other since August.</span>
            <Mock>Dinner?</Mock>
            <Mock quiet>Not this week</Mock>
            <Small>Maya isn&apos;t told if you say no.</Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "one person had to update before opening the app, while roaming (may 2025). let the old version show your plans, even if you can't edit them.",
    "a parent uses it to know when their daughters are visiting (sept 2024). a family page with free weekends would fit them better than trips.",
    'your jobs page still says "we\'re hitting the road in 2025", and the footer says 2024. it makes a busy app look quiet.',
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
    "i film reels with strangers, mostly chess, soccer and climbing. my first youtube video comes out in january.",
  ],
  work: ["parrot", "shufflr"],
};
