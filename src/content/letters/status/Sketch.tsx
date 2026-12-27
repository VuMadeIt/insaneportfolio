"use client";

import { useEffect, useRef, useState } from "react";

type Line = { who: Who; text: string };
type Pick = { say: string; back: Line; followers: string };

const people = {
  juno: { bg: "#ffc857", face: "J" },
  setlistleaks: { bg: "#e4572e", face: "S" },
  oldrummer: { bg: "#5bd1a5", face: "O" },
  you: { bg: "#4a9bea", face: "Y" },
};
type Who = keyof typeof people;

const rounds: { post: Line; picks: Pick[] }[] = [
  {
    post: { who: "oldrummer", text: "so the band replaced me. can the new one even count to four" },
    picks: [
      {
        say: "up to five if it's jazz",
        back: { who: "juno", text: "ok you can stay" },
        followers: "+2k",
      },
      {
        say: "didn't know you could type",
        back: { who: "oldrummer", text: "screenshotting this" },
        followers: "+9k",
      },
    ],
  },
  {
    post: {
      who: "setlistleaks",
      text: "someone saw the new drummer at the OTHER band's practice last night",
    },
    picks: [
      {
        say: "i was returning a snare drum",
        back: { who: "setlistleaks", text: "at midnight. sure" },
        followers: "+400",
      },
      {
        say: "no i wasn't",
        back: { who: "setlistleaks", text: "you replied in four seconds" },
        followers: "+31k",
      },
    ],
  },
];

const exits: {
  say: string;
  sub: string;
  news: [Line, Line, Line];
  after: string;
  followers: string;
  aura: string;
}[] = [
  {
    say: "Say nothing",
    sub: "let them wonder",
    news: [
      { who: "setlistleaks", text: "hour 1 of no comment from the drummer" },
      { who: "oldrummer", text: "i never said they were guilty. i said count to four" },
      { who: "juno", text: "why is my phone like this" },
    ],
    after: "you said nothing and it got its own hashtag",
    followers: "+52k",
    aura: "+6%",
  },
  {
    say: "Post a blurry photo",
    sub: "no caption",
    news: [
      { who: "setlistleaks", text: "is that a second drum kit" },
      { who: "oldrummer", text: "that's MY drum kit" },
      { who: "juno", text: "delete that. actually don't, we're trending" },
    ],
    after: "everyone zoomed in, and oldrummer wants the kit back",
    followers: "+88k",
    aura: "-3%",
  },
  {
    say: 'Text juno "we need to talk"',
    sub: "then turn your phone off",
    news: [
      { who: "juno", text: "about WHAT" },
      { who: "juno", text: "hello??" },
      { who: "juno", text: "ok i told the whole band we need to talk" },
    ],
    after: "there's a band meeting now and you called it",
    followers: "+1k",
    aura: "-11%",
  },
];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const press = "transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none";

function Face({ who, size = 32 }: { who: Who; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-black"
      style={{ background: people[who].bg, width: size, height: size, fontSize: size * 0.42 }}
    >
      {people[who].face}
    </span>
  );
}

function Post({ line, sub }: { line: Line; sub?: string }) {
  return (
    <div className="status-in flex gap-2.5 text-[14px] leading-[1.35]">
      <Face who={line.who} />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] text-white/60">{line.who}</p>
        <p>{line.text}</p>
        {sub && <p className="mt-0.5 text-[12px] font-semibold text-[#6fe3b0]">{sub}</p>}
      </div>
    </div>
  );
}

