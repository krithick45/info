"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { customersByCountry } from "@/content/customers";

/** Country tabs listing banks and end users, styled like a statement. Keyboard: arrow keys move between tabs. */
export function ClientLedger({ limit }: { limit?: number }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = customersByCountry[active];
  const names = limit ? current.names.slice(0, limit) : current.names;
  const hidden = current.names.length - names.length;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = customersByCountry.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="Customers by country" className="flex flex-wrap gap-2">
        {customersByCountry.map((c, i) => (
          <button
            key={c.code}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${c.code}`}
            aria-selected={i === active}
            aria-controls={`panel-${c.code}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.95rem] transition-colors ${
              i === active ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c.country}
            <span className={`font-mono text-xs ${i === active ? "text-mint" : "text-muted"}`}>{c.names.length}</span>
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.code}`}
        aria-labelledby={`tab-${current.code}`}
        tabIndex={0}
        className="mt-8 rounded-sm"
      >
        <AnimatePresence mode="wait">
          <motion.ol
            key={current.code}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3"
          >
            {names.map((name, i) => (
              <li key={name} className="flex items-baseline gap-4 border-b border-line py-3.5">
                <span className="w-8 shrink-0 font-mono text-xs text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{name}</span>
              </li>
            ))}
          </motion.ol>
        </AnimatePresence>
        {hidden > 0 && (
          <p className="mt-4 text-sm text-muted">
            + {hidden} more in {current.country}
          </p>
        )}
      </div>
    </div>
  );
}
