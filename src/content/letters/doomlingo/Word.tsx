"use client";

import { useState } from "react";
import { Photo, Screen, Small } from "@/components/letter/lofi";

const words = [
  { es: "Mi", en: "my", more: "It doesn't change for a brother or a sister." },
  { es: "hermano", en: "brother", more: "A sister is hermana." },
  { es: "viene", en: "is coming", more: "From venir, to come." },
  { es: "mañana", en: "tomorrow", more: "La mañana is the morning." },
];

/** One word back for one tap. The rest only if you ask. */
export function Word() {
  const [at, setAt] = useState(1);
  const [more, setMore] = useState(false);
  const word = words[at] ?? words[1]!;

  return (
    <Screen label="proposed: tap a word, get a word">
      <Photo label="you can still see them" className="h-52" />
      <div className="flex flex-wrap justify-center gap-x-2" lang="es">
        {words.map((w, i) => (
          <button
            key={w.es}
            type="button"
            aria-pressed={i === at}
            onClick={() => {
              setAt(i);
              setMore(false);
            }}
            className={`min-h-11 text-[20px] font-bold ${i === at ? "underline decoration-[3px] underline-offset-4" : ""}`}
          >
            {w.es}
          </button>
        ))}
      </div>
      <p className="text-center text-[20px]" aria-live="polite">
        {word.en}
      </p>
      <div className="grid min-h-11 place-items-center text-center">
        {more ? (
          <span>{word.more}</span>
        ) : (
          <button
            type="button"
            onClick={() => setMore(true)}
            className="min-h-11 px-3 underline underline-offset-4"
          >
            More
          </button>
        )}
      </div>
      <Small>The video waits while you look.</Small>
    </Screen>
  );
}
