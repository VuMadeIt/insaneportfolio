import { A } from "@/components/letter/Letter";
import type { Audit } from "@/content/letters";
import { Bill } from "./Bill";
import { Handoff } from "./Handoff";
import { Tank } from "./Tank";

export const audit: Audit = {
  slug: "gofundme",
  company: "GoFundMe",
  title: "three ways to make asking easier",
  intro: (
    <>
      <p>
        i&apos;m lucas, a systems design student at waterloo. i&apos;ve applied for your{" "}
        <A href="https://job-boards.greenhouse.io/gofundme/jobs/8380503">2027 product design internship</A>.
        the post says you want to make it easier to ask for help, so this is about that.
      </p>
      <p className="text-muted">
        this is an outside view, on december 27: your public pages and guides, your march post about the
        fundraising coach, and your app reviews. organizer screens and the help center aren&apos;t covered, so
        some of this may already exist.
      </p>
    </>
  ),
  findings: [
    {
      title: "let someone else do the asking",
      today: (
        <>
          <A href="https://www.gofundme.com/c/newsroom/gofundme-introduces-smart-fundraising-coach">
            your coach
          </A>{" "}
          helps people write a better ask, and reminds them to share it. but one reviewer trying to keep their
          apartment wrote that &quot;begging is not my thing&quot; (us, august 2023). a parent whose son had
          cancer said they were ashamed to be asking (us, november 2021). a better message doesn&apos;t fix
          that.
        </>
      ),
      change:
        "let them hand it to one friend. they pick what the friend can mention, the friend gets the link and a message, and the person who needs help hears back once a day.",
      risk: "a friend could say too much, or stop. so private things stay marked private, and if nothing's gone out in two days, it suggests someone else.",
      measure: "fundraisers with a first donation in 24 hours, handed off against not.",
      mock: <Handoff />,
    },
    {
      title: "show when the money lands, next to when it's due",
      today: (
        <>
          one reviewer found out a transfer takes 2 to 5 business days after they&apos;d raised the money, and
          the bill came due first (us, september 2021). your{" "}
          <A href="https://www.gofundme.com/c/how-it-works">how it works page</A> covers bank transfers and
          doesn&apos;t say how long they take.
        </>
      ),
      change:
        "ask what it's for and when it's due. then work backwards and give one date: start the transfer by thursday.",
      risk: "banks are late sometimes. so it always counts the slowest case, and says that it did.",
      measure:
        "transfers that land before the date people gave, and support messages asking where the money is.",
      mock: <Bill />,
    },
    {
      title: "make $35 feel like enough",
      today: (
        <>
          your <A href="https://www.gofundme.com/c/blog/fundraising-tips-for-sharing">fundraising guide</A>{" "}
          has a great example: $35 is one tank of gas for the drives to the hospital. it&apos;s advice for the
          organizer to write into their story. what a donor sees first is one big number out of a bigger one.
        </>
      ),
      change:
        "put two or three small needs under the total, each with a price. giving $35 fills in a tank of gas.",
      risk: "it can turn a family into a shopping list. so it's optional, three at most, and it's clear the money can go wherever it's needed.",
      measure: "people who open a fundraiser and give under $50.",
      mock: <Tank />,
    },
  ],
  smaller: [
    "an organizer who got locked out gave up for about a week (us, september 2021). when a reset fails twice on a live fundraiser, offer a call.",
    "your how it works page says to keep sharing every day. for someone in a hospital, say what the least they can do is.",
    "one canadian reviewer couldn't tell which thank-you notes had gone out (december 2018). if that's still true, a tick by each name would do it.",
  ],
  me: [
    "parrot (yc f25), summer 2026: designed and built their onboarding, and shipped it to production.",
    "passion nails: my mom's salon. i made the booking site and the staff app.",
    "hack canada: a design system with 30+ pieces. i'd like to learn how heart works.",
  ],
  work: ["passion-nails", "parrot"],
};
