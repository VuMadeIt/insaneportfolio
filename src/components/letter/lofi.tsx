/**
 * Lo-fi parts for the product mockups on /for/<slug>. Grey on white on purpose: black marks the one
 * thing that changed, and nothing here is meant to look finished.
 */

/** One screen, as tall as what's in it. */
export function Screen({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="w-full max-w-[320px]">
      <figcaption className="mb-3 text-[15px] leading-[1.4] text-muted">{label}</figcaption>
      <div className="flex flex-col gap-4 rounded-[26px] border-[1.5px] border-ink bg-white p-5 text-[15px] leading-[1.4] text-[#111] [font-family:Helvetica,Arial,sans-serif]">
        {children}
      </div>
    </figure>
  );
}

/** Where a photo goes. */
export function Photo({ label, className = "h-28" }: { label: string; className?: string }) {
  return (
    <div
      className={`grid place-items-center rounded-[14px] bg-[#e9e9e9] text-[13px] text-[#5c5c5c] ${className}`}
    >
      {label}
    </div>
  );
}

/** A label with a value on the other side. */
export function Row({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <div
      className={`flex min-h-11 items-center justify-between gap-3 border-b border-[#e3e3e3] py-1.5 last:border-0 ${strong ? "font-bold" : ""}`}
    >
      {children}
    </div>
  );
}

/** Text that sits under or beside something. */
export function Small({ children }: { children: React.ReactNode }) {
  return <span className="block text-[13px] font-normal leading-[1.4] text-[#5c5c5c]">{children}</span>;
}

const button =
  "h-11 w-full rounded-full px-4 text-[15px] font-bold transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export function Button({
  children,
  quiet,
  ...rest
}: { quiet?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`${button} ${quiet ? "border-[1.5px] border-[#111] bg-white" : "bg-[#111] text-white disabled:bg-[#e9e9e9] disabled:text-[#5c5c5c]"}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Minus, value, plus. */
export function Stepper(p: {
  label: string;
  value: string;
  onLess: () => void;
  onMore: () => void;
  off?: boolean;
}) {
  const b =
    "grid h-11 w-11 place-items-center rounded-full border border-[#bbb] text-[19px] leading-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-black";
  return (
    <Row>
      <span>{p.label}</span>
      <span className="flex items-center gap-1">
        <button
          type="button"
          className={b}
          disabled={p.off}
          onClick={p.onLess}
          aria-label={`${p.label}, less`}
        >
          −
        </button>
        <span className="w-[62px] text-center font-bold tabular-nums">{p.value}</span>
        <button
          type="button"
          className={b}
          disabled={p.off}
          onClick={p.onMore}
          aria-label={`${p.label}, more`}
        >
          +
        </button>
      </span>
    </Row>
  );
}

/** Steps in order, with the ones that already happened filled in. */
export function Steps({ items }: { items: { text: string; when: string; done?: boolean; now?: boolean }[] }) {
  return (
    <ol className="flex flex-col">
      {items.map((s, i) => (
        <li key={s.text} className="relative flex gap-3 pb-4 last:pb-0">
          {i < items.length - 1 && (
            <span className="absolute bottom-0 left-[6px] top-3 w-[1.5px] bg-[#cfcfcf]" />
          )}
          <span
            className={`relative mt-[3px] h-[13px] w-[13px] shrink-0 rounded-full border-[1.5px] border-[#111] ${s.done ? "bg-[#111]" : "bg-white"}`}
          />
          <span className={s.now ? "font-bold" : ""}>
            {s.text}
            <Small>{s.when}</Small>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Looks like a button, isn't one: for screens that only show a state. */
export function Mock({ children, quiet }: { children: React.ReactNode; quiet?: boolean }) {
  return (
    <span
      className={`grid h-11 place-items-center rounded-full px-4 text-[15px] font-bold ${quiet ? "border-[1.5px] border-[#111]" : "bg-[#111] text-white"}`}
    >
      {children}
    </span>
  );
}
