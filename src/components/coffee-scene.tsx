"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  MeshDistortMaterial,
  Environment,
  Preload,
} from "@react-three/drei";
import * as THREE from "three";

/* ─── Central glowing orb ─────────────────────────────────────── */
function GlowOrb() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = clock.elapsedTime * 0.12;
    mesh.current.rotation.z = Math.sin(clock.elapsedTime * 0.08) * 0.15;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={mesh}>
        <sphereGeometry args={[1.0, 64, 64]} />
        <MeshDistortMaterial
          color="#C89B6E"
          distort={0.38}
          speed={1.6}
          roughness={0.42}
          metalness={0.4}
          emissive="#8C4A10"
          emissiveIntensity={0.55}
          envMapIntensity={0.12}
        />
      </mesh>
      {/* soft outer halo */}
      <mesh scale={1.65}>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshBasicMaterial color="#C87830" transparent opacity={0.04} />
      </mesh>
    </Float>
  );
}

/* ─── Single coffee bean ──────────────────────────────────────── */
function Bean({
  position,
  rotationSeed,
  scale,
  speed,
}: {
  position: [number, number, number];
  rotationSeed: [number, number, number];
  scale: number;
  speed: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime * speed;
    mesh.current.rotation.x = rotationSeed[0] + t * 0.6;
    mesh.current.rotation.y = rotationSeed[1] + t * 0.9;
    mesh.current.rotation.z = rotationSeed[2] + t * 0.4;
  });

  return (
    <Float speed={speed * 1.2} rotationIntensity={0.6} floatIntensity={1.1}>
      {/* bean body — squashed sphere */}
      <mesh ref={mesh} position={position} scale={[scale, scale * 0.58, scale * 0.38]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#4A2810"
          roughness={0.28}
          metalness={0.08}
          envMapIntensity={0.6}
        />
      </mesh>
      {/* bean crease line */}
      <mesh position={position} scale={[scale * 0.08, scale * 0.56, scale * 0.08]}>
        <cylinderGeometry args={[0.5, 0.5, 1, 8]} />
        <meshStandardMaterial color="#2A1508" roughness={0.7} />
      </mesh>
    </Float>
  );
}

/* ─── Ring of orbiting beans ──────────────────────────────────── */
function OrbitingBeans() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.09;
  });

  const beans = [
    { pos: [2.6, 0.8, 0.2] as [number,number,number],   rs: [0.5, 0.2, 0.1] as [number,number,number],  sc: 0.32, sp: 0.28 },
    { pos: [-2.4, 1.3, -0.5] as [number,number,number],  rs: [0.2, 0.9, 0.3] as [number,number,number],  sc: 0.24, sp: 0.22 },
    { pos: [1.8, -2.1, 0.8] as [number,number,number],   rs: [0.8, 0.3, 0.5] as [number,number,number],  sc: 0.28, sp: 0.32 },
    { pos: [-1.6, -1.8, -0.3] as [number,number,number], rs: [0.1, 0.7, 0.4] as [number,number,number],  sc: 0.20, sp: 0.18 },
    { pos: [0.4, 2.9, -0.6] as [number,number,number],   rs: [0.4, 0.1, 0.8] as [number,number,number],  sc: 0.22, sp: 0.25 },
    { pos: [-0.9, -2.8, 0.4] as [number,number,number],  rs: [0.7, 0.5, 0.2] as [number,number,number],  sc: 0.18, sp: 0.20 },
  ];

  return (
    <group ref={group}>
      {beans.map((b, i) => (
        <Bean
          key={i}
          position={b.pos}
          rotationSeed={b.rs}
          scale={b.sc}
          speed={b.sp}
        />
      ))}
    </group>
  );
}

/* ─── Scene root ──────────────────────────────────────────────── */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} color="#F4D9B5" />
      <pointLight position={[4, 5, 4]} intensity={6} color="#E2B98A" distance={20} decay={2} />
      <pointLight position={[-4, -3, 2]} intensity={3} color="#C89B6E" distance={16} decay={2} />
      <pointLight position={[0, 4, -3]} intensity={2} color="#FFD580" distance={12} decay={2} />
      <pointLight position={[0, -4, -3]} intensity={1.2} color="#8C6A48" distance={10} decay={2} />

      <GlowOrb />
      <OrbitingBeans />

      <Sparkles
        count={60}
        scale={7}
        size={1.2}
        speed={0.25}
        color="#C89B6E"
        opacity={0.55}
      />

      {/* env map for reflections only — never shown as background */}
      <Environment preset="warehouse" background={false} />
      <Preload all />
    </>
  );
}

/* ─── Export ──────────────────────────────────────────────────── */
export function CoffeeScene() {
  return (
    <Canvas
      camera={{ position: [-0.6, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
