"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Visual } from "@/content/caseStudies/types";
import { COMPONENTS, SpacingScale } from "./Specimens";
import { Laws, Motion, Principles, Themes } from "./SystemExtras";
import {
  Contrast,
  GettingStarted,
  Gestalt,
  Grid,
  Icons,
  Radius,
  RulesGlance,
  States,
  Voice,
  Walkin,
} from "./SystemPages";

type Of = Extract<Visual, { kind: "system" }>;

/** Letters only the Vietnamese cut has (Google Fonts' vietnamese subset, as precomposed letters). */
const VI = /[\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01A0\u01A1\u01AF\u01B0\u1EA0-\u1EF9]/;
const FACE = { display: "'PN Display', Arial, sans-serif", text: "'PN Text', Arial, sans-serif" };
const INK = "#0e0e0e";
const CREAM = "#f4ebdf";
const ACCENT = "#87133e";
const MUTED = "#5c5148";
const EASE = "transition-opacity motion-reduce:transition-none";
const GRID =
  "linear-gradient(rgb(242 72 34 / 0.1) 1px, transparent 1px) 0 0 / 4px 4px, linear-gradient(90deg, rgb(242 72 34 / 0.1) 1px, transparent 1px) 0 0 / 4px 4px";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};
const grade = (r: number, edge: boolean) =>
  r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? (edge ? "AA for edges" : "AA large") : "Fails";

