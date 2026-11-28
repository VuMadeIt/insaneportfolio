"use client";

import type { ReactNode } from "react";
import { Say } from "./Specimens";

/** The Passion Nails docs pages that follow Hack Canada's: start here, principles, foundations, patterns. */
const INK = "#0e0e0e";
const CARD = "#fbf7f1";
const ALT = "#ece0cf";
const LINE = "#8c7b68";
const ACCENT = "#87133e";
const MUTED = "#5c5148";

const H = ({ children }: { children: ReactNode }) => (
  <h4 className="mt-12 text-[20px] leading-7 font-bold tracking-tight first:mt-0">{children}</h4>
);
const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-2 max-w-[40em] text-[16px] leading-6" style={{ color: MUTED }}>
    {children}
  </p>
);
const Box = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-6 ${className}`}>{children}</div>
);

function Rows({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-[16px] border border-ink/15">
      <table className="w-full text-left text-[14px] leading-6">
        <thead style={{ color: MUTED }}>
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-2 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-ink/10">
              {r.map((c, k) => (
                <td key={k} className={`px-4 py-2 align-top ${k === 0 ? "font-semibold" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GettingStarted({ go }: { go: (id: string) => void }) {
  const steps: [string, string, string][] = [
    [
      "Start from app.css",
      "Both apps load one stylesheet. Its tokens are the colours, faces, corners and the ease.",
      "tokens",
    ],
    [
      "Turn on the staff theme",
      "html[data-app='staff'] sets a 17 px root, darker grey text and stronger lines.",
      "themes",
    ],
    [
      "Measure in 4s",
      "Every size, gap and corner is a multiple of 4. 1 px is for hairlines, 2 px for edges you tap.",
      "spacing",
    ],
    ["Use a component", "Each page has the measured specimen, its CSS and when not to use it.", "c0"],
    [
      "Check it in Vietnamese",
      "Staff Vietnamese is the default. Test the longest string at 390 px, upright and sideways.",
      "voice",
    ],
  ];
  return (
    <ol className="grid gap-4">
      {steps.map(([t, d, id], i) => (
        <li key={t}>
          <button
            type="button"
            onClick={() => go(id)}
            className="group grid w-full grid-cols-[40px_1fr] gap-4 rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-4 text-left transition-colors duration-200 hover:border-ink/40"
          >
            <span className="grid size-10 place-items-center rounded-full bg-ink text-[16px] font-semibold text-[#f4ebdf] tabular-nums">
              {i + 1}
            </span>
            <span>
              <span className="block font-semibold group-hover:underline">{t}</span>
              <span className="text-[14px]" style={{ color: MUTED }}>
                {d}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

const RULES: [string, string][] = [
  ["Sizes", "Every size, gap and corner is a multiple of 4. 1 px hairlines, 2 px edges on what you tap."],
  ["Targets", "Nothing you tap in the staff app is under 48 px. Main buttons are 56."],
  ["Colour", "Ink is the main button. Burgundy means picked, now, or Add. Red only means an error."],
  ["One main action", "One ink button per screen. Back is a ghost button beside it."],
  ["Shape", "What you tap is round. Fields and tiles are 12 px. On the site, what you read is square."],
  ["Type", "Two faces, Zalando Sans Expanded and Hanken Grotesk. Staff buttons are in sentence case."],
  ["Language", "Vietnamese first, in the Northern register. Minutes are written out: +5 phút."],
  ["Motion", "Only transform and opacity, 150 to 450 ms. Reduce motion turns it all off."],
  ["Colour alone", "Never. Every tech colour has a name beside it, every error has words."],
  ["Sideways", "The tab rail sits on the phone's bottom edge, never by the camera."],
];

export function RulesGlance() {
  return (
    <ul className="grid gap-4 @xl:grid-cols-2">
      {RULES.map(([t, d], i) => (
        <li key={t} className="rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-4">
          <p className="text-[14px] tabular-nums" style={{ color: ACCENT }}>
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="mt-1 font-semibold">{t}</p>
          <p className="mt-1 text-[14px]" style={{ color: MUTED }}>
            {d}
          </p>
        </li>
      ))}
    </ul>
  );
}

const chip =
  "inline-flex h-8 min-w-12 items-center justify-center rounded-full border-2 px-2 text-[14px] tabular-nums";

const GESTALT: { t: string; rule: string; here: string; art: ReactNode }[] = [
  {
    t: "Proximity",
    rule: "Things close together read as one group.",
    here: "Free times sit 8 apart inside morning and afternoon, and 20 apart between them.",
    art: (
      <span className="grid gap-5">
        {[0, 1].map((g) => (
          <span key={g} className="flex gap-2">
            {[0, 1, 2].map((k) => (
              <span key={k} className={chip} style={{ borderColor: LINE, background: CARD }}>
                {g ? "2" : "10"}:{k * 15 || "00"}
              </span>
            ))}
          </span>
        ))}
      </span>
    ),
  },
  {
    t: "Similarity",
    rule: "Things that look alike seem to work alike.",
    here: "Everything you tap is round, so a square card never looks like a button on the site.",
    art: (
      <span className="flex items-center gap-2">
        <span className="h-8 w-16 rounded-full bg-ink" />
        <span className="h-8 w-12 rounded-full border-2" style={{ borderColor: LINE }} />
        <span className="h-12 w-16 border border-ink bg-white" />
      </span>
    ),
  },
  {
    t: "Common region",
    rule: "A shared edge or fill makes one unit.",
    here: "A booking's time, tech colour and name share one card, so they never get mixed up with the next.",
    art: (
      <span
        className="grid w-40 grid-cols-[32px_4px_1fr] gap-2 rounded-[12px] border p-2"
        style={{ borderColor: LINE, background: CARD }}
      >
        <span className="h-4 rounded-[4px] bg-ink/20" />
        <span className="rounded-full" style={{ background: "#e8456b" }} />
        <span className="grid gap-1">
          <span className="h-2 rounded-full bg-ink/40" />
          <span className="h-2 w-2/3 rounded-full bg-ink/20" />
        </span>
      </span>
    ),
  },
  {
    t: "Continuity",
    rule: "The eye follows a line.",
    here: "Each tech's column runs top to bottom, and the now hairline runs across them all.",
    art: (
      <span className="relative grid h-20 w-40 grid-cols-4">
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="border-l" style={{ borderColor: LINE }} />
        ))}
        <span className="absolute inset-x-0 top-8 border-t" style={{ borderColor: ACCENT }} />
      </span>
    ),
  },
  {
    t: "Figure and ground",
    rule: "One layer comes forward, the rest steps back.",
    here: "A sheet rises over a dimmed day, so the task is in front and the day is still there.",
    art: (
      <span className="relative h-20 w-40 overflow-hidden rounded-[8px] bg-ink/30">
        <span
          className="absolute inset-x-2 bottom-0 h-12 rounded-t-[12px]"
          style={{ background: "#f4ebdf" }}
        />
      </span>
    ),
  },
];

export function Gestalt() {
  return (
    <ul className="grid gap-4 @xl:grid-cols-2">
      {GESTALT.map((g) => (
        <li key={g.t} className="flex flex-col rounded-[16px] border border-ink/15 bg-[#fbf7f1]">
          <span className="grid h-32 place-items-center rounded-t-[16px]" style={{ background: ALT }}>
            {g.art}
          </span>
          <span className="grid gap-1 p-4">
            <span className="font-semibold">{g.t}</span>
            <span className="text-[14px]">{g.rule}</span>
            <span className="text-[14px]" style={{ color: MUTED }}>
              {g.here}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Contrast() {
  return (
    <>
      <Box className="grid gap-2">
        <p className="text-[24px] leading-8 font-extrabold">
          <Say en="Today" vi="Hôm nay" />
        </p>
        <p className="text-[20px] leading-6 font-bold">
          <Say en="Add booking" vi="Thêm lịch hẹn" />
        </p>
        <p className="text-[17px] leading-6">10:00am Linh Tran, Pedicure</p>
        <p className="text-[14px] leading-6" style={{ color: MUTED }}>
          <Say en="45 min · June" vi="45 phút · June" />
        </p>
        <span className="mt-2 flex gap-2">
          <span className="inline-flex h-14 items-center rounded-full bg-ink px-7 text-[17px] font-semibold text-[#f4ebdf]">
            <Say en="Yes, save" vi="Có, lưu" />
          </span>
          <span className="inline-flex h-14 items-center rounded-full border border-ink px-7 text-[17px] font-semibold">
            <Say en="Back" vi="Quay lại" />
          </span>
        </span>
      </Box>
      <Rows
        head={["Level", "Style", "Used for"]}
        rows={[
          ["Page title", "24 · 800", "The day, Settings"],
          ["Sheet title", "20 · 700", "Add booking, Are you sure?"],
          ["Body", "17 · 400", "Names, services, notes"],
          ["Meta", "14 to 16 · grey", "Minutes, the tech, end times"],
          ["Main action", "Ink fill", "One per screen"],
          ["Picked", "Burgundy fill or edge", "Times, services, now, Add"],
        ]}
      />
      <P>
        Weight and fill do the work, not size alone: the main button is the only ink fill on a screen, and
        burgundy marks the one thing that is picked.
      </P>
    </>
  );
}

export function Grid() {
  return (
    <>
      <Box className="grid place-items-center">
        <span className="relative grid h-[320px] w-[176px] grid-rows-[1fr_32px] overflow-hidden rounded-[24px] border-2 border-ink bg-[#f4ebdf]">
          <span className="grid content-start gap-2 p-2">
            {[0, 1, 2, 3].map((k) => (
              <span
                key={k}
                className="h-12 rounded-[8px] border"
                style={{ borderColor: LINE, background: CARD }}
              />
            ))}
          </span>
          <span className="grid grid-cols-3 border-t" style={{ borderColor: LINE }}>
            {[0, 1, 2].map((k) => (
              <span
                key={k}
                className="m-auto size-3 rounded-full"
                style={{ background: k === 1 ? ACCENT : LINE }}
              />
            ))}
          </span>
        </span>
      </Box>
      <Rows
        head={["Region", "Value"]}
        rows={[
          ["Staff page", "Up to 760 wide · 16 sides · 20 top · 40 bottom · gap 16"],
          ["Form card", "16 padding · gap 16 · radius 16"],
          ["Timeline", "56 gutter · columns at least 120 · scrolls sideways past 4 techs"],
          ["Tab bar", "64 tall, under the thumb"],
          ["Sideways", "A 64 rail on the phone's bottom edge, so the day keeps its height"],
        ]}
      />
    </>
  );
}

export function Radius() {
  return (
    <>
      <H>Radius</H>
      <Rows
        head={["Corner", "Where"]}
        rows={[
          ["0", "Site cards and reviews: things you read"],
          ["8", "Timeline bookings"],
          ["12", "Fields, service tiles, list cards, notices, days"],
          ["16", "Confirm dialog, form cards"],
          ["20", "Top of a sheet"],
          ["Pill", "Buttons, chips, switches, the time pill"],
        ]}
      />
      <H>Elevation</H>
      <P>
        Flat by default. Lines separate, not shadows. Only three things lift: the picked segment (0 1 4), the
        switch knob (0 1 4), and sheets and dialogs, which sit over a dimmed day.
      </P>
    </>
  );
}

const ICONS: [string, string][] = [
  ["calendar", "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"],
  ["plus", "M12 5v14M5 12h14"],
  ["clock", "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],
  ["list", "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"],
  ["columns", "M4 4h4v16H4zM10 4h4v16h-4zM16 4h4v16h-4z"],
  ["user", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"],
  ["bell", "M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"],
  ["check", "M5 12.5l4.5 4.5L19 7.5"],
  ["x", "M6 6l12 12M18 6L6 18"],
  ["back", "M19 12H5M11 18l-6-6 6-6"],
];

export function Icons() {
  return (
    <>
      <ul className="grid grid-cols-2 gap-2 @md:grid-cols-5">
        {ICONS.map(([n, d]) => (
          <li
            key={n}
            className="grid justify-items-center gap-2 rounded-[12px] border border-ink/15 bg-[#fbf7f1] py-4"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke={INK} strokeWidth="2">
              <path d={d} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[14px]" style={{ color: MUTED }}>
              {n}
            </span>
          </li>
        ))}
      </ul>
      <Rows
        head={["Rule", "Value"]}
        rows={[
          ["Grid", "24 × 24, 2 px stroke, round ends"],
          ["Sizes", "16, 20, 24 or 32"],
          ["Colour", "currentColor, so it follows the text"],
          ["Labels", "Every icon in the staff app has a word beside it"],
        ]}
      />
    </>
  );
}

export function Voice() {
  return (
    <>
      <Rows
        head={["Say", "Not", "Why"]}
        rows={[
          ["Có, lưu", "XÁC NHẬN", "Sentence case. Capitals crowd the tone marks."],
          ["+5 phút", "+5", "Minutes written out, so +5 is never a guess."],
          ["Thợ nào cũng được", "Bất kỳ", "Northern, spoken words, the way the techs talk."],
          ["Chắc chắn chưa?", "Xác nhận thao tác", "A question a person would ask."],
          ["Quay lại", "Hủy bỏ", "Says where you go, not what you lose."],
        ]}
      />
      <P>
        Vietnamese is the staff app&rsquo;s default, in the Northern (Hanoi) register, with English one tap
        away. Keep every label to a few words, and test the Vietnamese one: it is usually the longest.
      </P>
    </>
  );
}

export function Walkin() {
  const steps = [
    ["Tap Add", "The burgundy tab in the middle, or + sideways."],
    ["Pick services", "Tiles show minutes for the tech."],
    ["Pick a tech", "Chips with a name beside each colour."],
    ["Pick a time", "Free times as chips, any time on the wheels."],
    ["Save", "If it clashes, Are you sure? lists what clashes."],
  ];
  return (
    <ol className="grid gap-2 @xl:grid-cols-5">
      {steps.map(([t, d], i) => (
        <li key={t} className="relative rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-4">
          <span className="text-[14px] tabular-nums" style={{ color: ACCENT }}>
            {i + 1}
          </span>
          <p className="font-semibold">{t}</p>
          <p className="mt-1 text-[14px]" style={{ color: MUTED }}>
            {d}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function States() {
  return (
    <ul className="grid gap-4 @xl:grid-cols-2">
      <li>
        <Box>
          <span className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span key={k} className="pn-shimmer h-12 rounded-full" />
            ))}
          </span>
        </Box>
        <p className="mt-2 font-semibold">Loading</p>
        <P>Grey chips in the shape of the times, never a spinner on a blank page.</P>
      </li>
      <li>
        <Box>
          <span className="grid gap-2 rounded-[12px] p-5" style={{ background: ALT }}>
            <b>
              <Say en="No free times left" vi="Không còn giờ trống" />
            </b>
            <span className="flex gap-3">
              <span className="inline-flex h-10 items-center rounded-full border border-ink px-4 text-[14px]">
                <Say en="Tomorrow" vi="Ngày mai" />
              </span>
            </span>
          </span>
        </Box>
        <p className="mt-2 font-semibold">Empty</p>
        <P>Says why, then gives a way forward, like the next free day.</P>
      </li>
      <li>
        <Box>
          <span className="flex items-center gap-2 rounded-[12px] bg-[#333] px-4 py-3 text-[14px] text-white">
            Offline. Last updated 10:20.
          </span>
        </Box>
        <p className="mt-2 font-semibold">Offline</p>
        <P>The day still opens from the phone, with when it was last updated.</P>
      </li>
      <li>
        <Box>
          <span className="block rounded-[12px] bg-[#fdecea] p-4 text-[16px] text-[#b42318]">
            <Say en="That phone number isn't right." vi="Số điện thoại chưa đúng." />
          </span>
        </Box>
        <p className="mt-2 font-semibold">Error</p>
        <P>Red, in words, under the field it belongs to.</P>
      </li>
    </ul>
  );
}
