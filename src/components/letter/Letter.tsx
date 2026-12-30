import Image from "next/image";
import Link from "next/link";
import { ExhibitMedia } from "@/components/ExhibitMedia";
import { CONTACT } from "@/content/contact";
import type { Letter as LetterData } from "@/content/letters";
import { projects } from "@/content/projects";
import { Stage } from "./Stage";

/** A small heading inside a letter. */
export function H({ children }: { children: React.ReactNode }) {
  return <h2 className="pt-6 text-[clamp(23px,1.8vw,28px)] leading-[1.2]">{children}</h2>;
}

/** A link inside a sentence. */
export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="u-metal" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** Someone else's words, with where they come from. */
export function Quote({ from, children }: { from: string; children: React.ReactNode }) {
  return (
    <blockquote className="border-l-[1.5px] border-ink pl-5">
      <p>{children}</p>
      <footer className="mt-1 text-[15px] text-muted">{from}</footer>
    </blockquote>
  );
}

/** A screenshot of the thing the paragraph talks about. */
export function Shot(p: { src: string; alt: string; width: number; height: number; caption: string }) {
  return (
    <figure className="py-2">
      <Image
        src={p.src}
        alt={p.alt}
        width={p.width}
        height={p.height}
        sizes="(min-width: 1024px) 44vw, 100vw"
        className="h-auto w-full rounded-sm border border-rule"
      />
      <figcaption className="mt-2 text-[15px] leading-[1.45] text-muted">{p.caption}</figcaption>
    </figure>
  );
}

export const WORK = {
  parrot: {
    href: "https://parrotapp.com",
    text: "onboarding for polly, at parrot (yc f25)",
  },
  "passion-nails": {
    href: "/work/passion-nails",
    text: "my mom's salon: the booking site and the staff app",
  },
  shufflr: { href: "/work/shufflr", text: "shufflr" },
  reboot: { href: "/work/reboot", text: "reboot" },
  sweaterify: { href: "https://sweaterify.vercel.app", text: "sweaterify" },
} as const;
export type WorkKey = keyof typeof WORK;

/** One letter to one startup: the words on the left, the working sketch pinned on the right. */
export function Letter({ letter }: { letter: LetterData }) {
  const stage = <Stage Sketch={letter.Sketch} frame={letter.frame} note={letter.note} />;
  return (
    <>
      <article className="grid gap-x-[clamp(40px,7vw,112px)] px-[var(--gutter)] pb-[clamp(72px,10vh,120px)] pt-[clamp(32px,6vh,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <header>
          <p className="text-[15px] text-muted">for {letter.company.toLowerCase()}</p>
          <h1 className="mt-4 max-w-[17em] text-[clamp(32px,3.3vw,52px)] leading-[1.06]">{letter.title}</h1>
          <div className="mt-7 flex max-w-[33em] flex-col gap-4">{letter.intro}</div>
        </header>
        <div className="mt-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+12px)]">{stage}</div>
        </div>
        <div className="mt-10 flex max-w-[33em] flex-col gap-4 lg:col-start-1 lg:mt-6">
          {letter.body}
          <p className="pt-4">
            <a
              className="u-metal"
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(letter.company)}`}
            >
              {CONTACT.email}
            </a>
          </p>
          <p>lucas</p>
        </div>
      </article>

      <section aria-label="things i've made" className="px-[var(--gutter)] pb-[clamp(72px,12vh,140px)]">
        <p className="mb-6 text-muted">things i&apos;ve made</p>
        <ul className="grid gap-8 md:grid-cols-2">
          {letter.work.map((key) => {
            const w = WORK[key];
            const outside = w.href.startsWith("http");
            return (
              <li key={key}>
                <Link href={w.href} className="group block" target={outside ? "_blank" : undefined}>
                  <ExhibitMedia
                    media={{
                      video: `/media/work/${key}.mp4`,
                      poster: projects.find((p) => p.slug === key)!.media.poster,
                      alt: w.text,
                      width: 1920,
                      height: 1080,
                    }}
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                  <span className="u-grow mt-3 inline-block">{w.text}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
