"use client";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Headline whose lines slide up from under a mask on load.
 * The end state is always fully visible (opacity 1, y 0), so the text never stays hidden,
 * even when reduced motion is on (MotionConfig then skips the movement).
 */
export function StaggerLines({
  lines,
  as: Tag = "h1",
  className,
  delay = 0.1,
}: {
  lines: string[];
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
}) {
  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: delay + i * 0.09, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
