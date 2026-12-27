import { Today } from "@/components/letter/Audit";
import { A } from "@/components/letter/Letter";
import { Mock, Photo, Row, Screen, Small } from "@/components/letter/lofi";
import type { Audit } from "@/content/letters";
import { Doors } from "./Doors";
import { Flow } from "./Flow";

export const audit: Audit = {
  slug: "wondering",
  company: "Wondering",
  title: "three things i'd fix first in wondering",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. last summer i built onboarding for a mascot at
        parrot (yc f25). i&apos;d like to be your product design or design engineering intern, summer 2027.
      </p>
      <p className="text-muted">
        this is an outside view, signed out, on december 27: the free preview of lesson one in{" "}
        <A href="https://wondering.app/learn/the-design-of-everyday-things">the design of everyday things</A>,
        and all 19 written app store reviews i could find. 17 of them are 5 stars.
      </p>
    </>
  ),
  findings: [
    {
      title: "you read eight screens before you do anything",
      today: (
        <>
          the lesson is about doors that confuse people. there&apos;s a title, seven pages to read, and a page
          of cards, and the first question is on screen ten. most pages have a check my understanding button,
          but it&apos;s optional and next is bigger.
        </>
      ),
      change:
        "start with the door. three of them, push or pull, no words. the last one lies to you. then the reading is about something that just happened to you, and it can be half as long.",
      risk: "you can't hand make this for every topic. so generate from a few shapes: guess it, sort it, break it, spot the odd one. if none fits, keep the reading.",
      measure: "people who finish lesson one and start lesson two the same day.",
      mock: <Doors />,
    },
    {
      title: "the flowcharts are hard to start",
      today: (
        <>
          a 5 star review says it&apos;s &quot;hard to know where to start from when reading them&quot; (nov
          13). at phone width this one runs under the next button, and the star covers the no.
        </>
      ),
      change:
        "ask the questions one at a time and let people walk through it with a real thing in their hand. show the full chart at the end, when they already know the path they took.",
      risk: 'it hides the overview, and some people think in charts. so keep a "show me all of it" link, and remember if they use it.',
      measure: "time on chart pages, and right answers to the practice questions that come from them.",
      mock: (
        <>
          <Today
            label="today, lesson one at phone width"
            src="/media/for/wondering-flow.webp"
            alt="Wondering lesson page with a flowchart partly covered by the next button"
            width={640}
            height={1313}
          />
          <Flow />
        </>
      ),
    },
    {
      title: "one bad picture and people stop trusting the rest",
      today: (
        <>
          the only 1 star review saw &quot;people with three arms&quot;, then decided the parts they
          hadn&apos;t understood &quot;straight up don&apos;t make sense&quot; (oct 20). i didn&apos;t find a
          way to say so from inside the lesson.
        </>
      ),
      change:
        "hold any picture or line and say what's wrong with it. it gets fixed for the next person, and the person who caught it gets told. shared courses could show who has checked them.",
      risk: "people will report things that are right. so check it against the source first, and when the lesson was right, show them the line it came from. that's a lesson too.",
      measure: "reports per thousand lessons, and how many people come back after making one.",
      mock: (
        <>
          <Screen label="proposed: hold the picture">
            <Photo label="a hand on a door, six fingers" className="h-36" />
            <b>What&apos;s wrong here?</b>
            <div>
              <Row strong>
                <span>The picture is broken</span>
              </Row>
              <Row>
                <span>It doesn&apos;t match the text</span>
              </Row>
              <Row>
                <span>I don&apos;t think this is true</span>
              </Row>
              <Row>
                <span>I just don&apos;t get it</span>
              </Row>
            </div>
            <Mock>Tell us</Mock>
          </Screen>
          <Screen label="the next day">
            <div>
              <Small>The Design of Everyday Things</Small>
              <p className="mt-1 text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
                You were right about the hand
              </p>
            </div>
            <Photo label="the new one, five fingers" className="h-28" />
            <span>1,203 people are taking this course. They&apos;ll all see yours.</span>
            <Mock>Next lesson</Mock>
            <Small>
              &ldquo;I just don&apos;t get it&rdquo; opens the tutor and doesn&apos;t count as a report.
            </Small>
          </Screen>
        </>
      ),
    },
  ],
  smaller: [
    "new courses on explore come in six languages at once. start with the visitor's own, and the filter can bring back the rest.",
    "somebody set the content language to chinese and the course stayed in english (june 18). offer to translate that course right there.",
    "after the lesson, a signed out visitor gets two locked boxes before the practice. do the practice first, then ask them to keep their score.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built onboarding for polly, their mascot in imessage, and shipped it to production.",
    "my portfolio opens on a newton's cradle you can grab. i wrote the physics for it.",
    "digital extremes: product designer on warframe pages that 1.4 million people visited in two weeks.",
  ],
  work: ["parrot", "sweaterify"],
};
