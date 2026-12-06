"use client";
import { RoundedBox, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { C, PointerTilt, Stage, type SceneProps } from "./shared";

/**
 * Oil & Gas hero: a fan of safety action-item cards. One by one each card lifts,
 * its status light turns from amber to mint (closed out), and it settles back into the stack.
 */

const CARDS = 6;
const AMBER = "#ffc46b";

function Card({ i, reduce }: { i: number; reduce: boolean }) {
  const g = useRef<THREE.Group>(null);
  const light = useRef<THREE.MeshStandardMaterial>(null);
  const tick = useRef<THREE.Mesh>(null);
  const baseY = (i - (CARDS - 1) / 2) * 0.42;
  const baseRot = (i - (CARDS - 1) / 2) * 0.09;

  useFrame((state) => {
    if (!g.current) return;
    const cycle = 6; // seconds for the whole stack
    const t = reduce ? (i < 4 ? 1 : 0) : ((state.clock.elapsedTime / cycle) * CARDS - i) % CARDS;
    const active = !reduce && t >= 0 && t < 1;
    const lift = active ? Math.sin(t * Math.PI) : 0;
    g.current.position.set(lift * 0.7, baseY + lift * 0.15, lift * 0.9);
    g.current.rotation.set(-0.15, -0.5 + lift * 0.35, baseRot);
    const closed = reduce ? i < 4 : active ? t > 0.5 : (t >= 1 && t < CARDS - 0.5) || t < 0;
    const col = closed ? C.mint : AMBER;
    if (light.current) {
      light.current.color.set(col);
      light.current.emissive.set(col);
    }
    if (tick.current) tick.current.scale.setScalar(closed ? 1 : 0.001);
  });

  return (
    <group ref={g}>
      <RoundedBox args={[2.6, 0.34, 1.5]} radius={0.06} smoothness={3}>
        <meshStandardMaterial color={i % 2 ? "#24425e" : "#2d5273"} metalness={0.25} roughness={0.45} />
      </RoundedBox>
      {/* text lines */}
      {[0, 1, 2].map((k) => (
        <mesh key={k} position={[-0.25, 0.175, -0.35 + k * 0.28]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[k === 0 ? 1.4 : 1.0 - k * 0.15, 0.1]} />
          <meshStandardMaterial color={k === 0 ? C.fog : C.steel} />
        </mesh>
      ))}
      {/* status light */}
      <mesh position={[0.98, 0.18, -0.1]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial ref={light} color={AMBER} emissive={AMBER} emissiveIntensity={1.5} toneMapped={false} />
      </mesh>
      {/* check tick */}
      <mesh ref={tick} position={[0.98, 0.33, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.17, 0.2, 32]} />
        <meshBasicMaterial color={C.mint} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function ActionsScene({ active, reduce }: SceneProps) {
  return (
    <Stage active={active} reduce={reduce} camera={[0.4, 3.6, 6.6]} fov={40}>
      <PointerTilt reduce={reduce} strength={0.35}>
        <Float enabled={!reduce} speed={1.3} rotationIntensity={0.1} floatIntensity={0.3}>
          <group position={[-0.2, 0, 0]}>
            {Array.from({ length: CARDS }, (_, i) => (
              <Card key={i} i={i} reduce={reduce} />
            ))}
          </group>
        </Float>
      </PointerTilt>
    </Stage>
  );
}