type Page = { id: string; group: string; title: string; lede: string; usedIn?: string };

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Tabs that look like the docs' own: text with an ink underline under the chosen one. */
function Tabs({ tabs, value, onChange }: { tabs: string[]; value: number; onChange: (i: number) => void }) {
  return (
    <div role="group" aria-label="View" className="flex gap-6 border-b border-ink/15">
      {tabs.map((t, i) => (
        <button
          key={t}
          type="button"
          aria-pressed={value === i}
          onClick={() => onChange(i)}
          className={`-mb-px min-h-10 border-b-2 text-[16px] transition-colors duration-200 ${
            value === i ? "border-ink" : "border-transparent text-[#5c5148] hover:text-ink"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function CopyCode({ code }: { code: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <div className="relative w-full self-stretch">
      <pre className="overflow-x-auto rounded-[8px] bg-ink px-6 py-4 text-[14px] leading-6 text-[#f4ebdf]">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={() =>
          navigator.clipboard?.writeText(code).then(
            () => setDone(true),
            () => {},
          )
        }
        className="absolute top-2 right-2 min-h-8 rounded-full bg-[#f4ebdf]/10 px-4 text-[14px] text-[#f4ebdf] transition-colors duration-200 hover:bg-[#f4ebdf]/20"
      >
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

const H4 = ({ children, at }: { children: ReactNode; at?: (el: HTMLElement | null) => void }) => (
  <h4 ref={at} className="mt-10 scroll-mt-24 text-[24px] leading-8 font-semibold first:mt-0">
    {children}
  </h4>
);

const Check = ({ label, on, set }: { label: string; on: boolean; set: (on: boolean) => void }) => (
  <label className="flex min-h-10 cursor-pointer items-center gap-2 text-[14px]">
    <input
      type="checkbox"
      checked={on}
      onChange={(e) => set(e.target.checked)}
      className="size-4 accent-[#87133e]"
    />
    {label}
  </label>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-2 grid gap-1" style={{ color: MUTED }}>
    {items.map((m) => (
      <li key={m} className="flex gap-2">
        <span aria-hidden>-</span>
        {m}
      </li>
    ))}
  </ul>
);

/** One component's page, in the Hack Canada docs' order: example, usage, anatomy, practice. */
/** Shrinks a specimen to the width it is given, so a phone shows all of it instead of clipping. */
function Fit({ pad, children }: { pad: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ s: 1, h: 0 });
  useEffect(() => {
    const o = outer.current;
    const n = inner.current;
    if (!o || !n) return;
    const measure = () => {
      // Measurement labels hang outside the specimen, so fit the box plus its widest overhang on both sides.
      const box = n.getBoundingClientRect();
      const k = box.width / n.offsetWidth || 1;
      let over = 0;
      for (const el of n.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        over = Math.max(over, (box.left - r.left) / k, (r.right - box.right) / k);
      }
      const s = Math.min(1, Math.max(0, o.clientWidth - pad) / (n.offsetWidth + 2 * over));
      setFit({ s, h: n.offsetHeight * s });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(n);
    return () => ro.disconnect();
  }, [pad]);
  return (
    <div
      ref={outer}
      className="flex w-full items-start justify-center"
      style={{ height: fit.h || undefined }}
    >
      <div
        ref={inner}
        className="w-max shrink-0 origin-top"
        style={{ transform: fit.s < 1 ? `scale(${fit.s})` : undefined }}
      >
        {children}
      </div>
    </div>
  );
}

function ComponentPage({ i }: { i: number }) {
  const c = COMPONENTS[i]!;
  const [view, setView] = useState(0);
  const [lines, setLines] = useState(true);
  const [grid, setGrid] = useState(false);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const parts = ["Preview", "Usage", "Anatomy", "Best practices", "Accessibility"];
  return (
    <div className="grid gap-10 @5xl:grid-cols-[minmax(0,1fr)_160px]">
      <div className="min-w-0">
        <div ref={(el) => void (refs.current[0] = el)} className="scroll-mt-24">
          <Tabs tabs={["Preview", "Code"]} value={view} onChange={setView} />
        </div>
        <div className="mt-4 grid min-h-[232px] grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[16px] border border-ink/15 bg-[#fbf7f1] px-2 py-12 @xl:px-6">
          {[0, 1].map((k) => (
            <div
              key={k}
              inert={view !== k}
              className={`${EASE} [grid-area:1/1] ${k === 1 ? "w-full max-w-[26em]" : "w-full"} ${
                view === k
                  ? "duration-300 ease-[var(--ease-out)]"
                  : "pointer-events-none opacity-0 duration-100"
              }`}
            >
              {k === 1 ? (
                <CopyCode code={c.code} />
              ) : (
                <Fit pad={0}>
                  <c.Spec on={false} />
                </Fit>
              )}
            </div>
          ))}
        </div>

        <H4 at={(el) => void (refs.current[1] = el)}>Usage</H4>
        <div className="mt-4 grid gap-6 @xl:grid-cols-2">
          {[
            ["Use it for", c.use],
            ["Skip it for", c.skip],
          ].map(([t, items]) => (
            <div key={t as string}>
              <p className="font-semibold">{t}</p>
              <Bullets items={items as string[]} />
            </div>
          ))}
        </div>

        <H4 at={(el) => void (refs.current[2] = el)}>Anatomy</H4>
        <p className="mt-1" style={{ color: MUTED }}>
          Measured from the staff app at its 17 px root. Turn on the grid to check the 4 px step.
        </p>
        <div className="@container mt-4 overflow-hidden rounded-[16px] border border-ink/15 bg-[#fbf7f1]">
          <div className="flex flex-wrap items-center gap-x-4 border-b border-ink/15 px-4">
            <p className="text-[14px]" style={{ color: MUTED }}>
              {c.name.toLowerCase()} · measured
            </p>
            <span className="hidden rounded-[4px] bg-[#f24822]/10 px-1 text-[14px] text-[#b4350f] @xl:inline">
              1.5× zoom
            </span>
            <span className="ml-auto flex gap-4">
              <Check label="Measurements" on={lines} set={setLines} />
              <Check label="Grid" on={grid} set={setGrid} />
            </span>
          </div>
          <div className="@xl:[zoom:1.5]" style={{ background: grid ? GRID : undefined }}>
            <div className="grid min-h-[200px] grid-cols-[minmax(0,1fr)] place-items-center px-2 pt-12 pb-16">
              <Fit pad={16}>
                <c.Spec on={lines} />
              </Fit>
            </div>
          </div>
        </div>
        <ol className="mt-4 grid">
          {c.parts.map((p, k) => (
            <li key={p} className="grid grid-cols-[32px_1fr] gap-4 border-t border-ink/10 py-2">
              <span className="tabular-nums" style={{ color: MUTED }}>
                {k + 1}
              </span>
              {p}
            </li>
          ))}
        </ol>
        <table className="mt-6 w-full text-left text-[16px]">
          <thead>
            <tr style={{ color: MUTED }}>
              {["Property", "Value", "Token"].map((h) => (
                <th key={h} className="pb-2 text-[14px] font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([k, v, t]) => (
              <tr key={k} className="border-t border-ink/10">
                <td className="py-2 pr-4" style={{ color: MUTED }}>
                  {k}
                </td>
                <td className="py-2 pr-4 tabular-nums">{v}</td>
                <td className="py-2 font-mono text-[14px]">{t}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <H4 at={(el) => void (refs.current[3] = el)}>Best practices</H4>
        <dl className="mt-4 grid gap-4 @xl:grid-cols-2">
          {[
            ["Do", c.doText, "#18794e", "#e3f1e8"],
            ["Don't", c.dontText, "#b42318", "#fbe4e2"],
          ].map(([k, v, fg, bg]) => (
            <div key={k} className="rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-4">
              <dt>
                <span
                  className="rounded-full px-2 text-[14px] font-semibold"
                  style={{ color: fg, background: bg }}
                >
                  {k}
                </span>
              </dt>
              <dd className="mt-2">{v}</dd>
            </div>
          ))}
        </dl>

        <H4 at={(el) => void (refs.current[4] = el)}>Accessibility</H4>
        <p className="mt-2" style={{ color: MUTED }}>
          {c.a11y}
        </p>
      </div>
      <nav aria-label="On this page" className="sticky top-4 hidden self-start @5xl:block">
        <p className="text-[14px] font-semibold">On this page</p>
        <ul className="mt-2 grid gap-2 text-[14px]" style={{ color: MUTED }}>
          {parts.map((t, k) => (
            <li key={t}>
              <button
                type="button"
                onClick={() => refs.current[k]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="text-left hover:text-ink"
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

const Table = ({ head, rows }: { head: [string, string]; rows: [ReactNode, ReactNode][] }) => (
  <table className="w-full text-left text-[16px]">
    <thead>
      <tr style={{ color: MUTED }}>
        {head.map((h) => (
          <th key={h} className="pb-2 text-[14px] font-normal">
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([a, b], i) => (
        <tr key={i} className="border-t border-ink/10">
          <td className="py-2 pr-4">{a}</td>
          <td className="py-2 tabular-nums">{b}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

/**
 * The salon's design system as a small docs site, modelled on the Hack Canada docs: a side nav of
 * principles, foundations and components, and one page per item in the salon's own fonts. Inline
 * it grows to fit each page; `big` is the expanded view, where the two panes scroll on their own.
 */
function Docs({
  v,
  at,
  setAt,
  big,
  live,
  onSize,
}: {
  v: Of;
  at: number;
  setAt: (i: number) => void;
  big: boolean;
  live: boolean;
  onSize: () => void;
}) {
  const pages: Page[] = [
    {
      id: "overview",
      group: "Start here",
      title: "Overview",
      lede: "One system for the booking site and the staff app.",
    },
    {
      id: "start",
      group: "Start here",
      title: "Getting started",
      lede: "Five steps from a blank screen to one that matches.",
    },
    {
      id: "rules",
      group: "Start here",
      title: "Rules at a glance",
      lede: "The ten rules every screen follows. If one breaks, the screen isn't done.",
    },
    {
      id: "principles",
      group: "Principles",
      title: "Design principles",
      lede: "Six ideas that decide every trade-off. When two good options compete, the higher one wins.",
    },
    {
      id: "laws",
      group: "Principles",
      title: "UX laws",
      lede: "Findings from psychology and HCI, and what each one changed in the salon's apps. Try the demos.",
    },
    {
      id: "gestalt",
      group: "Principles",
      title: "Gestalt",
      lede: "How the eye groups things, and where each rule shows up in the apps.",
    },
    {
      id: "contrast",
      group: "Principles",
      title: "Contrast and hierarchy",
      lede: "One thing leads on every screen. Weight and fill say which, not size alone.",
    },
    { id: "colour", group: "Foundations", title: "Colour", lede: v.rules.colour },
    { id: "type", group: "Foundations", title: "Typography", lede: v.rules.type },
    { id: "spacing", group: "Foundations", title: "Spacing: rule of 4", lede: v.rules.spacing },
    {
      id: "grid",
      group: "Foundations",
      title: "Grid and layout",
      lede: "One column on the phone, a timeline sideways, and the tabs under the thumb.",
    },
    { id: "shape", group: "Foundations", title: "Radius and elevation", lede: v.rules.shape },
    {
      id: "icons",
      group: "Foundations",
      title: "Iconography",
      lede: "One line style, always with a word beside it.",
    },
    {
      id: "motion",
      group: "Foundations",
      title: "Motion",
      lede: "Short, and only transform and opacity, so old phones keep up. Reduce motion turns it all off.",
    },
    { id: "themes", group: "Foundations", title: "Site and staff app", lede: v.themes },
    {
      id: "a11y",
      group: "Foundations",
      title: "Accessibility",
      lede: "Big enough to tap, dark enough to read, and every Vietnamese letter in the right font.",
    },
    {
      id: "voice",
      group: "Foundations",
      title: "Voice and content",
      lede: "Short, spoken Vietnamese first, in words the techs already use.",
    },
    ...COMPONENTS.map((c, i) => ({
      id: `c${i}`,
      group: "Components",
      title: c.name,
      lede: c.lede,
      usedIn: c.usedIn,
    })),
    {
      id: "walkin",
      group: "Patterns",
      title: "Add a walk-in",
      lede: "The flow the techs run most, from the Add tab to a saved booking.",
    },
    {
      id: "states",
      group: "Patterns",
      title: "States",
      lede: "Loading, empty, offline and error, so no screen is ever just blank.",
    },
    {
      id: "tokens",
      group: "Resources",
      title: "Tokens",
      lede: "Every colour, corner and gap the two apps share, in one place.",
    },
  ];
  const groups = [...new Set(pages.map((p) => p.group))];
  const [q, setQ] = useState("");
  const main = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current || !live) return;
    const pane = main.current;
    if (pane && getComputedStyle(pane).overflowY === "auto") pane.scrollTo({ top: 0 });
    else if ((top.current?.getBoundingClientRect().top ?? 0) < 0)
      top.current?.scrollIntoView({ block: "start" });
  }, [at, live]);
  const go = (id: string) => {
    moved.current = true;
    setAt(pages.findIndex((p) => p.id === id));
  };
  const current = pages[at]!;
  const found = pages.filter((p) => p.title.toLowerCase().includes(q.trim().toLowerCase()));
  const hex = (name: string) => v.colours.find((c) => c.name === name)?.hex ?? INK;
  const pass = (r: number, need: number) => `${r.toFixed(1)}:1 · ${r >= need ? "passes" : "fails"}`;

  const art: Record<string, ReactNode> = {
    colour: (
      <span className="flex">
        {v.colours.map((c) => (
          <span
            key={c.name}
            className="-ml-2 size-12 rounded-full border-2 border-[#ece0cf] first:ml-0"
            style={{ background: c.hex }}
          />
        ))}
      </span>
    ),
    type: (
      <span className="text-[56px] leading-none" style={{ fontFamily: FACE.display }}>
        Aa
      </span>
    ),
    shape: (
      <span className="flex items-center gap-2">
        <span className="size-12 border border-ink bg-white" />
        <span className="h-12 w-20 rounded-full bg-ink" />
        <span className="h-12 w-16 rounded-[12px] border-2 border-[#8c7b68] bg-white" />
      </span>
    ),
    spacing: (
      <span className="flex items-end gap-2">
        {[4, 8, 12, 16, 24, 32].map((n) => (
          <span key={n} className="w-4 rounded-[4px] bg-[#87133e]/80" style={{ height: n * 2 }} />
        ))}
      </span>
    ),
    motion: (
      <svg viewBox="0 0 96 64" className="h-16 w-24" aria-hidden>
        <path d="M4 60 C 23 18, 40 4, 92 4" fill="none" stroke={ACCENT} strokeWidth="2" />
        <circle cx="4" cy="60" r="4" fill={ACCENT} />
        <circle cx="92" cy="4" r="4" fill={ACCENT} />
      </svg>
    ),
    a11y: (
      <span className="text-[48px] leading-none tabular-nums" style={{ fontFamily: FACE.display }}>
        48
      </span>
    ),
  };
  const btn =
    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[16px] font-semibold";

  const body: Record<string, ReactNode> = {
    overview: (
      <div className="grid gap-16">
        <div className="grid justify-items-center gap-2 pt-4 text-center">
          <button
            type="button"
            onClick={() => go("themes")}
            className="inline-flex min-h-8 items-center gap-2 rounded-full border border-ink/15 px-4 text-[14px] transition-colors duration-200 hover:border-ink/40 hover:text-ink"
            style={{ color: MUTED }}
          >
            New: the site and the staff app, row by row
            <Arrow />
          </button>
          <h3
            className="pt-2 text-[32px] leading-10 uppercase @xl:text-[48px] @xl:leading-[56px]"
            style={{ fontFamily: FACE.display }}
          >
            Passion Nails&rsquo; library
          </h3>
          <p className="max-w-[30em] text-[18px] leading-8" style={{ color: MUTED }}>
            {COMPONENTS.length} components, tokens and motion, shared by the booking site and the staff app.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => go("start")}
              className={`${btn} bg-ink text-[#f4ebdf] transition-transform duration-100 active:scale-[0.98]`}
            >
              Get started
            </button>
            <button
              type="button"
              onClick={() => go("c0")}
              className={`${btn} border border-ink transition-colors duration-200 hover:bg-ink hover:text-[#f4ebdf]`}
            >
              Browse components
            </button>
          </div>
        </div>

        <section aria-label="Components">
          <div className="flex items-baseline justify-between pb-4">
            <h4 className="text-[24px] leading-8 font-semibold">Components</h4>
            <button
              type="button"
              onClick={() => go("c0")}
              className="flex items-center gap-1 text-[14px] hover:text-ink"
              style={{ color: MUTED }}
            >
              All {COMPONENTS.length} <Arrow />
            </button>
          </div>
          <ul className="grid gap-x-4 gap-y-6 @xl:grid-cols-2">
            {COMPONENTS.map((c, i) => (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => go(`c${i}`)}
                  className="group grid w-full gap-2 text-left"
                >
                  <span className="grid h-[192px] place-items-center overflow-hidden rounded-[16px] bg-[#ece0cf]/60 transition-colors duration-200 group-hover:bg-[#ece0cf]">
                    <span className="scale-[0.6] @xl:scale-[0.7]">
                      <c.Spec on={false} />
                    </span>
                  </span>
                  <span className="flex justify-between gap-4 text-[14px]">
                    <span className="font-semibold group-hover:underline">{c.name}</span>
                    <span style={{ color: MUTED }}>{c.usedIn}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Foundations">
          <h4 className="pb-4 text-[24px] leading-8 font-semibold">Foundations</h4>
          <ul className="grid gap-x-4 gap-y-6 @xl:grid-cols-3">
            {pages
              .filter((p) => art[p.id])
              .map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(p.id)}
                    className="group grid w-full gap-1 text-left"
                  >
                    <span className="mb-1 grid h-32 place-items-center rounded-[16px] bg-[#ece0cf]/60 transition-colors duration-200 group-hover:bg-[#ece0cf]">
                      {art[p.id]}
                    </span>
                    <span className="text-[14px] font-semibold group-hover:underline">{p.title}</span>
                    <span className="text-[14px]" style={{ color: MUTED }}>
                      {p.lede}
                    </span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      </div>
    ),
    principles: <Principles />,
    start: <GettingStarted go={go} />,
    rules: <RulesGlance />,
    gestalt: <Gestalt />,
    contrast: <Contrast />,
    grid: <Grid />,
    icons: <Icons />,
    voice: <Voice />,
    walkin: <Walkin />,
    states: <States />,
    laws: <Laws />,
    motion: <Motion />,
    themes: <Themes />,
    tokens: (
      <div className="grid items-start gap-8 @xl:grid-cols-2">
        <div>
          <Table
            head={["Colour", "Value"]}
            rows={v.colours.map((c) => [
              <span key={c.name} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-4 rounded-full shadow-[inset_0_0_0_1px_rgb(14_14_14/0.15)]"
                  style={{ background: c.hex }}
                />
                {c.name}
              </span>,
              <span key="v" className="uppercase">
                {c.hex}
              </span>,
            ])}
          />
        </div>
        <div className="grid content-start gap-8">
          <Table
            head={["Corner", "Value"]}
            rows={[
              ["Site cards", "0"],
              ["Timeline bookings", "8"],
              ["Fields, tiles, cards", "12"],
              ["Dialogs", "16"],
              ["Sheet top", "20"],
              ["Buttons, chips", "999"],
            ]}
          />
          <Table
            head={["Space", "Value"]}
            rows={[
              ["Gaps", "4 · 8 · 12 · 16 · 20 · 24 · 32 · 40"],
              ["Targets", "48 · 52 · 56 · 64"],
              ["Lines", "1 hairline · 2 edge"],
            ]}
          />
          <Table head={["Face", "Use"]} rows={v.faces.map((f) => [f.name, f.use])} />
        </div>
      </div>
    ),
    a11y: (
      <div className="grid gap-8">
        <div>
          <h4 className="text-[18px] font-semibold">Tap targets</h4>
          <p className="mt-1 mb-4 text-[16px]" style={{ color: MUTED }}>
            In the staff app nothing you tap is under 48 px.
          </p>
          <Table
            head={["Component", "Height"]}
            rows={COMPONENTS.filter((c) => c.rows[0]![0] === "Height").map((c) => [
              c.name,
              `${c.rows[0]![1]} px · passes`,
            ])}
          />
        </div>
        <div>
          <h4 className="text-[18px] font-semibold">Contrast</h4>
          <p className="mt-1 mb-4 text-[16px]" style={{ color: MUTED }}>
            Text needs 4.5:1. A control&rsquo;s edge needs 3:1 against what it sits on.
          </p>
          <Table
            head={["Pair", "Ratio"]}
            rows={[
              ["Ink text on Cream", pass(ratio(INK, hex("Cream")), 4.5)],
              ["Ink text on Card", pass(ratio(INK, hex("Card")), 4.5)],
              ["Cream text on Burgundy", pass(ratio(CREAM, hex("Burgundy")), 4.5)],
              ["Line edge on Card", pass(ratio(hex("Line"), hex("Card")), 3)],
            ]}
          />
        </div>
        <div>
          <h4 className="text-[18px] font-semibold">Vietnamese letters</h4>
          <p className="mt-1 text-[16px]" style={{ color: MUTED }}>
            {v.proof.after} See Type.
          </p>
        </div>
      </div>
    ),
    colour: (
      <ul className="grid">
        {v.colours.map((c) => {
          const base = v.colours.find((o) => o.name === c.against);
          const text = ratio(INK, c.hex) >= ratio(CREAM, c.hex) ? INK : CREAM;
          const r = ratio(base ? base.hex : text, c.hex);
          return (
            <li
              key={c.hex}
              className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-1 border-t border-ink/10 py-4 first:border-t-0 @xl:grid-cols-[56px_1fr_auto]"
            >
              <span
                aria-hidden
                className="row-span-2 grid size-14 place-items-center rounded-[8px] text-[18px] font-semibold @xl:row-span-1"
                style={
                  base
                    ? { background: base.hex, boxShadow: `inset 0 0 0 2px ${c.hex}` }
                    : { background: c.hex, color: text, boxShadow: "inset 0 0 0 1px rgb(14 14 14 / 0.12)" }
                }
              >
                {base ? "" : "Aa"}
              </span>
              <span>
                <span className="block font-semibold">{c.name}</span>
                <span className="text-[14px]" style={{ color: MUTED }}>
                  {c.role}
                </span>
              </span>
              <span className="text-[14px] tabular-nums @xl:text-right">
                <span className="uppercase">{c.hex}</span>
                <span className="block" style={{ color: MUTED }}>
                  {r.toFixed(1)}:1 {base ? `on ${base.name}` : text === INK ? "Ink text" : "Cream text"} ·{" "}
                  {grade(r, !!base)}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    ),
    type: (
      <>
        <div className="grid gap-4 @xl:grid-cols-2">
          {v.faces.map((f) => (
            <div key={f.name} className="rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-6">
              <p
                lang="vi"
                className={`leading-8 ${f.family === "display" ? "text-[clamp(20px,3cqi,30px)] uppercase" : "text-[clamp(20px,2.6cqi,26px)] font-semibold"}`}
                style={{ fontFamily: FACE[f.family] }}
              >
                {f.sample}
              </p>
              <p className="mt-4 text-[14px]" style={{ color: MUTED }}>
                {f.name} · {f.use}
              </p>
            </div>
          ))}
        </div>
        <h4 className="mt-8 text-[18px] font-semibold">Why the Vietnamese cut</h4>
        <div className="mt-4 grid gap-4 @xl:grid-cols-2">
          {[
            { note: v.proof.before, latin: true },
            { note: v.proof.after, latin: false },
          ].map((p) => (
            <div key={p.note} className="rounded-[16px] border border-ink/15 bg-white px-6 py-4">
              <p
                lang="vi"
                className="text-[clamp(20px,2.6cqi,26px)] leading-8"
                style={{ fontFamily: p.latin ? "'PN Display Latin', Arial" : FACE.display }}
              >
                {p.latin
                  ? /* The Latin cut lacks these letters, so the browser borrows them from the next font. */
                    v.proof.text.split(new RegExp(`(${VI.source})`)).map((part, i) =>
                      i % 2 ? (
                        <span key={i} style={{ fontFamily: "Arial", color: ACCENT }}>
                          {part}
                        </span>
                      ) : (
                        part
                      ),
                    )
                  : v.proof.text}
              </p>
              <p className="mt-2 text-[14px]" style={{ color: MUTED }}>
                {p.note}
              </p>
            </div>
          ))}
        </div>
      </>
    ),
    shape: (
      <>
        <ul className="grid gap-4 @xl:grid-cols-3">
          {v.shapes.map((s) => (
            <li key={s.shape} className="flex flex-col rounded-[16px] border border-ink/15 bg-[#fbf7f1] p-4">
              <div className="flex h-24 items-center">
                {s.shape === "square" ? (
                  <span className="flex w-full flex-col gap-0.5 border border-ink bg-white px-3.5 py-3 text-[14px] leading-[1.3]">
                    <b>11:00am Maria Santos</b>
                    <span style={{ color: MUTED }}>Pedicure & Manicure Shellac</span>
                  </span>
                ) : s.shape === "pill" ? (
                  <span className="inline-flex gap-2">
                    <span className="whitespace-nowrap rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-[#f4ebdf]">
                      Gọi
                    </span>
                    <span className="whitespace-nowrap rounded-full border border-ink px-5 py-3 text-[15px] font-semibold">
                      +5 phút
                    </span>
                  </span>
                ) : (
                  <span
                    className="w-full rounded-[12px] border-2 border-[#8c7b68] bg-white px-3.5 py-3 text-[15px]"
                    style={{ color: MUTED }}
                  >
                    Khách walk-in
                  </span>
                )}
              </div>
              <p className="mt-4 font-semibold">{s.label}</p>
              <p className="mt-1 text-[14px]" style={{ color: MUTED }}>
                {s.note}
              </p>
            </li>
          ))}
        </ul>
        <Radius />
      </>
    ),
    spacing: (
      <div className="rounded-[16px] border border-ink/15 bg-[#fbf7f1] px-6 py-6">
        <SpacingScale on />
      </div>
    ),
  };
  COMPONENTS.forEach((_, i) => (body[`c${i}`] = <ComponentPage i={i} />));

  const navItem = (p: Page) => {
    const on = p.id === current.id;
    return (
      <li key={p.id}>
        <button
          type="button"
          aria-current={on ? "page" : undefined}
          onClick={() => go(p.id)}
          className={`flex min-h-10 w-full items-center rounded-[8px] px-2 text-left text-[16px] transition-colors duration-200 ${
            on ? "bg-[#ebe0d2] font-semibold" : "hover:bg-[#ebe0d2]/60"
          }`}
        >
          {p.title}
        </button>
      </li>
    );
  };
  const prev = pages[at - 1];
  const next = pages[at + 1];

  return (
    <div
      className={`@container relative overflow-hidden rounded-[16px] border border-ink/15 bg-[#f4ebdf] text-[16px] leading-6 text-ink [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#87133e] ${
        big ? "h-full" : "shadow-[0_32px_64px_-32px_rgb(14_14_14/0.35)]"
      }`}
      style={{ fontFamily: FACE.text }}
    >
      <button
        type="button"
        onClick={onSize}
        aria-label={big ? "Close the expanded design system" : "Expand the design system"}
        className="absolute top-4 right-4 z-10 hidden min-h-10 items-center gap-2 rounded-full border border-ink/15 bg-[#fbf7f1] px-4 text-[14px] transition-colors duration-200 hover:border-ink/40 md:flex"
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d={big ? "M4 4l8 8M12 4l-8 8" : "M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9"} />
        </svg>
        {big ? "Close" : "Expand"}
      </button>
      <div className={`grid @3xl:grid-cols-[256px_minmax(0,1fr)] ${big ? "h-full" : ""}`}>
        <nav
          aria-label="Design system pages"
          className={`hidden border-r border-ink/15 p-4 @3xl:block ${big ? "overflow-y-auto overscroll-contain" : ""}`}
        >
          <label className="relative mb-4 block">
            <span className="sr-only">Search pages</span>
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
              fill="none"
              stroke={MUTED}
              strokeWidth="1.6"
            >
              <circle cx="7" cy="7" r="4.5" />
              <path d="m10.5 10.5 3 3" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search pages"
              className="h-10 w-full rounded-full border-2 border-[#8c7b68] bg-[#fbf7f1] pr-4 pl-10 text-[16px] placeholder:text-[#5c5148]"
            />
          </label>
          {groups.map((g) => {
            const list = found.filter((p) => p.group === g);
            return (
              list.length > 0 && (
                <div key={g} className="mb-4 last:mb-0">
                  <p className="px-2 pb-1 text-[14px]" style={{ color: MUTED }}>
                    {g}
                  </p>
                  <ul>{list.map(navItem)}</ul>
                </div>
              )
            );
          })}
          {found.length === 0 && (
            <p className="px-2 text-[14px]" style={{ color: MUTED }}>
              No page called &ldquo;{q}&rdquo;.
            </p>
          )}
        </nav>

        <div
          ref={main}
          className={`min-w-0 px-4 pt-6 pb-8 @xl:px-8 @3xl:pt-10 ${big ? "overflow-y-auto overscroll-contain" : ""}`}
        >
          <label className="mb-6 block md:mr-32 @3xl:hidden">
            <span className="sr-only">Page</span>
            <select
              value={current.id}
              onChange={(e) => go(e.target.value)}
              className="h-12 w-full rounded-full border-2 border-[#8c7b68] bg-[#fbf7f1] px-4 text-[16px]"
            >
              {groups.map((g) => (
                <optgroup key={g} label={g}>
                  {pages
                    .filter((p) => p.group === g)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>

          {[current].map((p) => (
            <section
              key={p.id}
              aria-label={p.title}
              className="min-w-0 transition-opacity duration-300 ease-[var(--ease-out)] motion-reduce:transition-none starting:opacity-0"
            >
              <div ref={top} className="scroll-mt-24">
                {p.id !== "overview" && (
                  <>
                    <p className="flex flex-wrap gap-2 text-[14px]">
                      <span className="rounded-full bg-[#87133e]/10 px-2" style={{ color: ACCENT }}>
                        {p.group}
                      </span>
                      <span className="rounded-full bg-ink/5 px-2" style={{ color: MUTED }}>
                        {p.group === "Components" ? "Staff app" : "Both apps"}
                      </span>
                    </p>
                    <h3
                      className="mt-2 pr-32 text-[24px] leading-8 uppercase @xl:text-[32px] @xl:leading-10"
                      style={{ fontFamily: FACE.display }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-[36em] text-[16px]" style={{ color: MUTED }}>
                      {p.lede}
                    </p>
                    {p.usedIn && (
                      <dl className="mt-2 flex items-center gap-2 text-[14px]">
                        <dt style={{ color: MUTED }}>Used in</dt>
                        <dd>{p.usedIn}</dd>
                      </dl>
                    )}
                  </>
                )}
              </div>
              <div className={p.id === "overview" ? "" : "mt-8"}>{body[p.id]}</div>
            </section>
          ))}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-ink/15 pt-6 text-[16px]">
            {[prev, next].map((p, k) =>
              p ? (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => go(p.id)}
                  className={`group min-h-12 ${k ? "col-start-2 text-right" : "text-left"}`}
                >
                  <span className="block text-[14px]" style={{ color: MUTED }}>
                    {k ? "Next" : "Previous"}
                  </span>
                  <span className="font-semibold group-hover:underline">{p.title}</span>
                </button>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The docs window, shown whole and a little smaller in the case study (no inner scrolling), with
 * Expand opening the same docs, on the same page, in a large window over the case study.
 */
export function System({ v }: { v: Of }) {
  const [at, setAt] = useState(0);
  const [big, setBig] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (big) d.showModal();
    else if (d.open) d.close();
  }, [big]);
  return (
    <>
      <div className="md:[zoom:0.8]">
        <Docs v={v} at={at} setAt={setAt} big={false} live={!big} onSize={() => setBig(true)} />
      </div>
      <dialog
        data-lenis-prevent
        ref={ref}
        aria-label="Passion Nails design system"
        onClose={() => setBig(false)}
        className="m-auto h-[calc(100dvh-48px)] max-h-none w-[calc(100vw-48px)] max-w-[1440px] overflow-hidden rounded-[16px] bg-transparent p-0 backdrop:bg-ink/60"
      >
        {big && <Docs v={v} at={at} setAt={setAt} big live onSize={() => setBig(false)} />}
      </dialog>
    </>
  );
}
