import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/content/contact";
import type { Audit as AuditData } from "@/content/letters";
import { WORK } from "./Letter";

function Line({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 border-t border-rule py-4 sm:grid-cols-[88px_minmax(0,1fr)]">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** Their own screen, cropped from a public page. */
export function Today(p: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  /** A web page, not a phone: takes both columns. */
  wide?: boolean;
}) {
  return (
    <figure className={p.wide ? "w-full sm:col-span-2" : "w-full max-w-[320px]"}>
      <figcaption className="mb-3 text-[15px] leading-[1.4] text-muted">{p.label}</figcaption>
      <Image
        src={p.src}
        alt={p.alt}
        width={p.width}
        height={p.height}
        sizes={p.wide ? "(min-width: 640px) 680px, 100vw" : "320px"}
        className={`h-auto w-full ${p.wide ? "rounded-[14px]" : "rounded-b-[26px] rounded-t-[52px]"}`}
      />
    </figure>
  );
}

/** A short product audit for one startup: what's wrong today, the change, what could go wrong, how to tell. */
export function Audit({ audit }: { audit: AuditData }) {
  const pad = "px-[var(--gutter)]";
  return (
    <div className="text-[17px] leading-[1.5]">
      <header
        className={`${pad} grid gap-x-[clamp(40px,7vw,112px)] gap-y-10 pb-[clamp(48px,8vh,88px)] pt-[clamp(32px,6vh,72px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
      >
        <div>
          <p className="text-muted">product audit for {audit.company.toLowerCase()}</p>
          <h1 className="mt-4 max-w-[15em] text-[clamp(34px,4.2vw,64px)] leading-[1.03]">{audit.title}</h1>
        </div>
        <div className="flex flex-col gap-4 lg:pt-9">
          {audit.intro}
          <p>
            <a
              className="u-metal"
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(audit.company)}`}
            >
              {CONTACT.email}
            </a>
          </p>
        </div>
      </header>

      {audit.findings.map((f, i) => (
        <section key={f.title} className={`${pad} border-t border-ink/70 py-[clamp(48px,8vh,88px)]`}>
          <div className="grid gap-x-[clamp(40px,5vw,80px)] gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h2 className="text-[clamp(26px,2.4vw,36px)] leading-[1.12]">
                {i + 1}. {f.title}
              </h2>
              <dl className="mt-7">
                <Line label="today">{f.today}</Line>
                <Line label="change">{f.change}</Line>
                <Line label="risk">{f.risk}</Line>
                <Line label="measure">{f.measure}</Line>
              </dl>
            </div>
            <div className="mx-auto grid w-full max-w-[320px] content-start gap-x-6 gap-y-8 sm:max-w-[680px] sm:grid-cols-2">
              {f.mock}
            </div>
          </div>
        </section>
      ))}

      <section className={`${pad} border-t border-ink/70 py-[clamp(48px,8vh,88px)]`}>
        <div className="grid gap-x-[clamp(40px,5vw,80px)] gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(26px,2.4vw,36px)] leading-[1.12]">smaller things</h2>
            <ul className="mt-7">
              {audit.smaller.map((s, i) => (
                <li key={i} className="border-t border-rule py-4">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[clamp(26px,2.4vw,36px)] leading-[1.12]">why me</h2>
            <ul className="mt-7">
              {audit.me.map((s, i) => (
                <li key={i} className="border-t border-rule py-4">
                  {s}
                </li>
              ))}
            </ul>
            <p className="border-t border-rule pt-4">
              see{" "}
              {audit.work.map((key, i) => {
                const w = WORK[key];
                const out = w.href.startsWith("http");
                return (
                  <span key={key}>
                    {i > 0 && " and "}
                    <Link className="u-metal" href={w.href} target={out ? "_blank" : undefined}>
                      {w.text}
                    </Link>
                  </span>
                );
              })}
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
