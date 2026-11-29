"use client";

import { Say } from "./Specimens";
import { type ReactNode, useState } from "react";

/**
 * The Passion Nails docs window's longer pages: principles, UX laws, the site and staff themes
 * row by row, and the salon app's micro-interactions with their real timings from its app.css.
 */
const INK = "#0e0e0e";
const CREAM = "#f4ebdf";
const CARD = "#fbf7f1";
const ALT = "#ece0cf";
const LINE = "#8c7b68";
const ACCENT = "#87133e";
const SOFT = "#f1dcdc";
const MUTED = "#5c5148";
const DISPLAY = "'PN Display', Arial, sans-serif";
const EASE = "ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none";

const H = ({ children }: { children: ReactNode }) => (
  <h4 className="text-[18px] leading-6 font-semibold">{children}</h4>
);
const Muted = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`text-[14px] ${className}`} style={{ color: MUTED }}>
    {children}
  </p>
);

/* ---------- Principles ---------- */

const PRINCIPLES = [
  {
    t: "The hardest user decides",
    lead: "Most of the techs are over 40 and still fairly new to smartphones. If it works for them, it works for everyone.",
    means: [
      "17 px text and nothing you tap under 48 px in the staff app.",
      "Minute buttons say phút, so +5 is never a guess.",
    ],
    test: "Could a tech who has never seen this screen use it in one try?",
  },
  {
    t: "Clear in both languages",
    lead: "Vietnamese is the default in the staff app. Half-translated reads as untranslated.",
    means: [
      "Every label exists in Vietnamese and English.",
      "Staff buttons are in sentence case, because capitals crowd tone marks.",
      "Vietnamese letters always come from the right font cut.",
    ],
    test: "Switch the language. Is anything still in the other one?",
  },
  {
    t: "One thing leads",
    lead: "Every screen has one ink button. Burgundy marks only what's chosen or new.",
    means: [
      "A second action is a ghost button beside it, never a second ink one.",
      "If two things are burgundy, one of them is wrong.",
    ],
    test: "Squint at the screen. Does one thing still stand out?",
  },
  {
    t: "Round means tap",
    lead: "What you read is square. What you tap is round. The shape tells you before you try.",
    means: ["Cards, sheets and notices have square corners.", "Buttons and chips are fully round."],
    test: "Would anyone try to tap this card?",
  },
  {
    t: "Every tap answers",
    lead: "Every tappable thing visibly presses, so a tap always feels registered.",
    means: [
      "Presses shrink in 120 ms. Nothing waits on the server to react.",
      "Motion moves only transform and opacity, so old phones keep up.",
      "Reduce motion turns all of it off.",
    ],
    test: "Tap it with the network off. Did anything move?",
  },
  {
    t: "One system, two apps",
    lead: "The site and the staff app share every colour, font and shape.",
    means: [
      "The staff theme changes three things: text size, target size and letter case.",
      "Every value is a token. No one-off numbers.",
    ],
    test: "Could this screen be rebuilt from these pages alone?",
  },
];

export function Principles() {
  return (
    <ol className="grid gap-8">
      {PRINCIPLES.map((p, i) => (
        <li key={p.t} className="grid gap-2 border-t border-ink/15 pt-6 first:border-t-0 first:pt-0">
          <p className="text-[14px]" style={{ color: ACCENT }}>
            Principle {String(i + 1).padStart(2, "0")}
          </p>
          <h4 className="text-[20px] leading-7 font-bold tracking-tight" style={{ fontFamily: DISPLAY }}>
            {p.t}
          </h4>
          <p className="text-[16px] leading-6">{p.lead}</p>
          <ul className="grid gap-1">
            {p.means.map((m) => (
              <li key={m} className="flex gap-2" style={{ color: MUTED }}>
                <span aria-hidden>-</span>
                {m}
              </li>
            ))}
          </ul>
          <Muted>
            <b className="font-semibold text-ink">The test:</b> {p.test}
          </Muted>
        </li>
      ))}
    </ol>
  );
}

/* ---------- UX laws ---------- */

const pill = "inline-flex items-center justify-center rounded-full whitespace-nowrap";

function FittsDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-6">
      {[
        { h: 36, t: "First build", s: "36 px" },
        { h: 56, t: "Now", s: "56 px" },
      ].map((b) => (
        <div key={b.h} className="grid justify-items-center gap-2">
          <button
            type="button"
            className={`${pill} px-6 text-[16px] font-semibold transition-transform duration-100 active:scale-[0.98] ${EASE}`}
            style={{ height: b.h, background: INK, color: CREAM }}
          >
            Hôm nay
          </button>
          <Muted>
            {b.t} · {b.s}
          </Muted>
        </div>
      ))}
    </div>
  );
}

