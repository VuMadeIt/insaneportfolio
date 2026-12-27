"use client";

import { useState } from "react";
import { type Photo, roll } from "./photos";

const people = [
  { name: "Maya", tone: "#d8a48f" },
  { name: "Dad", tone: "#8fa3b5" },
  { name: "Theo", tone: "#b7b07f" },
  { name: "Priya", tone: "#a98bb0" },
  { name: "Jonah", tone: "#7fa694" },
];
const SEATS = 4;
const serif = { fontFamily: '"Times New Roman", Times, serif', letterSpacing: "-0.045em" };
const press = "transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

function Week({ photos, onRemove }: { photos: Photo[]; onRemove?: (id: string) => void }) {
  return (
    <div className="flex h-[104px] gap-[2px] overflow-hidden rounded-[12px] bg-[#f0f0f0]">
      {photos.map((p) => {
        const inside = (
          <>
            {p.art}
            <span className="absolute inset-x-0 bottom-1.5 text-center text-[12px] font-medium text-white [text-shadow:0_0_6px_rgb(0_0_0/.7)]">
              {p.day}
            </span>
          </>
        );
        return onRemove ? (
          <button
            key={p.id}
            type="button"
            aria-label={`Take ${p.alt} out of the week`}
            onClick={() => onRemove(p.id)}
            className={`relative min-w-0 flex-1 ${ring}`}
          >
            {inside}
          </button>
        ) : (
          <div key={p.id} className="relative min-w-0 flex-1">
            {inside}
          </div>
        );
      })}
      {photos.length < 3 && (
        <div className="flex flex-1 items-center justify-center text-[13px] text-[#767676]">
          {photos.length === 0 ? "Your week goes here" : ""}
        </div>
      )}
    </div>
  );
}

function Face({ name }: { name?: string }) {
  const p = people.find((x) => x.name === name);
  return (
    <span className="flex w-[62px] flex-col items-center gap-1.5 text-[12px]">
      <span
        className={`flex h-[52px] w-[52px] items-center justify-center rounded-full text-[19px] ${p ? "text-white" : "border-[1.5px] border-dashed border-[#b4b4b4] text-[#767676]"}`}
        style={p ? { background: p.tone } : undefined}
      >
        {p?.name[0]}
      </span>
      <span className={p ? "" : "text-[#767676]"}>{p ? p.name : "open"}</span>
    </span>
  );
}

function Main({
  children,
  disabled,
  onClick,
}: {
  children: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`h-[50px] w-full rounded-full bg-black text-[16px] font-medium text-white disabled:bg-[#ececec] disabled:text-[#767676] ${press} ${ring}`}
    >
      {children}
    </button>
  );
}

