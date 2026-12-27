"use client";

import { useState } from "react";
import { Photo, Screen, Small } from "@/components/letter/lofi";

const plays = [
  { at: 8, who: "Maya", song: "Pang", artist: "Caroline Polachek" },
  { at: 11, who: "Theo", song: "Nights", artist: "Frank Ocean" },
  { at: 15, who: "Maya", song: "Kyoto", artist: "Phoebe Bridgers" },
  { at: 20, who: "Ines", song: "Honey", artist: "Samia" },
];
const promos = ["Your daily round up", "Your weekly mascot"];
const clock = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;

/** The same Sunday on two widgets: whatever's newest, against friends first. */
export function Widget() {
  const [hour, setHour] = useState(13);
  const last = [...plays].reverse().find((p) => p.at <= hour);
  const ago = last ? hour - last.at : 0;
  const promo = hour >= 17 ? promos[1] : hour >= 9 && hour !== 11 ? promos[0] : null;
  const age = ago === 0 ? "now" : `${ago} hour${ago > 1 ? "s" : ""} ago`;

  const friend = last && (
    <>
      <Photo label="cover" className="h-28" />
      <div className="min-w-0">
        <p className="font-bold">
          {last.who}, {age}
        </p>
        <Small>
          {last.song}, {last.artist}
        </Small>
      </div>
    </>
  );

  return (
    <>
      <Screen label="today, the way two reviews describe it">
        <div className="flex h-[212px] flex-col gap-3 rounded-[24px] border-[1.5px] border-[#111] p-4">
          {promo ? (
            <div className="grid flex-1 place-items-center text-center">
              <p>
                <b>{promo}</b>
                <br />
                Tap to see
              </p>
            </div>
          ) : (
            friend
          )}
        </div>
        <Small>Sunday, {clock(hour)}</Small>
      </Screen>
      <Screen label="proposed: a friend goes first. drag the time">
        <div className="relative flex h-[212px] flex-col gap-3 rounded-[24px] border-[1.5px] border-[#111] p-4">
          {friend}
          {hour >= 17 && (
            <span className="absolute right-6 top-6 rounded-full bg-[#111] px-2.5 py-1 text-[12px] text-white">
              Recap
            </span>
          )}
        </div>
        <label className="flex flex-col gap-2">
          <Small>Sunday, {clock(hour)}</Small>
          <input
            type="range"
            min={8}
            max={22}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
            aria-valuetext={clock(hour)}
            className="h-8 w-full accent-[#111]"
          />
        </label>
      </Screen>
    </>
  );
}