function HickDemo() {
  const sets = [
    ["Day", "Week", "Customers", "Hours", "More"],
    ["Day", "Customers", "Hours", "More"],
    ["Day", "Customers", "More"],
  ];
  const [k, setK] = useState(0);
  return (
    <div className="grid justify-items-center gap-4">
      <div
        key={k}
        className="pn-rise flex flex-wrap justify-center gap-1 rounded-[24px] p-1"
        style={{ background: ALT }}
      >
        {sets[k]!.map((t, i) => (
          <span
            key={t}
            className={`${pill} h-10 px-4 text-[14px]`}
            style={i === 0 ? { background: CARD, boxShadow: `inset 0 0 0 2px ${INK}` } : { color: MUTED }}
          >
            {t}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setK((k + 1) % sets.length)}
        className={`${pill} h-10 border border-ink px-4 text-[14px] transition-colors duration-200 hover:bg-ink hover:text-[#f4ebdf]`}
      >
        {k < 2 ? `Cut to ${sets[k + 1]!.length} tabs` : "Back to 5"}
      </button>
    </div>
  );
}

function GoalDemo() {
  const [s, setS] = useState(0);
  const steps = ["Services", "Staff", "Time", "Details"];
  return (
    <div className="grid w-full max-w-[320px] gap-4">
      <div className="flex items-center gap-1">
        {steps.map((t, i) => (
          <span
            key={t}
            className="h-1 w-8 rounded-full transition-colors duration-300"
            style={{ background: i <= s ? ACCENT : "#d9cbb8" }}
          />
        ))}
        <span className="ml-auto text-[14px]" style={{ color: MUTED }}>
          Step {s + 1} of 4
        </span>
      </div>
      <p key={s} className="pn-enter text-[24px] leading-8 uppercase" style={{ fontFamily: DISPLAY }}>
        {steps[s]}
      </p>
      <button
        type="button"
        onClick={() => setS((s + 1) % 4)}
        className={`${pill} h-12 px-6 text-[14px] uppercase tracking-[0.04em]`}
        style={{ background: INK, color: CREAM, fontFamily: DISPLAY }}
      >
        {s < 3 ? "Next" : "Start again"}
      </button>
    </div>
  );
}

function RestorffDemo() {
  const [on, setOn] = useState("5:15pm");
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {["4:45pm", "5:00pm", "5:15pm", "5:30pm"].map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={on === t}
          onClick={() => setOn(t)}
          className={`${pill} h-12 min-w-[88px] border-2 px-4 text-[16px] font-semibold tabular-nums transition-colors duration-150 active:scale-95`}
          style={
            on === t
              ? { background: ACCENT, borderColor: ACCENT, color: CREAM }
              : { background: CARD, borderColor: LINE }
          }
        >
          {t}
        </button>
      ))}
    </div>
  );
}

const LAWS: { t: string; rule: string; here: string; demo?: ReactNode; source: string }[] = [
  {
    t: "Fitts's law",
    rule: "Big, close targets are faster to hit.",
    here: "The staff buttons grew to 56 px, and the chips from 40 to 52.",
    demo: <FittsDemo />,
    source: "Paul Fitts, 1954",
  },
  {
    t: "Hick's law",
    rule: "The more choices there are, the longer it takes to pick one.",
    here: "The staff app went from five tabs, to four, to three.",
    demo: <HickDemo />,
    source: "Hick and Hyman, 1952",
  },
  {
    t: "Goal-gradient effect",
    rule: "People speed up as they get closer to a goal.",
    here: "Booking is four steps, and the dots fill in burgundy as you go.",
    demo: <GoalDemo />,
    source: "Clark Hull, 1932",
  },
  {
    t: "Von Restorff effect",
    rule: "The item that looks different is the one people remember.",
    here: "Burgundy marks the one time you picked. Everything else stays cream.",
    demo: <RestorffDemo />,
    source: "Hedwig von Restorff, 1933",
  },
  {
    t: "Doherty threshold",
    rule: "People stay in flow when the system answers in under 400 ms.",
    here: "Every tap presses in 120 ms, before the server has answered.",
    source: "Doherty and Thadani, IBM, 1982",
  },
  {
    t: "Tesler's law",
    rule: "Some complexity can't be removed, only moved.",
    here: "Customers pick Any staff. The app does the math and books whoever has the least chair time.",
    source: "Larry Tesler",
  },
  {
    t: "Peak-end rule",
    rule: "People judge an experience by its best moment and its end.",
    here: "Booking ends on a done screen that says what's booked, and a text that fits in one SMS.",
    source: "Daniel Kahneman",
  },
];

