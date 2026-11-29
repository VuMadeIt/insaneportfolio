"use client";

import { type ReactNode, useState } from "react";
import { useScreenLang } from "./screenLang";

/**
 * The staff app's components at true size (its 17 px root), live: tap them and they change the way
 * they do in the app. Every value is the salon's own, read from its styles, and every one is a
 * multiple of 4 (1 px is for hairlines only, 2 px for the edges of what you tap). `state` pins one
 * state for the Examples grid; without it the specimen is interactive.
 */
const TEXT = "'PN Text', Arial, sans-serif";
const C = {
  cream: "#f4ebdf",
  card: "#fbf7f1",
  alt: "#ece0cf",
  ink: "#0e0e0e",
  line: "#8c7b68",
  field: "#c2b29d",
  muted: "#5c5148",
  accent: "#87133e",
  soft: "#f1dcdc",
  june: "#e8456b",
  kim: "#2f6fd6",
};
const font = (w: number, px = 17, lh = 1.15) => `${w} ${px}px/${lh} ${TEXT}`;
const PRESS =
  "transition-[transform,background-color,border-color,color] duration-200 ease-out active:scale-[0.98] motion-reduce:transition-none";
type P = { on?: boolean; state?: string };

/** English for the case study, Vietnamese when the page's language tabs say so, like the app. */
export function useT() {
  const vi = useScreenLang() === "vi";
  return (en: string, v: string) => (vi ? v : en);
}

/** A line of staff-app copy in the page's screen language. */
export function Say({ en, vi }: { en: string; vi: string }) {
  return <>{useT()(en, vi)}</>;
}

const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ButtonSpec({ state }: P) {
  const t = useT();
  const [saved, setSaved] = useState(false);
  const ghost = state === "ghost";
  const off = state === "disabled";
  return (
    <button
      type="button"
      disabled={off}
      onClick={() => {
        setSaved(true);
        setTimeout(() => setSaved(false), 1200);
      }}
      className={`inline-flex items-center whitespace-nowrap rounded-full ${PRESS} disabled:opacity-35`}
      style={{
        height: 56,
        padding: "0 28px",
        background: ghost ? "transparent" : C.ink,
        color: ghost ? C.ink : C.cream,
        boxShadow: ghost ? `inset 0 0 0 1px ${C.ink}` : undefined,
        font: font(600),
      }}
    >
      {ghost ? t("Back", "Quay lại") : saved ? t("Saved", "Đã lưu") : t("Yes, save", "Có, lưu")}
    </button>
  );
}

function Chip({
  name,
  dot,
  picked,
  onClick,
  off,
}: {
  name: string;
  dot: string;
  picked: boolean;
  onClick?: () => void;
  off?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={picked}
      disabled={off}
      onClick={onClick}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full ${PRESS} disabled:line-through disabled:opacity-35`}
      style={{
        height: 52,
        padding: "0 16px",
        border: `2px solid ${picked ? C.accent : C.line}`,
        background: picked ? C.accent : C.card,
        color: picked ? C.cream : C.ink,
        font: font(600, 17, 1),
      }}
    >
      <span
        className="size-2 rounded-full"
        style={{ background: picked ? C.cream : dot, boxShadow: picked ? `0 0 0 2px ${dot}` : undefined }}
      />
      {name}
    </button>
  );
}

export function ChipSpec({ state }: P) {
  const [on, setOn] = useState(false);
  if (state) return <Chip name="June" dot={C.june} picked={state === "picked"} off={state === "disabled"} />;
  return <Chip name="June" dot={C.june} picked={on} onClick={() => setOn((v) => !v)} />;
}

export function SegmentedSpec({ state }: P) {
  const t = useT();
  const [at, setAt] = useState(state === "list" ? 0 : 1);
  const items = [
    [t("List", "Danh sách"), "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"],
    [t("By staff", "Theo thợ"), "M4 4h4v16H4zM10 4h4v16h-4zM16 4h4v16h-4z"],
  ];
  return (
    <span
      role="radiogroup"
      aria-label={t("View", "Xem")}
      className="inline-flex rounded-full p-1"
      style={{ background: C.alt, font: font(600, 17, 1) }}
    >
      {items.map(([label, d], i) => (
        <button
          key={d}
          type="button"
          role="radio"
          aria-checked={at === i}
          onClick={() => setAt(i)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") setAt((v) => 1 - v);
          }}
          className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full ${PRESS}`}
          style={{
            height: 48,
            padding: "0 16px",
            color: at === i ? C.ink : C.muted,
            background: at === i ? C.card : "transparent",
            boxShadow: at === i ? "0 1px 4px rgb(0 0 0 / 0.1)" : undefined,
          }}
        >
          <Icon d={d!} />
          {label}
        </button>
      ))}
    </span>
  );
}

