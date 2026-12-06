"use client";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { C, PointerTilt, Stage, type SceneProps } from "./shared";

/**
 * Logistics hero: a rolling tyre with an RFID tag on its sidewall.
 * Each time the tag passes the reader, a scan wave pulses out.
 */

function Tread() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const count = 56;
  const R = 1.62;
  useLayoutEffect(() => {
    {
      if (!mesh.current) return;
      const d = new THREE.Object3D();
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        d.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
        d.rotation.set(0, 0, a);
        d.rotation.x = i % 2 ? 0.35 : -0.35;
        d.updateMatrix();
        mesh.current.setMatrixAt(i, d.matrix);
      }
      mesh.current.instanceMatrix.needsUpdate = true;
    }
  }, []);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.12, 0.08, 0.9]} />
      <meshStandardMaterial color="#334556" roughness={0.8} />
    </instancedMesh>
  );
}

function ScanWave({ triggerRef }: { triggerRef: React.MutableRefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    triggerRef.current = Math.min(1, triggerRef.current + dt * 0.9);
    const t = triggerRef.current;
    mesh.current.scale.setScalar(0.3 + t * 3.2);
    (mesh.current.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.8;
  });
  return (
    <mesh ref={mesh} position={[0, 0, 0.62]}>
      <ringGeometry args={[0.28, 0.31, 64]} />
      <meshBasicMaterial color={C.mint} transparent side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

export default function TyreScene({ active, reduce }: SceneProps) {
  return (
    <Stage active={active} reduce={reduce} camera={[2.4, 0.9, 7.6]} fov={40}>
      <Tyre reduce={reduce} />
    </Stage>
  );
}

/** Everything that animates lives inside the Canvas (R3F hooks only work there). */
function Tyre({ reduce }: { reduce: boolean }) {
  const wheel = useRef<THREE.Group>(null);
  const wave = useRef(1);
  const lastAngle = useRef(0);

  useFrame((_, dt) => {
    if (!wheel.current || reduce) return;
    wheel.current.rotation.z -= dt * 0.9;
    // The tag starts under the reader; each time it completes a turn it passes the reader again → scan pulse
    const a = ((-wheel.current.rotation.z % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (lastAngle.current > a) wave.current = 0;
    lastAngle.current = a;
  });

  return (
    <>
      <PointerTilt reduce={reduce} strength={0.35}>
        <Float enabled={!reduce} speed={1.2} rotationIntensity={0.1} floatIntensity={0.35}>
          <group rotation={[0, -0.55, 0]}>
            <group ref={wheel}>
              {/* tyre body */}
              <mesh>
                <torusGeometry args={[1.3, 0.48, 32, 96]} />
                <meshStandardMaterial color="#2a3846" roughness={0.75} metalness={0.1} />
              </mesh>
              <Tread />
              {/* rim */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.86, 0.86, 0.62, 48, 1, true]} />
                <meshStandardMaterial color={C.steel} metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
              </mesh>
              <mesh>
                <circleGeometry args={[0.86, 48]} />
                <meshStandardMaterial color="#5f7487" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
              </mesh>
              {/* spokes */}
              {Array.from({ length: 6 }, (_, i) => (
                <mesh key={i} rotation={[0, 0, (i / 6) * Math.PI * 2]} position={[0, 0, 0.04]}>
                  <boxGeometry args={[0.14, 1.6, 0.06]} />
                  <meshStandardMaterial color={C.steel} metalness={0.9} roughness={0.2} />
                </mesh>
              ))}
              <mesh position={[0, 0, 0.08]}>
                <cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />
                <meshStandardMaterial color={C.night2} metalness={0.7} roughness={0.3} />
              </mesh>
              {/* RFID tag on the sidewall */}
              <mesh position={[0, 1.3, 0.47]}>
                <boxGeometry args={[0.28, 0.16, 0.04]} />
                <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={1.6} toneMapped={false} />
              </mesh>
            </group>
            {/* reader */}
            <mesh position={[0, 2.35, 0.2]}>
              <boxGeometry args={[0.7, 0.14, 0.3]} />
              <meshStandardMaterial color="#2b4a66" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[0, 2.27, 0.36]}>
              <boxGeometry args={[0.4, 0.03, 0.02]} />
              <meshStandardMaterial color={C.mint} emissive={C.mint} emissiveIntensity={1.4} toneMapped={false} />
            </mesh>
            <group position={[0, 1.3, 0]}>
              {!reduce && <ScanWave triggerRef={wave} />}
            </group>
          </group>
        </Float>
      </PointerTilt>
    </>
  );
}
