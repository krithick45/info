"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export const C = {
  night: "#0a1a2a",
  night2: "#12283d",
  line: "#23394f",
  mint: "#7ce0c3",
  fog: "#e7edf2",
  steel: "#8aa0b4",
};

export type SceneProps = { active: boolean; reduce: boolean };

/** Canvas with the site's lighting. Pauses when not visible; renders one still frame for reduced motion. */
export function Stage({
  active,
  reduce,
  children,
  camera = [0, 0, 8],
  fov = 40,
}: SceneProps & { children: React.ReactNode; camera?: [number, number, number]; fov?: number }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: camera, fov }}
      frameloop={reduce ? "demand" : active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <hemisphereLight args={["#e6fff6", "#1a3550", 1.5]} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} />
      <directionalLight position={[-5, 3, -4]} intensity={1.1} color="#9fe6cf" />
      <pointLight position={[-4, -2, 3]} intensity={18} color={C.mint} distance={14} />
      {children}
    </Canvas>
  );
}

/** Rotates its children gently towards the pointer. */
export function PointerTilt({ children, strength = 0.35, reduce }: { children: React.ReactNode; strength?: number; reduce: boolean }) {
  const g = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame((_, dt) => {
    if (!g.current || reduce) return;
    const k = 1 - Math.pow(0.001, dt);
    g.current.rotation.y += (pointer.x * strength - g.current.rotation.y) * k;
    g.current.rotation.x += (-pointer.y * strength * 0.6 - g.current.rotation.x) * k;
  });
  return <group ref={g}>{children}</group>;
}