export function TimeChipSpec({ state }: P) {
  const [at, setAt] = useState(state === "free" ? -1 : 0);
  return (
    <span className="inline-flex gap-2" style={{ font: font(600, 17, 1) }}>
      {["10:30", "10:45", "11:00"].map((time, i) => (
        <button
          key={time}
          type="button"
          aria-pressed={at === i}
          disabled={state === "taken" && i === 2}
          onClick={() => setAt(i)}
          className={`inline-flex items-center justify-center rounded-full tabular-nums ${PRESS} disabled:line-through disabled:opacity-35`}
          style={{
            width: 88,
            height: 52,
            border: `2px solid ${at === i ? C.accent : C.line}`,
            background: at === i ? C.accent : C.card,
            color: at === i ? C.cream : C.ink,
          }}
        >
          {time}
        </button>
      ))}
    </span>
  );
}

export function DaySpec({ state }: P) {
  const t = useT();
  const [at, setAt] = useState(state === "past" ? 2 : 1);
  const days: [string, string, number][] = [
    ["Mon", "T2", 16],
    ["Tue", "T3", 17],
    ["Wed", "T4", 18],
  ];
  return (
    <span className="inline-flex gap-1">
      {days.map(([en, vi, n], i) => (
        <button
          key={n}
          type="button"
          aria-pressed={at === i}
          onClick={() => setAt(i)}
          className={`grid w-[60px] justify-items-center gap-1 rounded-[12px] py-2 ${PRESS}`}
          style={{
            background: at === i ? C.ink : "transparent",
            color: at === i ? "#fff" : C.ink,
            opacity: state === "past" && i === 0 ? 0.45 : 1,
          }}
        >
          <span style={{ font: font(400, 14, 16 / 14), color: at === i ? "#ddd" : C.muted }}>
            {t(en, vi)}
          </span>
          <b style={{ font: font(700, 20, 24 / 20) }}>{n}</b>
        </button>
      ))}
    </span>
  );
}

export function ServiceSpec({ state }: P) {
  const t = useT();
  const [on, setOn] = useState([state !== "none", state === "both"]);
  const tiles: [string, string][] = [
    ["Pedicure", t("45 min", "45 phút")],
    ["Shellac", t("30 min", "30 phút")],
  ];
  return (
    <span className="inline-flex gap-2" style={{ font: font(500, 17, 1.2) }}>
      {tiles.map(([name, min], i) => (
        <button
          key={name}
          type="button"
          aria-pressed={on[i]}
          onClick={() => setOn((v) => v.map((x, k) => (k === i ? !x : x)))}
          className={`flex w-[176px] items-center justify-between gap-2 rounded-[12px] text-left ${PRESS}`}
          style={{
            minHeight: 56,
            padding: "8px 12px",
            border: `2px solid ${on[i] ? C.accent : C.line}`,
            background: on[i] ? C.soft : C.card,
          }}
        >
          {name} <span style={{ color: C.muted }}>{min}</span>
        </button>
      ))}
    </span>
  );
}

export function FieldSpec({ state }: P) {
  const t = useT();
  const [v, setV] = useState(state === "filled" || state === "error" ? "Linh" : "");
  const bad = state === "error";
  return (
    <span className="inline-grid gap-1" style={{ width: 224 }}>
      <input
        aria-label={t("Customer name", "Tên khách")}
        aria-invalid={bad || undefined}
        value={v}
        onChange={(e) => setV(e.target.value)}
        placeholder={t("Walk-in", "Khách walk-in")}
        className="outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#5c5148] focus:border-[#0e0e0e] focus:shadow-[0_0_0_4px_rgb(135_19_62/0.18)]"
        style={{
          width: 224,
          height: 52,
          padding: "0 16px",
          borderRadius: 12,
          border: `2px solid ${bad ? "#b42318" : C.field}`,
          background: C.card,
          color: C.ink,
          font: font(400, 17, 1.3),
        }}
      />
      {bad && (
        <span style={{ font: font(500, 14, 20 / 14), color: "#b42318" }}>
          {t("Add a phone number too.", "Thêm số điện thoại.")}
        </span>
      )}
    </span>
  );
}

export function SwitchSpec({ state }: P) {
  const t = useT();
  const [on, setOn] = useState(state !== "off");
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn((v) => !v)}
      className="inline-flex items-center gap-4"
      style={{ font: font(600, 17, 1.3), color: C.ink }}
    >
      {t("Any staff", "Thợ nào cũng được")}
      <span
        data-spec="track"
        className="relative h-7 w-12 rounded-full transition-colors duration-200"
        style={{ background: on ? C.accent : C.field }}
      >
        <span
          data-spec="knob"
          className={`absolute top-1 left-1 size-5 rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none ${on ? "translate-x-5" : ""}`}
          style={{ background: C.card, boxShadow: "0 1px 4px rgb(0 0 0 / 0.25)" }}
        />
      </span>
    </button>
  );
}