/** Sign up, reordered: make a week first, then choose who it's for. */
export function Sketch() {
  const [step, setStep] = useState<"pick" | "who" | "text" | "home">("pick");
  const [ids, setIds] = useState<string[]>([]);
  const [who, setWho] = useState<string[]>([]);
  const week = roll.filter((p) => ids.includes(p.id));
  const flip = (list: string[], x: string) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
  const seats = Array.from({ length: SEATS }, (_, i) => who[i]);

  return (
    <div className="flex h-full flex-col bg-white px-4 pb-5 pt-7 [font-family:-apple-system,'Segoe_UI',Helvetica,Arial,sans-serif]">
      {step === "pick" && (
        <>
          <p className="text-[34px] font-bold leading-none" style={serif}>
            Week 52
          </p>
          <p className="mb-4 mt-1.5 text-[14px] text-[#666]">Dec 21 - 27. Tap the ones you want to keep.</p>
          <Week photos={week} onRemove={(id) => setIds(flip(ids, id))} />
          <p className="mb-2 mt-5 text-[13px] text-[#666]">On your phone</p>
          <div className="grid grid-cols-3 gap-[3px] overflow-hidden rounded-[12px]">
            {roll.map((p) => {
              const on = ids.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={on}
                  aria-label={p.alt}
                  onClick={() => setIds(flip(ids, p.id))}
                  className={`relative h-[122px] ${ring} focus-visible:z-10`}
                >
                  <span className={`block h-full transition-opacity duration-200 ${on ? "opacity-35" : ""}`}>
                    {p.art}
                  </span>
                  {on && (
                    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black">
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
                        <path d="M1.5 5l3 3 6-6.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-auto">
            <Main disabled={!ids.length} onClick={() => setStep("who")}>
              {ids.length ? "That's my week" : "Pick at least one"}
            </Main>
          </div>
        </>
      )}

      {step === "who" && (
        <>
          <button
            type="button"
            onClick={() => setStep("pick")}
            className={`-ml-1 mb-1 flex h-11 w-16 items-center text-[15px] ${ring}`}
          >
            Back
          </button>
          <p className="mb-4 text-[34px] font-bold leading-none" style={serif}>
            Who should see it?
          </p>
          <Week photos={week} />
          <div className="mt-5 flex justify-between">
            {seats.map((n, i) => (
              <Face key={i} name={n} />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {people.map((p) => {
              const on = who.includes(p.name);
              return (
                <button
                  key={p.name}
                  type="button"
                  aria-pressed={on}
                  disabled={!on && who.length === SEATS}
                  onClick={() => setWho(flip(who, p.name))}
                  className={`h-11 rounded-[12px] px-4 text-[15px] disabled:text-[#8a8a8a] ${on ? "bg-black text-white" : "bg-[#f0f0f0]"} ${press} ${ring}`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-[13px] leading-[1.4] text-[#666]">
            They get a text with your photos in it. Nobody else in your contacts hears about it.
          </p>
          <div className="mt-auto">
            <Main disabled={!who.length} onClick={() => setStep("text")}>
              {who.length ? `Send my week to ${who.length}` : "Send my week"}
            </Main>
            <button
              type="button"
              onClick={() => {
                setWho([]);
                setStep("home");
              }}
              className={`mt-1 h-11 w-full text-[15px] ${ring}`}
            >
              Just me for now
            </button>
          </div>
        </>
      )}

      {step === "text" && (
        <>
          <p className="border-b border-[#e5e5e5] pb-3 text-center text-[13px] text-[#666]">
            What {who[0]} gets
          </p>
          <div className="mt-6 w-[250px] overflow-hidden rounded-[18px] bg-[#ededf0]">
            <div className="flex h-[150px] gap-[2px]">
              {week.slice(0, 4).map((p) => (
                <div key={p.id} className="min-w-0 flex-1">
                  {p.art}
                </div>
              ))}
            </div>
            <div className="px-4 py-3">
              <p className="text-[21px] font-bold leading-tight" style={serif}>
                Sam&apos;s week 52
              </p>
              <p className="mt-1 text-[14px] leading-[1.35] text-[#555]">
                {week.length === 1 ? "1 photo" : `${week.length} photos`}, for you
                {who.length > 1 ? ` and ${who.length - 1} more` : ""}. Add one from yours to say hi back.
              </p>
            </div>
          </div>
          <p className="mt-2 pl-2 text-[12px] text-[#666]">Opens in the browser, no account yet</p>
          <div className="mt-auto">
            <Main onClick={() => setStep("home")}>See Sam&apos;s home</Main>
          </div>
        </>
      )}

      {step === "home" && (
        <>
          <p className="mb-4 text-[34px] font-bold leading-none" style={serif}>
            Week 52
          </p>
          <Week photos={week} />
          <div className="mt-7 flex items-baseline justify-between">
            <p className="text-[16px] font-medium">Your people</p>
            <p className="text-[13px] text-[#666]">
              {who.length} of {SEATS}
            </p>
          </div>
          <div className="mt-4 flex justify-between">
            {seats.map((n, i) => (
              <Face key={i} name={n} />
            ))}
          </div>
          <p className="mt-6 text-[15px] leading-[1.45] text-[#333]">
            {who.length === 0
              ? "It's quiet in here, which is fine. Your week is saved. The four spots stay open until you've got someone in mind."
              : who.length === SEATS
                ? "That's everyone. Their weeks land here as they add them."
                : `Waiting on ${who.join(" and ").replace(/ and (?=.* and )/g, ", ")}. The open ${SEATS - who.length === 1 ? "spot stays" : "spots stay"} here, on the first screen, until they're filled.`}
          </p>
          <div className="mt-auto">
            {who.length < SEATS ? (
              <Main onClick={() => setStep("who")}>{who.length ? "Add someone" : "Send it to someone"}</Main>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