export function Laws() {
  return (
    <div className="grid gap-10">
      {LAWS.filter((l) => l.demo).map((l) => (
        <div key={l.t} className="grid gap-2">
          <H>{l.t}</H>
          <Muted className="text-[16px]">{l.rule}</Muted>
          <div className="mt-2 grid min-h-[160px] place-items-center rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-6">
            {l.demo}
          </div>
          <p>{l.here}</p>
          <Muted>{l.source}</Muted>
        </div>
      ))}
      <div>
        <H>More laws</H>
        <dl className="mt-2">
          {LAWS.filter((l) => !l.demo).map((l) => (
            <div
              key={l.t}
              className="grid gap-1 border-t border-ink/15 py-4 @xl:grid-cols-[192px_1fr] @xl:gap-4"
            >
              <dt>
                <p className="font-semibold">{l.t}</p>
                <Muted>{l.source}</Muted>
              </dt>
              <dd>
                <p>{l.rule}</p>
                <p style={{ color: MUTED }}>{l.here}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ---------- Themes: the site and the staff app, row by row ---------- */

type T = "site" | "staff";
const big = (t: T, site: number, staff: number) => (t === "site" ? site : staff);

function Btn({ t, label, ghost, small }: { t: T; label: string; ghost?: boolean; small?: boolean }) {
  return (
    <span
      className={`${pill} border border-ink`}
      style={{
        height: small ? big(t, 40, 48) : big(t, 48, 56),
        padding: `0 ${small ? 16 : big(t, 20, 28)}px`,
        background: ghost ? "transparent" : INK,
        color: ghost ? INK : CREAM,
        font: t === "site" ? `400 13px/1 ${DISPLAY}` : "600 17px/1 'PN Text', Arial",
        letterSpacing: t === "site" ? "0.04em" : undefined,
        textTransform: t === "site" ? "uppercase" : undefined,
      }}
    >
      {label}
    </span>
  );
}

const TONES: [string, string, string][] = [
  ["Walk-in", ALT, INK],
  ["Booked", "#e3f1e8", "#18794e"],
  ["Needs a new time", "#fdf0d5", "#7a4b00"],
  ["Cancelled", "#fbe4e2", "#b42318"],
];

const ROWS: { name: string; draw: (t: T) => ReactNode }[] = [
  {
    name: "Buttons",
    draw: (t) => (
      <span className="flex flex-wrap gap-2">
        <Btn t={t} label="Confirm booking" />
        <Btn t={t} label="Move" ghost />
        <Btn t={t} label="Small" small />
      </span>
    ),
  },
  {
    name: "Segmented control",
    draw: (t) => (
      <span className="inline-flex rounded-full p-1" style={{ background: ALT }}>
        {["List", "By tech"].map((x, i) => (
          <span
            key={x}
            className={`${pill} font-semibold`}
            style={{
              height: big(t, 40, 46),
              padding: "0 16px",
              fontSize: big(t, 16, 17),
              ...(i === 0 ? { background: CARD, boxShadow: `inset 0 0 0 2px ${INK}` } : { color: MUTED }),
            }}
          >
            {x}
          </span>
        ))}
      </span>
    ),
  },
  {
    name: "Time chips",
    draw: (t) => (
      <span className="flex flex-wrap gap-2">
        {["5:15pm", "5:30pm", "5:45pm"].map((x, i) => (
          <span
            key={x}
            className={`${pill} border-2 font-semibold tabular-nums`}
            style={{
              height: big(t, 48, 52),
              minWidth: 88,
              padding: "0 16px",
              fontSize: big(t, 15, 17),
              ...(i === 0
                ? { background: ACCENT, borderColor: ACCENT, color: CREAM }
                : i === 1
                  ? { background: CARD, borderColor: LINE }
                  : { borderColor: "#d9cbb8", color: "#9a9390", textDecoration: "line-through" }),
            }}
          >
            {x}
          </span>
        ))}
      </span>
    ),
  },
  {
    name: "Service tile",
    draw: (t) => (
      <span
        className="flex w-full items-center gap-4 rounded-[12px] border-2 px-4"
        style={{ minHeight: big(t, 64, 72), borderColor: ACCENT, background: SOFT, fontSize: big(t, 16, 17) }}
      >
        <span className="grid">
          <b className="font-semibold">Manicure with Shellac</b>
          <span style={{ color: MUTED }}>35 min · $35</span>
        </span>
        <span
          aria-hidden
          className="ml-auto grid size-6 place-items-center rounded-full"
          style={{ background: ACCENT }}
        >
          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke={CREAM} strokeWidth="1.8">
            <path d="m2.5 6.2 2.3 2.3 4.7-5" />
          </svg>
        </span>
      </span>
    ),
  },
  {
    name: "Field",
    draw: (t) => (
      <span className="grid w-full gap-2" style={{ fontSize: big(t, 16, 17) }}>
        <b className="font-semibold">Name</b>
        <span
          className="flex items-center rounded-[12px] border-2 px-4"
          style={{ height: big(t, 52, 52), borderColor: LINE, background: CARD }}
        >
          Maria Santos
        </span>
        <span className="text-[14px]" style={{ color: MUTED }}>
          We text your confirmation.
        </span>
      </span>
    ),
  },
  {
    name: "Badges",
    draw: (t) => (
      <span className="flex flex-wrap gap-2">
        {TONES.map(([x, bg, fg]) => (
          <span
            key={x}
            className="px-2 py-1 font-semibold"
            style={{ background: bg, color: fg, fontSize: big(t, 14, 15) }}
          >
            {x}
          </span>
        ))}
      </span>
    ),
  },
  {
    name: "Notices",
    draw: (t) => (
      <span className="grid w-full gap-2" style={{ fontSize: big(t, 16, 17) }}>
        <span className="px-4 py-4" style={{ background: ALT }}>
          Closed on Sundays.
        </span>
        <span className="px-4 py-4" style={{ background: "#fdf0d5", color: "#7a4b00" }}>
          Running late: start and end move together.
        </span>
      </span>
    ),
  },
  {
    name: "Card",
    draw: (t) => (
      <span
        className="grid w-full gap-2 border border-ink bg-[#fbf7f1] p-4"
        style={{ fontSize: big(t, 16, 17) }}
      >
        <b className="font-semibold">Card</b>
        <span style={{ color: MUTED }}>Groups a form or a setting.</span>
      </span>
    ),
  },
];

export function Themes() {
  const head = [
    { t: "Site", d: "Customers. Expanded display type, capitals on buttons." },
    { t: "Staff app", d: "Techs. The same fonts, colours and shapes, at 17 px with bigger targets." },
  ];
  return (
    <div className="grid grid-cols-1 gap-x-8 @2xl:grid-cols-2">
      {head.map((h) => (
        <div key={h.t} className="hidden pb-6 @2xl:block">
          <p className="text-[24px] leading-8" style={{ fontFamily: DISPLAY }}>
            {h.t}
          </p>
          <Muted className="mt-1 text-[16px]">{h.d}</Muted>
        </div>
      ))}
      {ROWS.map((r) => (
        <div key={r.name} className="col-span-full grid grid-cols-subgrid border-t border-ink/15 py-6">
          <Muted className="col-span-full pb-4">{r.name}</Muted>
          {(["site", "staff"] as const).map((t) => (
            <div key={t} className="flex min-w-0 items-center py-2 @2xl:py-0">
              <span className="sr-only">{t === "site" ? "Site" : "Staff app"}: </span>
              <span
                aria-hidden
                className="mr-4 w-12 shrink-0 text-[14px] @2xl:hidden"
                style={{ color: MUTED }}
              >
                {t === "site" ? "Site" : "Staff"}
              </span>
              <span className="flex min-w-0 flex-1">{r.draw(t)}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- Motion: the salon's micro-interactions ---------- */

function Tile({
  name,
  trigger,
  time,
  children,
  replay,
}: {
  name: string;
  trigger: string;
  time: string;
  children: ReactNode;
  replay?: () => void;
}) {
  return (
    <li className="grid content-start gap-2">
      <div className="relative grid min-h-[160px] place-items-center overflow-hidden rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-4">
        {children}
        {replay && (
          <button
            type="button"
            onClick={replay}
            aria-label={`Replay ${name}`}
            className="absolute top-2 right-2 grid size-10 place-items-center rounded-full transition-colors duration-200 hover:bg-ink/5"
          >
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke={MUTED}
              strokeWidth="1.6"
            >
              <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.6h-2.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2 text-[14px]">
        <p className="font-semibold">{name}</p>
        <p style={{ color: MUTED }}>{trigger}</p>
      </div>
      <Muted className="-mt-2 tabular-nums">{time}</Muted>
    </li>
  );
}

const useReplay = () => {
  const [k, setK] = useState(0);
  return [k, () => setK((x) => x + 1)] as const;
};

function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn(!on)}
      className="flex min-h-12 items-center gap-4"
    >
      Any staff
      <span
        className="relative h-7 w-12 rounded-full transition-colors duration-200"
        style={{ background: on ? ACCENT : "#d6d1ce" }}
      >
        <span
          className={`absolute top-[3px] left-[3px] size-[22px] rounded-full bg-[#fbf7f1] shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-transform duration-200 ${EASE}`}
          style={{ transform: on ? "translateX(20px)" : undefined }}
        />
      </span>
    </button>
  );
}

function Choice() {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setOn(!on)}
      className={`flex min-h-16 w-full max-w-[280px] items-center gap-4 rounded-[12px] border-2 px-4 text-left transition-[border-color,background-color,transform] duration-150 active:scale-[0.99] ${EASE}`}
      style={on ? { borderColor: ACCENT, background: SOFT } : { borderColor: LINE, background: CARD }}
    >
      <span className="grid">
        <b className="font-semibold">Pedicure</b>
        <span className="text-[14px]" style={{ color: MUTED }}>
          45 min
        </span>
      </span>
      <span
        className="ml-auto grid size-6 place-items-center rounded-full border-2 transition-colors duration-150"
        style={on ? { background: ACCENT, borderColor: ACCENT } : { borderColor: LINE }}
      >
        {on && (
          <svg
            aria-hidden
            viewBox="0 0 12 12"
            className="size-3"
            fill="none"
            stroke={CREAM}
            strokeWidth="1.8"
          >
            <path d="m2.5 6.2 2.3 2.3 4.7-5" />
          </svg>
        )}
      </span>
    </button>
  );
}

function DayList() {
  const days = {
    Mon: ["10:00am Linh Tran", "11:30am Maria Santos"],
    Tue: ["9:30am Anna Le", "1:00pm Kim Ngo", "3:15pm Joy Park"],
  };
  const [d, setD] = useState<keyof typeof days>("Mon");
  return (
    <div className="grid w-full max-w-[260px] gap-2">
      <div className="flex gap-2">
        {(Object.keys(days) as (keyof typeof days)[]).map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={d === x}
            onClick={() => setD(x)}
            className={`${pill} h-10 border-2 px-4 text-[14px] font-semibold transition-[background-color,color,transform] duration-150 active:scale-95 ${EASE}`}
            style={d === x ? { background: INK, borderColor: INK, color: CREAM } : { borderColor: LINE }}
          >
            <Say en={x} vi={x === "Mon" ? "Thứ 2" : "Thứ 3"} />
          </button>
        ))}
      </div>
      <ul key={d} className="grid gap-1">
        {days[d].map((a, i) => (
          <li
            key={a}
            className="pn-rise border border-ink bg-white px-2 py-1 text-[14px]"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-[280px]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-12 w-full items-center justify-between gap-4 border-b border-ink/15 text-left"
        style={{ fontFamily: DISPLAY }}
      >
        Do you take walk-ins?
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className={`size-4 shrink-0 transition-transform duration-[250ms] ${EASE}`}
          style={{ transform: open ? "rotate(45deg)" : undefined }}
          fill="none"
          stroke={INK}
          strokeWidth="1.6"
        >
          <path d="M8 2v12M2 8h12" />
        </svg>
      </button>
      {open && (
        <p className="pn-rise pt-2 text-[14px]" style={{ color: MUTED, animationDuration: "300ms" }}>
          Yes. The staff app shows who&rsquo;s free.
        </p>
      )}
    </div>
  );
}

export function Motion() {
  const [n, notice] = useReplay();
  const [s, sheet] = useReplay();
  const [c, confirm] = useReplay();
  const press = `${pill} h-12 px-6 font-semibold transition-transform duration-[120ms] ${EASE}`;
  return (
    <div className="grid gap-10">
      <ul className="grid gap-6 @xl:grid-cols-2 @4xl:grid-cols-3">
        <Tile name="Press" trigger="Tap" time="scale 0.98 · 0.95 for chips · 120 ms">
          <span className="flex gap-2">
            <button
              type="button"
              className={`${press} active:scale-[0.98]`}
              style={{ background: INK, color: CREAM }}
            >
              <Say en="Save" vi="Lưu" />
            </button>
            <button
              type="button"
              className={`${press} border-2 active:scale-95`}
              style={{ borderColor: LINE, background: CARD }}
            >
              <Say en="+5 min" vi="+5 phút" />
            </button>
          </span>
        </Tile>
        <Tile name="Button lift" trigger="Hover, site" time="1 px up, ink to burgundy · 180 ms">
          <button
            type="button"
            className={`${pill} h-12 px-6 text-[13px] tracking-[0.04em] uppercase transition-[transform,background-color] duration-[180ms] hover:-translate-y-px hover:bg-[#87133e] active:scale-[0.98] ${EASE}`}
            style={{ background: INK, color: CREAM, fontFamily: DISPLAY }}
          >
            Book now
          </button>
        </Tile>
        <Tile name="Pick a time" trigger="Tap" time="fill and edge · 150 ms">
          <RestorffDemo />
        </Tile>
        <Tile name="Pick a service" trigger="Tap" time="burgundy edge, tick · 150 ms">
          <Choice />
        </Tile>
        <Tile name="Switch" trigger="Tap" time="knob 20 px · 200 ms">
          <Toggle />
        </Tile>
        <Tile name="Day changes" trigger="Tap a day" time="rise 6 px · 250 ms">
          <DayList />
        </Tile>
        <Tile name="Notice" trigger="Appears" time="scale 0.96 and fade · 300 ms" replay={notice}>
          <span
            key={n}
            className="pn-pop w-full max-w-[260px] px-4 py-4"
            style={{ background: "#fdf0d5", color: "#7a4b00" }}
          >
            Running late: start and end move together.
          </span>
        </Tile>
        <Tile name="Sheet" trigger="Open a booking" time="40 px up · 250 ms" replay={sheet}>
          <span
            className="relative h-[136px] w-[200px] overflow-hidden rounded-[16px] border border-ink/15"
            style={{ background: "rgb(17 17 17 / 0.45)" }}
          >
            <span
              key={s}
              className="pn-up absolute inset-x-0 bottom-0 grid gap-2 rounded-t-[16px] p-4"
              style={{ background: CREAM }}
            >
              <b className="text-[14px]">10:00am Linh Tran</b>
              <span className="h-8 rounded-full" style={{ background: INK }} />
            </span>
          </span>
        </Tile>
        <Tile name="Confirm" trigger="Save over a clash" time="scale 0.96 and fade · 200 ms" replay={confirm}>
          <span
            key={c}
            className="pn-pop grid w-[240px] gap-4 rounded-[16px] p-4 shadow-[0_8px_24px_rgb(14_14_14/0.15)]"
            style={{ background: CREAM, animationDuration: "200ms" }}
          >
            <b>June is booked then.</b>
            <span className="flex gap-2">
              <span className={`${pill} h-10 flex-1 border border-ink text-[14px]`}>Back</span>
              <span className={`${pill} h-10 flex-1 text-[14px]`} style={{ background: INK, color: CREAM }}>
                Yes, save
              </span>
            </span>
          </span>
        </Tile>
        <Tile name="Loading times" trigger="Waiting on slots" time="shimmer · 1.2 s loop">
          <span aria-hidden className="grid w-full max-w-[260px] grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="pn-shimmer h-10 rounded-full" />
            ))}
          </span>
        </Tile>
        <Tile name="Link underline" trigger="Hover, site" time="draws in · 250 ms">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-[250ms] hover:bg-[length:100%_2px] ${EASE}`}
          >
            See our prices
          </a>
        </Tile>
        <Tile name="Question opens" trigger="Tap, site" time="plus turns 45°, answer rises · 300 ms">
          <Faq />
        </Tile>
      </ul>
      <div>
        <H>Anatomy of a micro-interaction</H>
        <Muted className="mt-1 text-[16px]">
          From Dan Saffer&rsquo;s model. If you can&rsquo;t name all four, it isn&rsquo;t designed yet.
        </Muted>
        <dl className="mt-4">
          {[
            ["Trigger", "Tapping Save on a walk-in"],
            ["Rules", "Check the tech is free at that time"],
            ["Feedback", "If not, a confirm pops in: Back, or Yes, save"],
            ["Loops and modes", "Next time, who's free shows before you save"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[128px_1fr] gap-4 border-t border-ink/15 py-2">
              <dt style={{ color: MUTED }}>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
