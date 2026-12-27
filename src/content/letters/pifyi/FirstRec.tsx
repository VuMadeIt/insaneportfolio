"use client";

import { useState } from "react";
import { Row, Screen, Small } from "@/components/letter/lofi";

const people = [
  { name: "mabel", rec: "walking home the long way", words: ["walk", "home", "park", "outside", "bike"] },
  {
    name: "otis",
    rec: "cold leftover pizza",
    words: ["pizza", "food", "leftover", "cheese", "cook", "soup", "bread"],
  },
  {
    name: "juno",
    rec: "the library's dvd shelf",
    words: ["library", "dvd", "film", "movie", "book", "read"],
  },
  { name: "sal", rec: "calling instead of texting", words: ["call", "phone", "text", "letter", "friend"] },
  { name: "wren", rec: "soup for breakfast", words: ["soup", "breakfast", "food", "cook", "egg"] },
  {
    name: "ike",
    rec: "one album, no skipping",
    words: ["album", "music", "song", "vinyl", "radio", "listen"],
  },
];

/** The first rec is the sign up, and it decides who you meet. */
export function FirstRec() {
  const [text, setText] = useState("soup in a mug");
  const [following, setFollowing] = useState<string[]>([]);
  const typed = text
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);
  const met = people.filter((p) =>
    p.words.some((w) => typed.some((t) => t === w || t === `${w}s` || t === `${w}ing`)),
  );

  return (
    <>
      <Screen label="sign up is one question. type anything">
        <label className="flex flex-col gap-3">
          <span className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]">
            Name one thing you&apos;d make a friend try
          </span>
          <input
            value={text}
            maxLength={40}
            onChange={(e) => setText(e.target.value)}
            className="h-12 w-full rounded-[14px] border-[1.5px] border-[#111] bg-white px-3 text-[16px] text-[#111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          />
        </label>
        <Small>Try music, a library, long walks, or something nobody would say.</Small>
        <Small>This is your first post. No groups to pick, nothing to skip.</Small>
      </Screen>
      <Screen label="then you meet who'd say it too">
        <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em]" aria-live="polite">
          {!typed.length
            ? "Say something first"
            : met.length
              ? `${met.length} ${met.length > 1 ? "people" : "person"} like that`
              : "You're the first"}
        </p>
        {typed.length > 0 && !met.length && (
          <span>Nobody has said this yet. We&apos;ll tell you when someone does.</span>
        )}
        <div>
          {met.map((p) => (
            <Row key={p.name}>
              <span>
                {p.name}
                <Small>{p.rec}</Small>
              </span>
              <button
                type="button"
                aria-pressed={following.includes(p.name)}
                aria-label={`Follow ${p.name}`}
                onClick={() =>
                  setFollowing(
                    following.includes(p.name)
                      ? following.filter((n) => n !== p.name)
                      : [...following, p.name],
                  )
                }
                className="h-11 px-1 font-bold focus-visible:outline-2 focus-visible:outline-black"
              >
                {following.includes(p.name) ? "Following" : "Follow"}
              </button>
            </Row>
          ))}
        </div>
        <Small>
          You follow {following.length}.{" "}
          {following.length ? "All of them picked by you." : "Nobody gets added for you."}
        </Small>
      </Screen>
    </>
  );
}