export function Sketch() {
  const [said, setSaid] = useState<Pick[]>([]);
  const [exit, setExit] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const [back, setBack] = useState(false);
  const feed = useRef<HTMLDivElement>(null);
  const out = said.length === rounds.length;
  const left = exit === null ? undefined : exits[exit];

  useEffect(() => {
    feed.current?.scrollTo({ top: feed.current.scrollHeight });
  }, [said]);

  useEffect(() => {
    if (exit === null || shown >= 3) return;
    const t = setTimeout(() => setShown(shown + 1), shown === 0 ? 700 : 1100);
    return () => clearTimeout(t);
  }, [exit, shown]);

  if (left && !back)
    return (
      <div className="flex h-full flex-col bg-[linear-gradient(#17324f,#0b0f16_70%)] px-3 pb-5 pt-12 text-white [font-family:Helvetica,Arial,sans-serif]">
        <p className="text-center text-[56px] font-light leading-none tracking-[-0.03em]">7:12</p>
        <p className="mt-2 text-center text-[14px] text-white/70">the next morning</p>
        <div className="mt-8 flex flex-col gap-2" aria-live="polite">
          {left.news.slice(0, shown).map((n) => (
            <div
              key={n.text}
              className="status-drop flex items-center gap-2.5 rounded-[18px] bg-white/15 px-3 py-2.5 text-[14px] leading-[1.3]"
            >
              <Face who={n.who} />
              <p className="min-w-0">
                <span className="block text-[12px] font-semibold">{n.who}</span>
                {n.text}
              </p>
            </div>
          ))}
        </div>
        {shown >= 3 && (
          <button
            type="button"
            onClick={() => setBack(true)}
            className={`status-in mt-auto h-12 rounded-full bg-[#4a9bea] text-[15px] font-bold text-black ${press} ${ring}`}
          >
            See what you did
          </button>
        )}
        <Motion />
      </div>
    );

  if (left)
    return (
      <div className="flex h-full flex-col bg-black px-4 pb-5 pt-8 text-white [font-family:Helvetica,Arial,sans-serif]">
        <Energy n={20} of={20} />
        <p className="mt-9 text-[13px] text-[#7db8f2]">While you were gone</p>
        <p className="mt-2 text-[27px] font-bold leading-[1.12] tracking-[-0.03em]">{left.after}</p>
        <dl className="mt-6 grid grid-cols-2 gap-2">
          {[["Followers", left.followers] as const, ["Aura", left.aura] as const].map(([k, v]) => (
            <div key={k} className="rounded-[14px] bg-[#1d1d1f] px-3 py-4 text-center">
              <dt className="text-[13px]">{k}</dt>
              <dd
                className="mt-1 text-[24px] font-bold"
                style={{ color: v.startsWith("-") ? "#ff8a7a" : "#6fe3b0" }}
              >
                {v}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 border-t border-white/15 pt-5">
          <Post line={left.news[2]} />
        </div>
        <button
          type="button"
          onClick={() => {
            setSaid([]);
            setExit(null);
            setShown(0);
            setBack(false);
          }}
          className={`mt-auto h-12 rounded-full bg-[#1d1d1f] text-[15px] font-bold ${press} ${ring}`}
        >
          Leave a different way
        </button>
        <Motion />
      </div>
    );

  const round = rounds[said.length];
  return (
    <div className="flex h-full flex-col bg-black text-white [font-family:Helvetica,Arial,sans-serif]">
      <div className="border-b border-white/15 px-4 pb-3 pt-8">
        <Energy n={2 - said.length} of={20} />
        <p className="mt-3 text-[17px] font-bold leading-tight tracking-[-0.02em]">
          you&apos;re the new drummer in a band called wet cement
        </p>
      </div>
      <div ref={feed} className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
        {rounds.slice(0, said.length + 1).map((r, i) => {
          const answer = said[i];
          return (
            <div key={r.post.text} className="flex flex-col gap-3">
              <Post line={r.post} />
              {answer && (
                <div className="ml-5 flex flex-col gap-3 border-l border-white/20 pl-3">
                  <Post line={{ who: "you", text: answer.say }} sub={`${answer.followers} followers`} />
                  <Post line={answer.back} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {out ? (
        <div className="status-up rounded-t-[20px] bg-[#4a9bea] px-4 pb-5 pt-4 text-black">
          <p className="text-[20px] font-bold leading-[1.15] tracking-[-0.03em]">
            That&apos;s your energy. How do you leave?
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {exits.map((e, i) => (
              <button
                key={e.say}
                type="button"
                onClick={() => setExit(i)}
                className={`rounded-[14px] bg-black px-3.5 py-2.5 text-left text-white ${press} ${ring}`}
              >
                <span className="block text-[15px] font-semibold">{e.say}</span>
                <span className="block text-[13px] text-white/70">{e.sub}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2 border-t border-white/15 px-4 pb-5 pt-3">
          {round?.picks.map((p) => (
            <button
              key={p.say}
              type="button"
              onClick={() => setSaid([...said, p])}
              className={`flex min-h-11 items-center justify-between gap-3 rounded-full bg-[#1d1d1f] px-4 text-left text-[14px] ${press} ${ring}`}
            >
              {p.say}
              <span className="shrink-0 text-[12px] text-[#ffc857]">1 energy</span>
            </button>
          ))}
        </div>
      )}
      <Motion />
    </div>
  );
}

function Energy({ n, of }: { n: number; of: number }) {
  return (
    <div className="flex items-center gap-2.5 text-[12px] font-semibold">
      <span>Energy</span>
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
        <span
          className="block h-full origin-left rounded-full bg-[#ffc857] transition-transform duration-500 motion-reduce:transition-none"
          style={{ transform: `scaleX(${n / of})` }}
        />
      </span>
      <span className="tabular-nums">
        {n}/{of}
      </span>
    </div>
  );
}

function Motion() {
  return (
    <style>{`
      @keyframes status-in { from { opacity: 0; transform: translateY(6px) } }
      @keyframes status-drop { from { opacity: 0; transform: translateY(-14px) scale(.96) } }
      @keyframes status-up { from { transform: translateY(100%) } }
      .status-in { animation: status-in 260ms cubic-bezier(.23,1,.32,1) backwards }
      .status-drop { animation: status-drop 340ms cubic-bezier(.34,1.4,.64,1) }
      .status-up { animation: status-up 320ms cubic-bezier(.23,1,.32,1) }
      @media (prefers-reduced-motion: reduce) { .status-in, .status-drop, .status-up { animation: none } }
    `}</style>
  );
}
