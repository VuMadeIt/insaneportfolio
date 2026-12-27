import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Audit } from "@/components/letter/Audit";
import { Letter } from "@/components/letter/Letter";
import { CONTACT } from "@/content/contact";
import { letterBySlug, letters } from "@/content/letters";
import { type Media, numbers, pitchBySlug, pitches } from "@/content/pitches";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...letters, ...pitches].map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pitch = letterBySlug(slug) ?? pitchBySlug(slug);
  if (!pitch) return {};
  return { title: `For ${pitch.company}`, description: pitch.title, robots: { index: false, follow: false } };
}

const slide = "border-t border-rule px-[var(--gutter)] py-[clamp(72px,12vh,140px)]";
const big = "max-w-[18em] text-[clamp(32px,4.4vw,64px)] leading-[1.05]";

function Label({ n, text }: { n: number; text: string }) {
  return (
    <p className="mb-8 text-[15px] leading-[1.5] text-muted">
      {String(n).padStart(2, "0")} / 06 <span className="ml-3">{text}</span>
    </p>
  );
}

function Shot({ media, priority, zoom }: { media: Media; priority?: boolean; zoom?: boolean }) {
  const img = (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes="(min-width: 768px) 45vw, 100vw"
      className="h-auto w-full rounded-md border border-rule"
      priority={priority}
    />
  );
  return (
    <figure className="reveal">
      {zoom ? (
        <a href={media.src} target="_blank" rel="noreferrer" aria-label={`open ${media.alt} full size`}>
          {img}
        </a>
      ) : (
        img
      )}
      {media.caption && (
        <figcaption className="mt-3 text-[15px] leading-[1.5] text-muted">{media.caption}</figcaption>
      )}
    </figure>
  );
}

/** A page for one startup, unlisted and not indexed: a letter, or one of the older six-slide pitches. */
export default async function PitchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const letter = letterBySlug(slug);
  if (letter) return "findings" in letter ? <Audit audit={letter} /> : <Letter letter={letter} />;
  const pitch = pitchBySlug(slug);
  if (!pitch) notFound();

  return (
    <>
      <section
        aria-labelledby="pitch-title"
        className="px-[var(--gutter)] pb-[clamp(96px,14vh,180px)] pt-[clamp(72px,12vh,140px)]"
      >
        <Label n={1} text={`for ${pitch.company.toLowerCase()}, from lucas vu`} />
        <h1 id="pitch-title" className="max-w-[14em] text-[clamp(40px,6.4vw,104px)] leading-[0.98]">
          {pitch.title}
        </h1>
        <p className="mt-10 max-w-[34em] text-[clamp(19px,1.6vw,23px)] leading-[1.5]">{pitch.goal}</p>
      </section>

      <section aria-label="proof" className={`${slide} grid gap-12 md:grid-cols-2 md:items-center`}>
        <div>
          <Label n={2} text="i use it" />
          <h2 className={big}>{pitch.proof.headline}</h2>
          <ul className="mt-8 flex flex-col gap-3 text-[clamp(18px,1.4vw,21px)] leading-[1.45]">
            {pitch.proof.points.map((p) => (
              <li key={p} className="reveal">
                - {p}
              </li>
            ))}
          </ul>
        </div>
        <Shot media={pitch.proof.media} />
      </section>

      <section aria-label="the problem" className={`${slide} grid gap-12 md:grid-cols-2 md:items-center`}>
        <div>
          <Label n={3} text="what's not working" />
          <h2 className={big}>{pitch.problem.sentence}</h2>
          <ul className="mt-8 flex flex-col gap-3 text-[clamp(18px,1.4vw,21px)] leading-[1.45] text-muted">
            {pitch.problem.evidence.map((e) => (
              <li key={e} className="reveal">
                - {e}
              </li>
            ))}
          </ul>
        </div>
        <Shot media={pitch.problem.media} />
      </section>

      <section aria-label="the plan" className={slide}>
        <Label n={4} text="the plan" />
        <h2 className={big}>{pitch.plan.name}</h2>
        <p className="mt-6 max-w-[34em] text-[clamp(19px,1.6vw,23px)] leading-[1.5] text-muted">
          {pitch.plan.intro}
        </p>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {pitch.plan.steps.map((s, k) => (
            <li key={s.title} className="reveal rounded-md bg-panel p-6">
              <p className="text-[15px] text-muted">{k + 1}</p>
              <h3 className="mt-3 text-[clamp(22px,1.9vw,28px)]">{s.title}</h3>
              <p className="mt-4 leading-[1.5]">{s.text}</p>
              <p className="mt-4 leading-[1.5] text-muted">why: {s.why}</p>
            </li>
          ))}
        </ol>
        {pitch.plan.mockup && (
          <div className="mt-12">
            <Shot media={pitch.plan.mockup} zoom />
          </div>
        )}
      </section>

      <section aria-label="proof i can do it" className={slide}>
        <Label n={5} text="numbers, no adjectives" />
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {numbers.map((n) => (
            <li key={n.value} className="reveal">
              <a href={n.href} className="group block">
                <span className="font-display block text-[clamp(44px,5vw,76px)] leading-none tracking-[-0.03em]">
                  {n.value}
                </span>
                <span className="u-grow mt-3 inline text-[clamp(17px,1.3vw,20px)] leading-[1.45] text-muted">
                  {n.text}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="the ask" className={slide}>
        <Label n={6} text="the ask" />
        <h2 className={big}>{pitch.ask.close}</h2>
        <p className="mt-8 max-w-[34em] text-[clamp(19px,1.6vw,23px)] leading-[1.5]">{pitch.ask.goal}</p>
        <p className="mt-3 max-w-[34em] text-[clamp(19px,1.6vw,23px)] leading-[1.5] text-muted">
          {pitch.ask.deadline}
        </p>
        <p className="mt-10 text-[clamp(19px,1.6vw,23px)]">
          <a className="u-metal" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </p>
      </section>
    </>
  );
}
