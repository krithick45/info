"use client";
import { RoundedBox, Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { C, PointerTilt, Stage, type SceneProps } from "./shared";

/**
 * Home hero: self-service terminals around a central ledger core.
 * Transactions (glowing packets) travel from each terminal into the core, which pulses as they reconcile.
 */

const N = 8;

function Terminal({ position, lookAt }: { position: THREE.Vector3; lookAt: THREE.Vector3 }) {
  const ref = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    ref.current?.lookAt(lookAt);
  }, [lookAt]);
  return (
    <group ref={ref} position={position}>
      {/* ATM body */}
      <RoundedBox args={[0.55, 0.85, 0.32]} radius={0.06} smoothness={3}>
        <meshStandardMaterial color="#2b4a66" metalness={0.3} roughness={0.4} />
      </RoundedBox>
      {/* screen */}
      <mesh position={[0, 0.16, 0.165]}>
        <planeGeometry args={[0.38, 0.26]} />
        <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      {/* keypad */}
      <mesh position={[0, -0.16, 0.165]}>
        <planeGeometry args={[0.3, 0.16]} />
        <meshStandardMaterial color={C.line} />
      </mesh>
      {/* cash slot */}
      <mesh position={[0, -0.33, 0.165]}>
        <planeGeometry args={[0.28, 0.03]} />
        <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Core({ pulseRef }: { pulseRef: React.MutableRefObject<number> }) {
  const outer = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    pulseRef.current = Math.max(0, pulseRef.current - dt * 1.8);
    if (outer.current) {
      outer.current.rotation.y += dt * 0.35;
      outer.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
      const s = 1 + pulseRef.current * 0.06;
      outer.current.scale.setScalar(s);
    }
    if (glow.current) glow.current.emissiveIntensity = 0.6 + pulseRef.current * 2.2;
    if (ring.current) {
      ring.current.rotation.z += dt * 0.6;
    }
  });
  return (
    <group>
      <group ref={outer}>
        <RoundedBox args={[1.25, 1.25, 1.25]} radius={0.16} smoothness={4}>
          <meshStandardMaterial color="#24425e" metalness={0.55} roughness={0.25} />
        </RoundedBox>
        {/* glowing inner seams */}
        <mesh>
          <boxGeometry args={[1.28, 0.06, 1.28]} />
          <meshStandardMaterial ref={glow} color={C.mint} emissive={C.mint} emissiveIntensity={0.6} toneMapped={false} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[1.28, 0.06, 1.28]} />
          <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={0.5} toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.35, 0.012, 8, 96]} />
        <meshBasicMaterial color={C.mint} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function Packets({ curves, pulseRef, reduce }: { curves: THREE.QuadraticBezierCurve3[]; pulseRef: React.MutableRefObject<number>; reduce: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const per = 2;
  const offsetsRef = useRef<number[]>(curves.flatMap((_, i) => Array.from({ length: per }, (_, j) => (i * 0.137 + j / per) % 1)));
  const count = curves.length * per;
  const speeds = useMemo(() => curves.flatMap((_, i) => Array.from({ length: per }, () => 0.22 + (i % 3) * 0.05)), [curves]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    const offsets = offsetsRef.current;
    offsets.forEach((t, k) => {
      let nt = reduce ? t : t + dt * speeds[k];
      if (nt >= 1) {
        nt -= 1;
        pulseRef.current = Math.min(1, pulseRef.current + 0.5);
      }
      offsets[k] = nt;
      const p = curves[Math.floor(k / per)].getPoint(nt);
      dummy.position.copy(p);
      const s = 0.05 + Math.sin(nt * Math.PI) * 0.035;
      dummy.scale.setScalar(s / 0.07);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(k, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={2} toneMapped={false} />
    </instancedMesh>
  );
}

export default function NetworkScene({ active, reduce }: SceneProps) {
  return (
    <Stage active={active} reduce={reduce} camera={[0, 2.9, 8.8]} fov={40}>
      <Network reduce={reduce} />
    </Stage>
  );
}

/** Everything that animates lives inside the Canvas (R3F hooks only work there). */
function Network({ reduce }: { reduce: boolean }) {
  const pulseRef = useRef(0);
  const center = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const nodes = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2;
        const r = 2.7;
        return new THREE.Vector3(Math.cos(a) * r, ((i % 3) - 1) * 0.7, Math.sin(a) * r);
      }),
    []
  );
  const curves = useMemo(
    () =>
      nodes.map((p) => {
        const mid = p.clone().multiplyScalar(0.5).add(new THREE.Vector3(0, 1.1, 0));
        return new THREE.QuadraticBezierCurve3(p.clone(), mid, center.clone());
      }),
    [nodes, center]
  );
  const spin = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (spin.current && !reduce) spin.current.rotation.y += dt * 0.12;
  });

  return (
    <>
      <PointerTilt reduce={reduce} strength={0.3}>
        <group rotation={[0.18, 0, 0]}>
          <group ref={spin}>
            <Core pulseRef={pulseRef} />
            {nodes.map((p, i) => (
              <Terminal key={i} position={p} lookAt={center} />
            ))}
            {curves.map((c, i) => (
              <Line key={i} points={c.getPoints(40)} color={C.mint} lineWidth={1} transparent opacity={0.35} />
            ))}
            <Packets curves={curves} pulseRef={pulseRef} reduce={reduce} />
          </group>
          {/* floor grid */}
          <gridHelper args={[12, 24, "#2c4a66", C.line]} position={[0, -1.6, 0]} />
        </group>
      </PointerTilt>
    </>
  );
}
