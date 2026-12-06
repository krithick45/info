"use client";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const spring = { stiffness: 220, damping: 22, mass: 0.6 };

/**
 * Card that tilts in 3D towards the pointer, with a soft light glare.
 * Mouse/pen only — touch and reduced-motion users get a flat card.
 */
export function TiltCard({
  children,
  className = "",
  max = 9,
  glare = "rgba(124,224,195,0.18)",
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  glare?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, ${glare}, transparent 60%)`;
  const opacity = useMotionValue(0);
  const glareOpacity = useSpring(opacity, spring);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    opacity.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    opacity.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: bg, opacity: glareOpacity }}
        />
      </motion.div>
    </div>
  );
}

/** Wrapper that pulls its child a few pixels towards the pointer (for primary buttons). */
export function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x, y }} className="inline-flex">
      {children}
    </motion.span>
  );
}

/** Soft mint light that follows the pointer across a dark panel. Place as the first child of a `relative` panel. */
export function Spotlight() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const bg = useMotionTemplate`radial-gradient(560px circle at ${x}px ${y}px, rgba(124,224,195,0.11), transparent 65%)`;
  useEffect(() => {
    const panel = ref.current?.parentElement;
    if (!panel || reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = panel.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    const onLeave = () => {
      x.set(-1000);
      y.set(-1000);
    };
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerleave", onLeave);
    return () => {
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, x, y]);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <motion.div className="absolute inset-0" style={{ background: bg }} />
    </div>
  );
}
