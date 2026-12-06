"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Hosts a 3D scene:
 * - the 3D code (three.js) only downloads when the frame comes near the screen,
 * - it stops rendering while off screen (saves battery),
 * - visitors with reduced motion get a still frame,
 * - devices without WebGL get the `fallback` instead.
 * The scene is decorative, so it is hidden from screen readers.
 */

export type SceneName = "network" | "atm" | "tyre" | "actions";

const Scenes = {
  network: dynamic(() => import("./NetworkScene"), { ssr: false }),
  atm: dynamic(() => import("./AtmScene"), { ssr: false }),
  tyre: dynamic(() => import("./TyreScene"), { ssr: false }),
  actions: dynamic(() => import("./ActionsScene"), { ssr: false }),
};

let webgl: boolean | null = null;
function hasWebGL() {
  if (webgl !== null) return webgl;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return webgl;
}

const noop = () => () => {};
const reduceQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduce(cb: () => void) {
  const mq = window.matchMedia(reduceQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function SceneFrame({
  scene,
  className = "",
  fallback = null,
}: {
  scene: SceneName;
  className?: string;
  fallback?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const support = useSyncExternalStore(noop, () => (hasWebGL() ? "yes" : "no"), () => "unknown");
  const reduce = useSyncExternalStore(subscribeReduce, () => window.matchMedia(reduceQuery).matches, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearObs = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    const visObs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    nearObs.observe(el);
    visObs.observe(el);
    return () => {
      nearObs.disconnect();
      visObs.disconnect();
    };
  }, []);

  const Scene = Scenes[scene];

  return (
    <div ref={ref} aria-hidden className={`relative ${className}`}>
      {support === "no" && fallback}
      {support === "yes" && near && (
        <div className="absolute inset-0 animate-[fadeIn_1s_ease-out_both] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_78%)]">
          <Scene active={visible} reduce={reduce} />
        </div>
      )}
    </div>
  );
}
