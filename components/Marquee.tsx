"use client";
import { useState } from "react";

/** Infinite scrolling strip of names with a pause control (WCAG 2.2.2). Static under reduced motion. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee relative" data-paused={paused}>
      <p className="sr-only">
        {label}: {items.join(", ")}
      </p>
      <div aria-hidden className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max gap-12 py-2 motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:gap-y-3">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="whitespace-nowrap text-xl font-medium tracking-tight text-muted">
              {item}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-sm text-muted hover:text-ink motion-reduce:hidden"
      >
        <span aria-hidden>{paused ? "▶" : "❚❚"}</span>
        {paused ? "Play" : "Pause"} scrolling list
      </button>
    </div>
  );
}