export function WheelSpec({ state }: P) {
  const rows = ["10:00", "10:05", "10:10", "10:15", "10:20", "10:25", "10:30", "10:35"];
  const [at, setAt] = useState(state === "early" ? 2 : 4);
  const shown = [...Array(Math.max(0, 2 - at)).fill(""), ...rows.slice(Math.max(0, at - 2), at + 3)];
  while (shown.length < 5) shown.push("");
  return (
    <span
      className="relative block w-[136px]"
      onWheel={(e) => setAt((v) => Math.min(rows.length - 1, Math.max(0, v + Math.sign(e.deltaY))))}
    >
      <span
        data-spec="selection"
        className="absolute inset-x-0 top-[112px] h-14 rounded-[12px]"
        style={{ border: `2px solid ${C.ink}`, background: C.card }}
      />
      <span
        role="listbox"
        aria-label="Time"
        className="relative grid [mask-image:linear-gradient(transparent,#000_32%,#000_68%,transparent)]"
        style={{ font: font(500, 20, 1), color: C.muted }}
      >
        {shown.map((r, i) => (
          <button
            key={`${r}-${i}`}
            type="button"
            role="option"
            aria-selected={i === 2}
            disabled={!r}
            onClick={() => setAt(rows.indexOf(r))}
            className="grid h-14 place-items-center tabular-nums transition-colors duration-200"
            style={i === 2 ? { color: C.ink, fontWeight: 700 } : {}}
          >
            {r}
          </button>
        ))}
      </span>
    </span>
  );
}

export function CardSpec({ state }: P) {
  const t = useT();
  const done = state === "no-show";
  return (
    <button
      type="button"
      className={`grid min-h-[108px] w-[312px] text-left ${PRESS} hover:border-[#0e0e0e]`}
      style={{
        gridTemplateColumns: "80px 8px 1fr",
        gap: 16,
        padding: 16,
        border: `1px solid ${C.ink}`,
        background: C.card,
        color: C.ink,
        font: font(400, 17, 1.3),
        opacity: done ? 0.55 : 1,
      }}
    >
      <span className="grid content-start tabular-nums">
        <b className="font-semibold">10:00am</b>
        <span className="text-[16px]" style={{ color: C.muted }}>
          10:45am
        </span>
      </span>
      <span className="rounded-full" style={{ background: C.june }} />
      <span className="grid content-start gap-1">
        <b className={`font-semibold ${done ? "line-through" : ""}`}>Linh Tran</b>
        <span className="text-[16px]" style={{ color: C.muted }}>
          {done ? t("No-show", "Không đến") : "Pedicure"}
        </span>
        <span className="text-[16px] font-semibold">June</span>
      </span>
    </button>
  );
}

export function BlockSpec({ state }: P) {
  const c = state === "kim" ? C.kim : C.june;
  return (
    <button
      type="button"
      className={`grid h-[72px] w-[176px] content-start overflow-hidden text-left ${PRESS} hover:brightness-95`}
      style={{
        padding: "4px 8px",
        borderLeft: `4px solid ${c}`,
        background: `color-mix(in srgb, ${c} 14%, ${C.card})`,
        font: font(400, 15, 1.2),
        color: C.ink,
      }}
    >
      <b className="truncate font-semibold">10:00am Linh Tran</b>
      <span className="truncate" style={{ color: C.muted }}>
        Pedicure
      </span>
    </button>
  );
}

export function NowSpec({ state }: P) {
  const [min, setMin] = useState(20);
  const top = 24 + min;
  return (
    <span
      className="relative grid h-[88px] w-[288px] grid-cols-[56px_1fr]"
      onClick={() => !state && setMin((m) => (m >= 40 ? 0 : m + 5))}
    >
      <span />
      <span className="relative border-l" style={{ borderColor: C.line }}>
        <span
          className="absolute top-2 right-2 left-1 z-10 h-[72px] rounded-[8px] px-2 py-1"
          style={{
            borderLeft: `4px solid ${C.kim}`,
            background: `color-mix(in srgb, ${C.kim} 14%, ${C.card})`,
            font: font(600, 15, 1.2),
          }}
        >
          10:30am Priya Shah
        </span>
      </span>
      <span
        className="absolute right-0 left-[56px] border-t transition-[top] duration-300"
        style={{ top, borderColor: `color-mix(in srgb, ${C.accent} 55%, transparent)` }}
      />
      <span
        className="absolute left-1 h-5 rounded-full px-2 tabular-nums transition-[top] duration-300"
        style={{ top: top - 10, background: C.accent, color: C.cream, font: font(600, 13, 20 / 13) }}
      >
        10:{String(min).padStart(2, "0")}
      </span>
    </span>
  );
}

const TONES = {
  warn: ["#fff4e5", "#7a4100", "Closed on Sundays. Pick another day.", "Đóng cửa Chủ nhật. Chọn ngày khác."],
  info: [
    C.alt,
    C.ink,
    "You're offline. Bookings will save when you're back.",
    "Đang mất mạng. Lịch sẽ lưu khi có mạng.",
  ],
  bad: ["#fdecea", "#8a1c12", "Couldn't save. Try again.", "Không lưu được. Thử lại."],
  good: ["#e3f4ea", "#14532d", "Saved. We texted Linh.", "Đã lưu. Đã nhắn tin cho Linh."],
} as const;

export function NoticeSpec({ state }: P) {
  const t = useT();
  const keys = Object.keys(TONES) as (keyof typeof TONES)[];
  const [at, setAt] = useState(0);
  const k = (state as keyof typeof TONES) || keys[at]!;
  const [bg, fg, en, vi] = TONES[k];
  return (
    <button
      type="button"
      aria-live="polite"
      onClick={() => !state && setAt((v) => (v + 1) % keys.length)}
      className="block w-[288px] p-4 text-left transition-colors duration-200"
      style={{ background: bg, color: fg, font: font(500, 16, 1.5) }}
    >
      {t(en, vi)}
    </button>
  );
}

