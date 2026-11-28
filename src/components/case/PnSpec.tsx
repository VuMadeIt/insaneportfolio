"use client";

import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/**
 * Hack Canada's Spec, for Passion Nails: redlines measured from the live specimen (size, padding,
 * gap, radius, type and any element marked data-spec="name"), then a readout that ticks every
 * value on the 4 px grid. Small specimens zoom 2x; every number is divided back to real CSS px.
 */
type Box = { x: number; y: number; w: number; h: number };
type Measure = {
  box: Box;
  pad: { t: number; r: number; b: number; l: number };
  radius: number;
  gap: { box: Box; value: number } | null;
  marks: (Box & { name: string })[];
  font: string | null;
  size: { w: number; h: number };
};

const SPEC = "#d1373d";
const SOFT = "rgb(209 55 61 / 0.12)";
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, monospace";
const r = Math.round;
const onGrid = (v: number) => v % 4 === 0;

function Tag({ children, style }: { children: ReactNode; style: CSSProperties }) {
  return (
    <span
      className="absolute z-10 rounded-[4px] px-1 text-[11px] leading-4 whitespace-nowrap text-white tabular-nums"
      style={{ background: SPEC, fontFamily: MONO, ...style }}
    >
      {children}
    </span>
  );
}

function Readout({
  label,
  value,
  grid,
  hug,
}: {
  label: string;
  value: string;
  grid?: boolean;
  hug?: boolean;
}) {
  return (
    <div className="flex min-w-12 flex-col gap-1">
      <dt className="text-[14px] leading-6 text-[#5c5148] capitalize">{label}</dt>
      <dd className="flex items-center gap-1 text-[14px] font-bold tabular-nums" style={{ fontFamily: MONO }}>
        {value}
        {hug ? (
          <span className="rounded-[4px] bg-[#ece0cf] px-1 text-[11px] font-medium text-[#5c5148]">hug</span>
        ) : grid === undefined ? null : grid ? (
          <span className="text-[#1d7a46]" aria-label="on the grid">
            ✓
          </span>
        ) : (
          <span className="text-[#b45309]" aria-label="off the grid">
            !
          </span>
        )}
      </dd>
    </div>
  );
}

