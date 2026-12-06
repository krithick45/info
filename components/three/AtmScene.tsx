"use client";
import { RoundedBox, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { C, PointerTilt, Stage, type SceneProps } from "./shared";

/**
 * Banking hero: a self-service terminal dispensing notes, with live "cash level" bars on its screen
 * and monitoring rings around it.
 */

function Note({ i, reduce }: { i: number; reduce: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = reduce ? 0.6 : ((state.clock.elapsedTime * 0.45 + i * 0.22) % 1.6) / 1.6;
    // slide out of the slot, lift and fade
    const out = Math.min(1, t * 2.2);
    ref.current.position.set(0, -0.92 + Math.max(0, t - 0.45) * 1.4, 0.28 + out * 0.5 + Math.max(0, t - 0.45) * 0.6);
    ref.current.rotation.set(-0.25 - Math.max(0, t - 0.45) * 1.2, Math.max(0, t - 0.45) * (i % 2 ? 0.8 : -0.8), 0);
    (ref.current.material as THREE.MeshStandardMaterial).opacity = t < 0.85 ? 1 : 1 - (t - 0.85) / 0.15;
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.62, 0.012, 0.3]} />
      <meshStandardMaterial color="#9fe6cf" emissive={C.mint} emissiveIntensity={0.25} transparent />
    </mesh>
  );
}

function ScreenBars({ reduce }: { reduce: boolean }) {
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const base = useMemo(() => [0.8, 0.55, 0.9, 0.35, 0.7], []);
  useFrame((state) => {
    bars.current.forEach((b, i) => {
      if (!b) return;
      const h = reduce ? base[i] : 0.25 + (Math.sin(state.clock.elapsedTime * 1.2 + i * 1.3) * 0.5 + 0.5) * 0.7;
      b.scale.y = h;
      b.position.y = -0.17 + (0.34 * h) / 2;
      (b.material as THREE.MeshStandardMaterial).color.set(h < 0.35 ? "#ffb4a2" : C.mint);
      (b.material as THREE.MeshStandardMaterial).emissive.set(h < 0.35 ? "#ff8a70" : C.mint);
    });
  });
  return (
    <group position={[0, 0.58, 0.262]}>
      {base.map((_, i) => (
        <mesh key={i} ref={(m) => { bars.current[i] = m; }} position={[-0.3 + i * 0.15, 0, 0]}>
          <planeGeometry args={[0.09, 0.34]} />
          <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={1.2} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Rings({ reduce }: { reduce: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (reduce) return;
    if (a.current) a.current.rotation.z += dt * 0.4;
    if (b.current) b.current.rotation.z -= dt * 0.25;
  });
  return (
    <group rotation={[Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
      <mesh ref={a}>
        <torusGeometry args={[1.6, 0.012, 8, 120, Math.PI * 1.5]} />
        <meshBasicMaterial color={C.mint} />
      </mesh>
      <mesh ref={b}>
        <torusGeometry args={[2.1, 0.008, 8, 120, Math.PI * 1.1]} />
        <meshBasicMaterial color={C.steel} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export default function AtmScene({ active, reduce }: SceneProps) {
  const keys = useMemo(() => Array.from({ length: 12 }, (_, i) => [(i % 3) - 1, Math.floor(i / 3)] as const), []);
  return (
    <Stage active={active} reduce={reduce} camera={[2.6, 1.2, 6.2]} fov={38}>
      <PointerTilt reduce={reduce} strength={0.4}>
        <Float enabled={!reduce} speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
          <group rotation={[0, -0.35, 0]}>
            {/* cabinet */}
            <RoundedBox args={[1.5, 3, 0.5]} radius={0.08} smoothness={4}>
              <meshStandardMaterial color={C.night2} metalness={0.45} roughness={0.35} />
            </RoundedBox>
            {/* hood */}
            <RoundedBox args={[1.62, 0.18, 0.7]} radius={0.05} position={[0, 1.42, 0.1]}>
              <meshStandardMaterial color={C.line} metalness={0.5} roughness={0.3} />
            </RoundedBox>
            {/* screen bezel + screen */}
            <mesh position={[0, 0.58, 0.255]}>
              <planeGeometry args={[1.05, 0.66]} />
              <meshStandardMaterial color="#06121d" />
            </mesh>
            <ScreenBars reduce={reduce} />
            {/* keypad */}
            {keys.map(([x, y], i) => (
              <RoundedBox key={i} args={[0.16, 0.1, 0.05]} radius={0.02} position={[-0.12 + x * 0.2, -0.05 - y * 0.13, 0.27]}>
                <meshStandardMaterial color={i === 11 ? C.mint : C.steel} emissive={i === 11 ? C.mint : "#000"} emissiveIntensity={0.6} metalness={0.6} roughness={0.3} />
              </RoundedBox>
            ))}
            {/* card slot */}
            <mesh position={[0.48, -0.15, 0.26]}>
              <boxGeometry args={[0.2, 0.04, 0.04]} />
              <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={1} toneMapped={false} />
            </mesh>
            {/* cash slot */}
            <mesh position={[0, -0.92, 0.26]}>
              <boxGeometry args={[0.8, 0.06, 0.04]} />
              <meshStandardMaterial color="#04101a" />
            </mesh>
            {[0, 1, 2].map((i) => (
              <Note key={i} i={i} reduce={reduce} />
            ))}
          </group>
        </Float>
        <Rings reduce={reduce} />
      </PointerTilt>
    </Stage>
  );
}
