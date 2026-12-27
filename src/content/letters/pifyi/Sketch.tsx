"use client";

import { useState } from "react";
import { type Person, things } from "./data";

const BLUE = "#0b00ad";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const press = "transition-transform duration-150 active:translate-y-[2px] motion-reduce:transition-none";
const heavy = "font-bold uppercase leading-[1.02] tracking-[-0.01em]";
const serif = { fontFamily: '"Times New Roman", Times, serif' };

function Star({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M21 1l4.6 12.600L39 14 28.7 22.5 32 36 20.4 28.5 8.5 37l3.7-14.200L1 14.600l13.5-.9z"
        fill="#ffb400"
      />
    </svg>
  );
}

function Face({ p }: { p: Person }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" className="shrink-0" aria-hidden="true">
      <rect width="36" height="36" fill={p.tone[0]} />
      <circle cx="18" cy="15" r="7" fill={p.tone[1]} />
      <path d="M4 36q1-12 14-12t14 12z" fill={p.tone[1]} />
    </svg>
  );
}

/** Sign up starts from one rec, and the people you follow are the ones who'd say it too. */
export function Sketch() {
  const [thing, setThing] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [following, setFollowing] = useState<string[]>([]);
  const [feed, setFeed] = useState(false);
  const match = things.find((t) => t.name === thing?.trim().toLowerCase());
  const mine = match?.people.filter((p) => following.includes(p.handle)) ?? [];

  const toggle = (h: string) =>
    setFollowing(following.includes(h) ? following.filter((x) => x !== h) : [...following, h]);
  const back = () => {
    if (feed) return setFeed(false);
    setThing(null);
    setFollowing([]);
  };

  return (
    <div
      className="flex h-full flex-col text-white [font-family:Arial,Helvetica,sans-serif]"
      style={{ background: BLUE }}
    >
      <div className="flex h-[60px] shrink-0 items-end justify-between border-b border-dashed border-white/60 px-4">
        {thing ? (
          <button type="button" onClick={back} className={`-ml-2 h-11 px-2 text-[13px] font-bold ${ring}`}>
            BACK
          </button>
        ) : (
          <span className="pb-3 text-[13px] font-bold">JOIN</span>
        )}
        <Star size={20} className="mb-3" />
      </div>

      {!thing && (
        <form
          className="flex min-h-0 flex-1 flex-col px-4 pb-5 pt-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) setThing(typed.trim());
          }}
        >
          <p className={`text-[33px] ${heavy}`}>Name one thing you&apos;d make a friend try</p>
          <label className="mt-6 block">
            <span className="sr-only">One thing</span>
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              maxLength={40}
              placeholder="anything at all"
              className="h-[52px] w-full border border-dashed border-white bg-transparent px-3 text-[19px] text-white placeholder:text-white/65 focus:border-solid focus:outline-none"
              style={serif}
            />
          </label>
          <p className="mb-1 mt-6 text-[14px]" style={serif}>
            or steal one of these
          </p>
          <div>
            {things.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setThing(t.name)}
                className={`flex min-h-[50px] w-full items-center justify-between border-b border-dashed border-white/50 text-left text-[15px] font-bold uppercase ${press} ${ring}`}
              >
                {t.name}
                <span className="text-[14px] font-normal normal-case" style={serif}>
                  {t.people.length} recs
                </span>
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={!typed.trim()}
            className={`mt-auto h-[50px] w-full bg-[#ffb400] text-[15px] font-bold text-black disabled:bg-white/15 disabled:text-white/80 ${press} ${ring}`}
          >
            {typed.trim() ? "THAT'S MY REC" : "TYPE SOMETHING"}
          </button>
        </form>
      )}

      {thing && !match && (
        <div className="flex min-h-0 flex-1 flex-col px-4 pb-5 pt-6">
          <Star size={54} />
          <p className={`mt-4 break-words text-[33px] ${heavy}`}>You&apos;re the first</p>
          <p className="mt-3 break-words text-[19px] leading-[1.3]" style={serif}>
            nobody here has put &quot;{thing}&quot; on yet. it&apos;s on your page now, and whoever says it
            next will find you.
          </p>
          <p className="mt-4 text-[19px] leading-[1.3]" style={serif}>
            you&apos;re following 0 people. that&apos;s allowed.
          </p>
          <button
            type="button"
            onClick={back}
            className={`mt-auto h-[50px] w-full bg-[#ffb400] text-[15px] font-bold text-black ${press} ${ring}`}
          >
            NAME ANOTHER ONE
          </button>
        </div>
      )}

      {match && !feed && (
        <div className="flex min-h-0 flex-1 flex-col pb-5">
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-5">
            <p className={`text-[25px] ${heavy}`}>{match.name}</p>
            <p className="mb-3 mt-2 text-[16px]" style={serif}>
              {match.people.length === 2 ? "two" : "three"} people would say the same. follow whoever sounds
              like fun.
            </p>
            {match.people.map((p) => {
              const on = following.includes(p.handle);
              return (
                <div key={p.handle} className="mb-2.5 border border-dashed border-white/70 p-3">
                  <div className="flex items-center gap-2.5">
                    <Face p={p} />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-bold">@{p.handle}</span>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={`${on ? "Unfollow" : "Follow"} ${p.handle}`}
                      onClick={() => toggle(p.handle)}
                      className={`h-11 w-[96px] text-[12px] font-bold ${on ? "bg-[#ffb400] text-black" : "border border-white"} ${press} ${ring}`}
                    >
                      {on ? "FOLLOWING" : "FOLLOW"}
                    </button>
                  </div>
                  <p className="mt-2 text-[16px] leading-[1.25]" style={serif}>
                    {p.same}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="px-4 pt-3">
            <button
              type="button"
              onClick={() => setFeed(true)}
              className={`h-[50px] w-full text-[15px] font-bold ${mine.length ? "bg-[#ffb400] text-black" : "border border-white"} ${press} ${ring}`}
            >
              {mine.length ? `START WITH ${mine.length}` : "START WITH NOBODY"}
            </button>
          </div>
        </div>
      )}

      {match && feed && (
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-5 pt-5">
          <p className={`text-[25px] ${heavy}`}>Your feed</p>
          <p className="mb-4 mt-2 text-[16px] leading-[1.3]" style={serif}>
            {mine.length
              ? `you follow ${mine.length === 1 ? "one person" : `${mine.length} people`}. you picked ${mine.length === 1 ? "them" : mine.length === 2 ? "both" : "all three"}.`
              : "just you so far. it fills up when you follow someone, and not before."}
          </p>
          {mine.map((p) => (
            <article key={p.handle} className="border-t border-dashed border-white/70 py-4">
              <div className="flex items-center gap-2.5">
                <Face p={p} />
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-bold">@{p.handle}</span>
                  <span className="block text-[14px] text-white/85" style={serif}>
                    you both said {match.name}
                  </span>
                </span>
              </div>
              <p className={`mt-3 text-[19px] ${heavy}`}>{p.next.title}</p>
              <p className="mt-1.5 text-[17px] leading-[1.28]" style={serif}>
                {p.next.text}
              </p>
            </article>
          ))}
          {!mine.length && (
            <article className="border-t border-dashed border-white/70 py-4">
              <p className="text-[13px] font-bold">YOU</p>
              <p className={`mt-3 text-[19px] ${heavy}`}>{match.name}</p>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