export function PnSpec({ children, label }: { children: ReactNode; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<Measure | null>(null);
  const [on, setOn] = useState(true);
  const [grid, setGrid] = useState(false);
  const [z, setZ] = useState(1);

  const measure = useCallback(() => {
    const w = wrap.current;
    let target = holder.current?.firstElementChild as HTMLElement | null;
    if (target?.hasAttribute("data-m")) target = target.firstElementChild as HTMLElement | null;
    if (!w || !target) return;
    const o = w.getBoundingClientRect();
    // The inline docs window is scaled down; measure in the specimen's own CSS px.
    const k = o.width / w.offsetWidth || 1;
    const rel = (el: Element): Box => {
      const b = el.getBoundingClientRect();
      return { x: (b.left - o.left) / k, y: (b.top - o.top) / k, w: b.width / k, h: b.height / k };
    };
    const cs = getComputedStyle(target);
    const box = rel(target);
    const natural = box.w / z;
    const ws = getComputedStyle(w);
    // Leave room for the height tag on the left and the radius tag on the right.
    const avail = w.clientWidth - Math.max(112, parseFloat(ws.paddingLeft) + parseFloat(ws.paddingRight));
    let want = natural <= 160 && w.clientWidth > natural * 2 + 160 ? 2 : 1;
    if (natural * want > avail + 0.5) want = Math.floor((avail / natural) * 20) / 20;
    if (Math.abs(want - z) > 0.001) {
      setZ(want);
      return;
    }
    const pad = {
      t: parseFloat(cs.paddingTop),
      r: parseFloat(cs.paddingRight),
      b: parseFloat(cs.paddingBottom),
      l: parseFloat(cs.paddingLeft),
    };
    let gap: Measure["gap"] = null;
    const kids = Array.from(target.children).filter((k) => getComputedStyle(k).display !== "none");
    const g = parseFloat(cs.columnGap) || parseFloat(cs.rowGap) || 0;
    if (g > 0 && kids.length > 1 && (cs.display.includes("flex") || cs.display.includes("grid"))) {
      const a = rel(kids[0]!);
      const b = rel(kids[1]!);
      if (b.x >= a.x + a.w - 0.5) {
        gap = {
          value: r((b.x - (a.x + a.w)) / z),
          box: { x: a.x + a.w, y: Math.min(a.y, b.y), w: b.x - (a.x + a.w), h: Math.max(a.h, b.h) },
        };
      } else if (b.y >= a.y + a.h - 0.5) {
        gap = {
          value: r((b.y - (a.y + a.h)) / z),
          box: { x: Math.min(a.x, b.x), y: a.y + a.h, w: Math.max(a.w, b.w), h: b.y - (a.y + a.h) },
        };
      }
    }
    const marks = Array.from(target.querySelectorAll<HTMLElement>("[data-spec]")).map((el) => ({
      ...rel(el),
      name: el.dataset.spec ?? "",
    }));
    const textEl =
      Array.from(target.querySelectorAll<HTMLElement>("*")).find((el) =>
        Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim()),
      ) ?? target;
    const ts = getComputedStyle(textEl);
    const lh = parseFloat(ts.lineHeight);
    const font = `${r(parseFloat(ts.fontSize))}/${lh ? r(lh) : "normal"} · ${ts.fontWeight}`;
    setM({
      box,
      pad,
      radius: parseFloat(cs.borderTopLeftRadius) || 0,
      gap,
      marks,
      font,
      size: { w: target.offsetWidth, h: target.offsetHeight },
    });
  }, [z]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    const t = holder.current?.firstElementChild;
    if (t) ro.observe(t);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (
        e.key.toLowerCase() === "g" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !/INPUT|TEXTAREA|SELECT/.test(t.tagName)
      ) {
        if (wrap.current?.offsetParent) setGrid((v) => !v);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  const b = m?.box;
  const P = m ? { t: m.pad.t * z, r: m.pad.r * z, b: m.pad.b * z, l: m.pad.l * z } : null;
  const realW = m?.size.w ?? 0;
  const realH = m?.size.h ?? 0;
  const cell = 4 * z;
  const line = "rgb(209 55 61 / 0.14)";

  return (
    <figure data-pn-spec className="mt-4 overflow-hidden rounded-[16px] border border-ink/15 bg-[#fbf7f1]">
      <div className="flex h-10 items-center gap-4 border-b border-ink/15 px-4">
        <span className="min-w-0 truncate text-[14px] text-[#5c5148]">{label}</span>
        {z !== 1 && (
          <span
            className="shrink-0 rounded-[4px] px-1 text-[11px] whitespace-nowrap"
            style={{ background: SOFT, color: "#a8262b", fontFamily: MONO }}
          >
            {z}× zoom
          </span>
        )}
        <label className="ml-auto flex shrink-0 cursor-pointer items-center gap-2 text-[14px] text-[#5c5148]">
          <input
            type="checkbox"
            checked={grid}
            onChange={(e) => setGrid(e.target.checked)}
            className="accent-[#d1373d]"
          />
          <span className="sr-only @md:not-sr-only">Grid</span>
        </label>
        <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[14px] text-[#5c5148]">
          <input
            type="checkbox"
            checked={on}
            onChange={(e) => setOn(e.target.checked)}
            className="accent-[#d1373d]"
          />
          <span className="sr-only @md:not-sr-only">Measurements</span>
        </label>
      </div>
      <div
        ref={wrap}
        className="relative flex min-h-40 items-center justify-center overflow-hidden py-12 pr-12 pl-16"
        style={
          grid
            ? {
                backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
                backgroundSize: `${cell}px ${cell}px`,
              }
            : undefined
        }
      >
        <div
          ref={holder}
          className="relative shrink-0"
          style={
            z !== 1
              ? { transform: `scale(${z})`, margin: `${((z - 1) * realH) / 2}px ${((z - 1) * realW) / 2}px` }
              : undefined
          }
        >
          {children}
        </div>
        {on && m && b && P && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="absolute border-x"
              style={{ borderColor: SPEC, left: b.x, top: b.y - 24, width: b.w, height: 8 }}
            >
              <div className="absolute inset-x-0 top-1/2 border-t" style={{ borderColor: SPEC }} />
            </div>
            <Tag style={{ left: b.x + b.w / 2, top: b.y - 48, transform: "translateX(-50%)" }}>{realW}</Tag>
            <div
              className="absolute border-y"
              style={{ borderColor: SPEC, left: b.x - 24, top: b.y, width: 8, height: b.h }}
            >
              <div className="absolute inset-y-0 left-1/2 border-l" style={{ borderColor: SPEC }} />
            </div>
            <Tag style={{ left: b.x - 32, top: b.y + b.h / 2, transform: "translate(-100%, -50%)" }}>
              {realH}
            </Tag>
            {m.radius > 0 && (
              <>
                <div
                  className="absolute border-t border-r border-dashed"
                  style={{
                    borderColor: SPEC,
                    left: b.x + b.w - Math.min(m.radius * z, b.h / 2),
                    top: b.y,
                    width: Math.min(m.radius * z, b.h / 2),
                    height: Math.min(m.radius * z, b.h / 2),
                    borderTopRightRadius: m.radius * z,
                  }}
                />
                <Tag style={{ left: b.x + b.w + 8, top: b.y - 24 }}>
                  R {m.radius >= 999 ? "pill" : r(m.radius)}
                </Tag>
              </>
            )}
            {P.t > 0 && (
              <div
                className="absolute"
                style={{ background: SOFT, left: b.x, top: b.y, width: b.w, height: P.t }}
              />
            )}
            {P.b > 0 && (
              <div
                className="absolute"
                style={{ background: SOFT, left: b.x, top: b.y + b.h - P.b, width: b.w, height: P.b }}
              />
            )}
            {P.l > 0 && (
              <div
                className="absolute"
                style={{ background: SOFT, left: b.x, top: b.y + P.t, width: P.l, height: b.h - P.t - P.b }}
              />
            )}
            {P.r > 0 && (
              <div
                className="absolute"
                style={{
                  background: SOFT,
                  left: b.x + b.w - P.r,
                  top: b.y + P.t,
                  width: P.r,
                  height: b.h - P.t - P.b,
                }}
              />
            )}
            {P.l >= 16 && (
              <Tag style={{ left: b.x + P.l / 2, top: b.y + b.h / 2, transform: "translate(-50%,-50%)" }}>
                {r(m.pad.l)}
              </Tag>
            )}
            {P.r >= 16 && (
              <Tag
                style={{ left: b.x + b.w - P.r / 2, top: b.y + b.h / 2, transform: "translate(-50%,-50%)" }}
              >
                {r(m.pad.r)}
              </Tag>
            )}
            {m.gap && m.gap.value > 0 && (
              <div
                className="absolute opacity-70"
                style={{
                  background: `repeating-linear-gradient(45deg, ${SPEC} 0 1px, transparent 1px 4px)`,
                  left: m.gap.box.x,
                  top: m.gap.box.y,
                  width: m.gap.box.w,
                  height: m.gap.box.h,
                }}
              />
            )}
            {m.marks.map((k, i) => (
              <div
                key={i}
                className="absolute border border-dashed"
                style={{ borderColor: SPEC, left: k.x, top: k.y, width: k.w, height: k.h }}
              />
            ))}
          </div>
        )}
      </div>
      {m && (
        <dl className="flex flex-wrap gap-x-8 gap-y-4 border-t border-ink/15 px-6 py-4">
          <Readout label="Width" value={`${realW}`} grid={onGrid(realW)} hug={!onGrid(realW)} />
          <Readout label="Height" value={`${realH}`} grid={onGrid(realH)} />
          <Readout
            label="Padding"
            value={
              m.pad.t === m.pad.b && m.pad.l === m.pad.r
                ? m.pad.t === m.pad.l
                  ? `${r(m.pad.t)}`
                  : `${r(m.pad.t)} ${r(m.pad.l)}`
                : `${r(m.pad.t)} ${r(m.pad.r)} ${r(m.pad.b)} ${r(m.pad.l)}`
            }
            grid={[m.pad.t, m.pad.r, m.pad.b, m.pad.l].every(onGrid)}
          />
          {m.gap && <Readout label="Gap" value={`${m.gap.value}`} grid={onGrid(m.gap.value)} />}
          <Readout
            label="Radius"
            value={m.radius >= 999 ? "pill" : `${r(m.radius)}`}
            grid={m.radius >= 999 || onGrid(r(m.radius))}
          />
          {m.font && <Readout label="Type" value={m.font} />}
          {m.marks
            .filter((k, i, all) => all.findIndex((x) => x.name === k.name) === i)
            .map((k, i) => (
              <Readout
                key={`${k.name}-${i}`}
                label={k.name}
                value={`${r(k.w / z)}×${r(k.h / z)}`}
                grid={onGrid(r(k.w / z)) && onGrid(r(k.h / z))}
              />
            ))}
        </dl>
      )}
    </figure>
  );
}