export function SheetSpec({ state }: P) {
  const t = useT();
  const [open, setOpen] = useState(state !== "closed");
  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex h-14 items-center rounded-full px-7 ${PRESS}`}
        style={{ background: C.ink, color: C.cream, font: font(600) }}
      >
        {t("Add booking", "Thêm lịch hẹn")}
      </button>
    );
  return (
    <span
      className="grid w-[288px] overflow-hidden motion-safe:starting:translate-y-4 motion-safe:starting:opacity-0 transition-[translate,opacity] duration-300"
      style={{ background: C.cream, boxShadow: "0 -8px 32px rgb(14 14 14 / 0.12)", font: font(400, 17, 1.3) }}
    >
      <span className="mx-auto mt-2 h-1 w-10 rounded-full" style={{ background: "#d9d4d1" }} />
      <span className="flex items-center gap-3 pt-2 pr-3 pb-1 pl-5">
        <b style={{ font: font(700, 20, 1.2) }}>{t("Add booking", "Thêm lịch hẹn")}</b>
        <button
          type="button"
          aria-label={t("Close", "Đóng")}
          onClick={() => !state && setOpen(false)}
          className={`ml-auto grid size-[52px] place-items-center rounded-full ${PRESS}`}
          style={{ background: C.alt }}
        >
          <Icon d="M6 6l12 12M18 6L6 18" size={24} />
        </button>
      </span>
      <span className="grid gap-4 px-5 pt-2 pb-6">
        <span
          className="flex h-[52px] items-center rounded-[12px] px-4"
          style={{ border: `2px solid ${C.field}`, background: C.card, color: C.muted }}
        >
          {t("Walk-in", "Khách walk-in")}
        </span>
      </span>
    </span>
  );
}

export function DialogSpec({ state }: P) {
  const t = useT();
  const [said, setSaid] = useState<string | null>(null);
  const b = `inline-flex h-14 items-center justify-center rounded-full ${PRESS}`;
  return (
    <span
      role="alertdialog"
      aria-label={t("Are you sure?", "Chắc chắn chưa?")}
      className="grid w-[320px] p-6"
      style={{
        border: `1px solid ${C.ink}`,
        background: C.cream,
        boxShadow: "0 16px 48px rgb(14 14 14 / 0.2)",
        font: font(400, 17, 1.4),
      }}
    >
      <b style={{ font: font(800, 20, 1.2) }}>{t("Are you sure?", "Chắc chắn chưa?")}</b>
      <span className="mt-2">
        {said ?? t("There may be a clash with this time:", "Giờ này có thể bị trùng:")}
      </span>
      <span className="mt-2 mb-4 pl-4 font-semibold">
        {t("June already has a customer.", "June đã có khách.")}
      </span>
      <span className="grid grid-cols-2 gap-3" style={{ font: font(600) }}>
        <button
          type="button"
          onClick={() => !state && setSaid(t("Nothing saved.", "Chưa lưu gì."))}
          className={b}
          style={{ border: `1px solid ${C.ink}` }}
        >
          {t("Back", "Quay lại")}
        </button>
        <button
          type="button"
          onClick={() => !state && setSaid(t("Saved anyway.", "Đã lưu."))}
          className={b}
          style={{ background: C.ink, color: C.cream }}
        >
          {t("Yes, save", "Có, lưu")}
        </button>
      </span>
    </span>
  );
}

export function TabBarSpec({ state }: P) {
  const t = useT();
  const [at, setAt] = useState(state === "settings" ? 2 : 0);
  const tabs: [string, string][] = [
    [
      t("Schedule", "Lịch"),
      "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
    ],
    [t("Add", "Thêm"), "M12 5v14M5 12h14"],
    [
      t("Settings", "Cài đặt"),
      "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
    ],
  ];
  return (
    <nav
      aria-label="Staff"
      className="grid w-[288px] grid-cols-3"
      style={{ boxShadow: `inset 0 1px ${C.line}`, background: C.card, font: font(600, 14, 1.15) }}
    >
      {tabs.map(([label, d], i) => (
        <button
          key={d}
          type="button"
          aria-current={at === i ? "page" : undefined}
          onClick={() => i !== 1 && setAt(i)}
          className={`grid h-16 content-center justify-items-center gap-1 px-1 ${PRESS} ${i === 1 ? "font-extrabold" : ""}`}
          style={{ color: i === 1 || at === i ? C.accent : C.muted }}
        >
          {i === 1 ? (
            <span
              className="grid h-8 w-10 place-items-center rounded-full text-white"
              style={{ background: C.accent }}
            >
              <Icon d={d} size={24} />
            </span>
          ) : (
            <span
              className="grid h-8 w-14 place-items-center rounded-full transition-colors duration-150"
              style={{ background: at === i ? C.soft : "transparent" }}
            >
              <Icon d={d} size={24} />
            </span>
          )}
          {label}
        </button>
      ))}
    </nav>
  );
}

export type Spec = {
  name: string;
  /** Where it sits in the sidebar, the way Hack Canada groups its components. */
  kind: "Actions" | "Inputs" | "Data" | "Feedback" | "Navigation";
  lede: string;
  Spec: (p: P) => ReactNode;
  /** States the Examples grid pins, by the label it shows. */
  states?: [string, string][];
  /** Property, value, and the salon's token for it (blank when it isn't one). */
  rows: [string, string, string][];
  use: string[];
  skip: string[];
  /** The parts the measured specimen labels, in reading order. */
  parts: string[];
  doText: string;
  dontText: string;
  /** The specimen's values written out as CSS. */
  code: string;
  /** Who can't use it if it's wrong, and what the size or line does about it. */
  a11y: string;
  /** The staff app screens it appears on. */
  usedIn: string;
};

/** Each staff-app component with its measured values, one docs page each. */
export const COMPONENTS: Spec[] = [
  {
    name: "Button",
    kind: "Actions",
    usedIn: "Add booking, Are you sure?",
    lede: "Fully round, 56 px tall in the staff app, in sentence case so tone marks have room.",
    Spec: ButtonSpec,
    states: [
      ["Primary", "primary"],
      ["Ghost", "ghost"],
      ["Disabled", "disabled"],
    ],
    rows: [
      ["Height", "56", ""],
      ["Sides", "28", ""],
      ["Radius", "999", ""],
      ["Type", "Hanken Grotesk 17 · 600", "--font-body"],
      ["Colour", "Ink fill, Cream text", "--ink, --bg"],
    ],
    use: ["To save, book or confirm something.", "For the one main action on a screen, in ink."],
    skip: ["To go to another page. Use a link.", "To pick one of a few options. Use chips."],
    parts: ["Label", "Fill", "Side padding"],
    doText: "One ink button per screen, with a ghost one beside it for the way back.",
    dontText: "Two ink buttons side by side. Nobody can tell which one saves.",
    code: `min-height: 56px;\npadding: 0 28px;\nborder-radius: 999px;\nbackground: var(--ink);\ncolor: var(--bg);\nfont: 600 1rem/1.15 var(--font-body);`,
    a11y: "56 px tall, over the 48 px minimum for anything you tap. Presses scale to 0.98 so a tap is felt.",
  },
  {
    name: "Chip",
    kind: "Inputs",
    usedIn: "Day, filters",
    lede: "A staff member with her colour dot, round because you tap it.",
    Spec: ChipSpec,
    states: [
      ["Free", "free"],
      ["Picked", "picked"],
      ["Disabled", "disabled"],
    ],
    rows: [
      ["Height", "52", ""],
      ["Sides", "16", ""],
      ["Dot to name", "8", ""],
      ["Stroke", "2 · Line", "--line"],
      ["Type", "Hanken Grotesk 17 · 600", "--font-body"],
    ],
    use: ["To show one tech's bookings, or everyone's.", "When the choices fit on one or two rows."],
    skip: ["For a yes or no. Use a switch.", "For one main action. Use a button."],
    parts: ["Colour dot", "Name", "Edge"],
    doText: "Put the name beside every colour dot.",
    dontText: "Tell techs apart by colour alone.",
    code: `min-height: 52px;\npadding: 0 16px;\ngap: 8px;\nborder: 2px solid var(--line);\nborder-radius: 999px;\nfont: 600 1rem/1 var(--font-body);`,
    a11y: "The name sits beside the colour dot, so no one is told apart by colour alone. Chips wrap, never scroll, so no name is hidden.",
  },
  {
    name: "Segmented control",
    kind: "Navigation",
    usedIn: "Day",
    lede: "Two views of the same day, List and By staff, on one cream track.",
    Spec: SegmentedSpec,
    states: [
      ["List", "list"],
      ["By staff", "staff"],
    ],
    rows: [
      ["Track padding", "4", ""],
      ["Item height", "48", ""],
      ["Item sides", "16", ""],
      ["Icon", "20", ""],
      ["Picked", "Card fill, shadow 0 1 4", "--surface"],
    ],
    use: ["To switch between two or three views of the same thing."],
    skip: ["To filter. Use chips.", "To go somewhere else. Use the tab bar."],
    parts: ["Track", "Picked item", "Icon and label"],
    doText: "Give each view an icon and a word.",
    dontText: "Use icons alone. 'Columns' means nothing to most techs.",
    code: `.seg { padding: 4px; border-radius: 999px; background: var(--bg-alt); }\n.seg button { min-height: 48px; padding: 0 16px; gap: 8px; }\n.seg [aria-checked='true'] { background: var(--surface); }`,
    a11y: "A radiogroup: arrow keys move between views, and the picked one is announced.",
  },
  {
    name: "Time chip",
    kind: "Inputs",
    usedIn: "Book, Add booking",
    lede: "One free time. Picked is burgundy, so it stands out from every other chip.",
    Spec: TimeChipSpec,
    states: [
      ["Picked", "picked"],
      ["None picked", "free"],
      ["Taken", "taken"],
    ],
    rows: [
      ["Height", "52", ""],
      ["Min width", "88", ""],
      ["Gap", "8", ""],
      ["Type", "Hanken 17 · 600, tabular", "--font-body"],
      ["Picked", "Burgundy fill, Cream text", "--accent"],
    ],
    use: ["To pick a start time from the free ones."],
    skip: ["For a time that isn't on the grid. Use the wheel picker."],
    parts: ["Picked chip", "Free chip", "Gap"],
    doText: "Group times by morning, afternoon and evening.",
    dontText: "Show taken times. Hide them, so every chip can be tapped.",
    code: `display: grid;\ngrid-template-columns: repeat(auto-fill, minmax(88px, 1fr));\ngap: 8px;\n.chip[aria-pressed='true'] { background: var(--accent); }`,
    a11y: "Tabular figures keep the times lined up, and the picked chip is aria-pressed.",
  },
  {
    name: "Day picker",
    kind: "Inputs",
    usedIn: "Day",
    lede: "A strip of days you swipe. Today's date is ink, past days fade.",
    Spec: DaySpec,
    states: [
      ["Today", "today"],
      ["Past days fade", "past"],
    ],
    rows: [
      ["Width", "60", ""],
      ["Padding", "8 top and bottom", ""],
      ["Gap", "4", ""],
      ["Radius", "12", "--radius"],
      ["Picked", "Ink fill, white text", "--ink"],
    ],
    use: ["To jump to another day in the staff app."],
    skip: ["To pick a date months away. Use the wheel picker."],
    parts: ["Weekday", "Date", "Picked fill"],
    doText: "Snap the strip so a day is never half off the edge.",
    dontText: "Show the weekday alone. Techs think in dates.",
    code: `.d { width: 60px; padding: 8px 0; gap: 4px; border-radius: 12px; }\n.d[aria-pressed='true'] { background: var(--ink); color: #fff; }`,
    a11y: "60 by 60 px, and each day is a button that says its full date to screen readers.",
  },
  {
    name: "Service tile",
    kind: "Inputs",
    usedIn: "Add booking",
    lede: "A service and how long it takes for that tech. You can pick more than one.",
    Spec: ServiceSpec,
    states: [
      ["One picked", "one"],
      ["Two picked", "both"],
      ["None", "none"],
    ],
    rows: [
      ["Min height", "56", ""],
      ["Padding", "8 · 12", ""],
      ["Gap", "8", ""],
      ["Radius", "12", "--radius"],
      ["Picked", "Burgundy edge, soft fill", "--accent, --accent-soft"],
    ],
    use: ["To pick the services in one booking."],
    skip: ["For one choice only. Use chips."],
    parts: ["Name", "Minutes", "Edge"],
    doText: "Show minutes for the picked tech, so the length is never a guess.",
    dontText: "Show prices here. Techs set the length; the till sets the price.",
    code: `min-height: 56px;\npadding: 8px 12px;\ngap: 8px;\nborder: 2px solid var(--line);\nborder-radius: 12px;\n[aria-pressed='true'] { border-color: var(--accent); }`,
    a11y: "Picked tiles change edge and fill, not colour alone, and each one is aria-pressed.",
  },
  {
    name: "Field",
    kind: "Inputs",
    usedIn: "Add booking",
    lede: "12 px corners, for controls too tall to be pills.",
    Spec: FieldSpec,
    states: [
      ["Empty", "empty"],
      ["Filled", "filled"],
      ["Error", "error"],
    ],
    rows: [
      ["Height", "52", ""],
      ["Padding", "12 · 16", ""],
      ["Radius", "12", "--radius"],
      ["Stroke", "2 · Field", ""],
      ["Focus", "Ink edge, 4 px soft ring", "--accent"],
    ],
    use: ["To type a name, a phone number or a note."],
    skip: ["To pick from set options. Use chips."],
    parts: ["Text", "Edge", "Corner"],
    doText: "Keep the label above the field, where it stays while you type.",
    dontText: "Use the hint inside the field as its only label.",
    code: `min-height: 52px;\npadding: 12px 16px;\nborder: 2px solid #c2b29d;\nborder-radius: 12px;\n:focus { border-color: var(--ink); box-shadow: 0 0 0 4px rgb(135 19 62 / 0.18); }`,
    a11y: "52 px tall. Errors turn the edge red and add text, so it isn't colour alone.",
  },
  {
    name: "Switch",
    kind: "Inputs",
    usedIn: "Book",
    lede: "One yes or no that takes effect straight away, like 'Any staff'.",
    Spec: SwitchSpec,
    states: [
      ["On", "on"],
      ["Off", "off"],
    ],
    rows: [
      ["Track", "48 × 28", ""],
      ["Knob", "20, 4 in", ""],
      ["Travel", "20", ""],
      ["Label gap", "16", ""],
      ["Motion", "200 ms", "--ease"],
    ],
    use: ["For a setting that applies the moment you flip it."],
    skip: ["For a choice you confirm later. Use a checkbox."],
    parts: ["Label", "Track", "Knob"],
    doText: "Make the whole row the switch, label and all.",
    dontText: "Make only the 28 px knob tappable.",
    code: `.switch { width: 48px; height: 28px; border-radius: 999px; }\n.switch span { top: 4px; left: 4px; width: 20px; height: 20px; }\n[aria-checked='true'] .switch span { transform: translateX(20px); }`,
    a11y: "role=switch with aria-checked, and the whole row is the target, not just the track.",
  },
  {
    name: "Wheel picker",
    kind: "Inputs",
    usedIn: "Add booking, Move",
    lede: "Date and time on wheels that snap, like the phone's own clock.",
    Spec: WheelSpec,
    states: [
      ["10:20", "mid"],
      ["10:10", "early"],
    ],
    rows: [
      ["Row", "56", ""],
      ["Rows shown", "5", ""],
      ["Band", "Stroke 2 · Ink · Radius 12", "--ink"],
      ["Type", "Hanken 20 · 500, tabular", "--font-body"],
      ["Fade", "Mask, 32% to 68%", ""],
    ],
    use: ["To pick any time, not just the free ones.", "To move a booking to another day."],
    skip: ["To pick from a few free times. Use time chips."],
    parts: ["Rows", "Band", "Fade"],
    doText: "Snap every row into the band.",
    dontText: "Let the wheel stop between two rows.",
    code: `.wheel { height: calc(56px * 5); }\n.band { top: 112px; height: 56px; border: 2px solid var(--ink); border-radius: 12px; }\n.scroller { scroll-snap-type: y mandatory; }`,
    a11y: "Every row is also a button, so keyboard and screen-reader users can pick without scrolling.",
  },
  {
    name: "Appointment card",
    kind: "Data",
    usedIn: "Day, List",
    lede: "One booking in the list: time first, then the tech's colour, then who and what.",
    Spec: CardSpec,
    states: [
      ["Booked", "booked"],
      ["No-show", "no-show"],
    ],
    rows: [
      ["Padding", "16", ""],
      ["Columns", "80 time · 8 colour", ""],
      ["Gap", "16", ""],
      ["Stroke", "1 · Ink", "--hair"],
      ["Radius", "0, square", ""],
    ],
    use: ["To show one booking in the List view."],
    skip: ["For something you pick. Use a chip or a tile."],
    parts: ["Time", "Staff colour", "Customer, service and tech", "Hairline"],
    doText: "Put the time first, so a glance down the column reads the day.",
    dontText: "Squeeze the time column. '12:35pm' needs about 70 px at 17 px.",
    code: `display: grid;\ngrid-template-columns: 80px 8px 1fr;\ngap: 16px;\npadding: 16px;\nborder: 1px solid var(--hair);\nbackground: var(--surface);`,
    a11y: "The whole card is one button that opens the booking, and the tech's name is written, not just coloured.",
  },
  {
    name: "Timeline booking",
    kind: "Data",
    usedIn: "Day, By staff",
    lede: "A booking on the timeline, as tall as it is long, in its tech's colour.",
    Spec: BlockSpec,
    states: [
      ["June", "june"],
      ["Kim", "kim"],
    ],
    rows: [
      ["Edge", "4, the tech's colour", ""],
      ["Padding", "4 · 8", ""],
      ["Inset", "4 each side", ""],
      ["Radius", "0, square", ""],
      ["Fill", "Tech colour at 14%", ""],
    ],
    use: ["To show a booking in the By staff view."],
    skip: ["When the day has one tech. The list reads faster."],
    parts: ["Colour edge", "Time and name", "Service"],
    doText: "Cut long names with an ellipsis, and keep the time.",
    dontText: "Wrap text out of the block. It covers the next booking.",
    code: `position: absolute;\nleft: 4px; right: 4px;\npadding: 4px 8px;\nborder-left: 4px solid var(--c);\nbackground: color-mix(in srgb, var(--c) 14%, var(--surface));`,
    a11y: "Each block is a button named with its time, customer and service. No-shows also fade and say so.",
  },
  {
    name: "Now marker",
    kind: "Data",
    usedIn: "Day, By staff",
    lede: "The time in a pill in the gutter, and a hairline that runs behind the bookings, not over them.",
    Spec: NowSpec,
    rows: [
      ["Gutter", "56", ""],
      ["Pill", "20 high, 8 sides", ""],
      ["Line", "1 · Burgundy at 55%", "--accent"],
      ["Layer", "Behind bookings", ""],
      ["Type", "Hanken 13 · 600, tabular", ""],
    ],
    use: ["Once, on today's timeline."],
    skip: ["On any other day."],
    parts: ["Time pill", "Hairline", "Booking on top"],
    doText: "Say the time. A line alone makes you guess.",
    dontText: "Draw a thick line over the bookings. It cuts through names.",
    code: `.now { left: var(--gut); border-top: 1px solid color-mix(in srgb, var(--accent) 55%, transparent); z-index: 0; }\n.now span { height: 20px; padding: 0 8px; border-radius: 999px; }`,
    a11y: "Decorative: the time is in the page title too, so the marker is hidden from screen readers.",
  },
  {
    name: "Notice",
    kind: "Feedback",
    usedIn: "Book, Add booking, Day",
    lede: "One line about what's happening, tinted by what it means.",
    Spec: NoticeSpec,
    states: [
      ["Warn", "warn"],
      ["Info", "info"],
      ["Bad", "bad"],
      ["Good", "good"],
    ],
    rows: [
      ["Padding", "16", ""],
      ["Radius", "0, square", ""],
      ["Info", "Cream Alt fill", "--bg-alt"],
      ["Warn", "#fff4e5 · #7a4100", ""],
      ["Bad · Good", "#fdecea · #e3f4ea", "--danger, --ok"],
    ],
    use: ["For something the tech should know before going on: closed, offline, a clash."],
    skip: ["For an error on one field. Put it under the field."],
    parts: ["Tint", "Text"],
    doText: "Say what to do next in the same notice.",
    dontText: "Stack two notices. Merge them into one.",
    code: `.notice { padding: 16px; background: var(--bg-alt); }\n.notice.warn { background: #fff4e5; color: #7a4100; }`,
    a11y: "Text, not just tint, carries the meaning, and every tint passes 4.5:1 with its text colour.",
  },
  {
    name: "Sheet",
    kind: "Feedback",
    usedIn: "Add booking, Booking",
    lede: "Rises from the bottom for a task in the middle of the day, so the day stays behind it.",
    Spec: SheetSpec,
    states: [
      ["Open", "open"],
      ["Closed", "closed"],
    ],
    rows: [
      ["Radius", "0, square", ""],
      ["Grabber", "40 × 4, 8 from top", ""],
      ["Close", "52, round", ""],
      ["Body", "8 · 20 · 24, gap 16", ""],
      ["Motion", "Rises in 250 ms", "--ease"],
    ],
    use: ["To add or edit a booking without leaving the day."],
    skip: ["For a yes or no. Use the confirm dialog."],
    parts: ["Grabber", "Title", "Close", "Body"],
    doText: "Keep the close button at the top right, 52 px, every time.",
    dontText: "Hide close behind a swipe only.",
    code: `.sheet { max-height: 92dvh; background: var(--surface); }\n.grab { width: 40px; height: 4px; margin: 8px auto 0; }\n.x { width: 52px; height: 52px; }\n.body { padding: 8px 20px 24px; gap: 16px; }`,
    a11y: "A modal dialog: focus moves in, stays in, and Escape closes it.",
  },
  {
    name: "Confirm dialog",
    kind: "Feedback",
    usedIn: "Add booking, Move",
    lede: "'Are you sure?' on top of the sheet, only when a save breaks a rule.",
    Spec: DialogSpec,
    states: [["Clash", "clash"]],
    rows: [
      ["Width", "Up to 420", ""],
      ["Padding", "24", ""],
      ["Radius", "0, ink hairline", "--hair"],
      ["Buttons", "Two equal columns, gap 12", ""],
      ["Motion", "Pops in 200 ms", "--ease"],
    ],
    use: ["Before saving a clash, a closed day or a tech who's away."],
    skip: ["For every save. If it always asks, nobody reads it."],
    parts: ["Title", "What clashes", "Back", "Yes, save"],
    doText: "List exactly what clashes, so the answer is easy.",
    dontText: "Ask 'Are you sure?' with nothing under it.",
    code: `dialog { width: min(92vw, 420px); padding: 24px; border: 1px solid var(--hair); }\n.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }`,
    a11y: "Focus starts on the dialog, Escape is Back, and both buttons are 56 px.",
  },
  {
    name: "Tab bar",
    kind: "Navigation",
    usedIn: "Every staff screen",
    lede: "Three tabs under the thumb. Sideways it becomes a rail on the phone's bottom edge.",
    Spec: TabBarSpec,
    states: [
      ["Schedule", "schedule"],
      ["Settings", "settings"],
    ],
    rows: [
      ["Tab height", "64", ""],
      ["Icon to label", "4", ""],
      ["Add pill", "40 × 32", ""],
      ["Current", "Pink pill, 56 × 32", "--accent-soft"],
      ["Edge", "1 · Line, top", "--line"],
      ["Sideways", "64 rail, on the bottom edge", ""],
    ],
    use: ["To move between Schedule, Add and Settings."],
    skip: ["For actions inside a screen. Use buttons."],
    parts: ["Icon", "Label", "Add pill", "Current tab"],
    doText: "Keep Add in the middle, in burgundy, the one tab that does something.",
    dontText: "Put the rail by the camera when the phone is sideways.",
    code: `.tabbar { grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); }\n.tabbar a { min-height: 64px; padding: 8px 4px; gap: 4px; }\n.plus { width: 40px; height: 32px; border-radius: 999px; }`,
    a11y: "A nav landmark; the current tab has aria-current=page, and every tab has a word, not just an icon.",
  },
];

/** The 4 px spacing step, each token drawn to size. */
export function SpacingScale({ on }: { on: boolean }) {
  const steps = [4, 8, 12, 16, 20, 24, 32];
  return (
    <ul className="flex flex-wrap items-end gap-x-6 gap-y-5">
      {steps.map((px) => (
        <li key={px} className="flex flex-col items-start gap-2">
          <span className="block" style={{ width: px, height: px, background: "rgb(242 72 34 / 0.85)" }} />
          <span className="text-[13px] leading-[1.3]">
            <span className="tabular-nums">{px}</span>
            {on && <span className="block text-muted">{px / 4} × 4</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
