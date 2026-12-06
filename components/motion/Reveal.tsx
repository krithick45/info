"use client";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts content in once as it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  tilt = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  /** 3D entrance: the element swings up from a tilted plane. */
  tilt?: boolean;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={tilt ? { opacity: 0, y: 48, rotateX: -22, transformPerspective: 1000 } : { opacity: 0, y: 24 }}
      whileInView={tilt ? { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: tilt ? 0.9 : 0.6, delay, ease }}
      style={tilt ? { transformOrigin: "50% 100%" } : undefined}
    >
      {children}
    </Tag>
  );
}
