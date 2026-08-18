"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const seededUnit = (value: number) => {
  const result = Math.sin(value * 12.9898) * 43758.5453;
  return result - Math.floor(result);
};

/* ── Floating Icosahedron ─────────────────────────────────────────────────── */
function FloatingIco({
  position,
  scale,
  speed = 1,
  color = "#D6A126",
}: {
  position: [number, number, number];
  scale: number;
  speed?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.x = t * 0.3;
    ref.current.rotation.y = t * 0.2;
    ref.current.rotation.z = t * 0.15;
    ref.current.position.y = position[1] + Math.sin(t * 0.6) * 0.3;
  });

  return (
    <Float speed={1.4 * speed} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.35}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
}

/* ── Floating Torus ──────────────────────────────────────────────────────── */
function FloatingTorus({
  position,
  scale,
  speed = 1,
  color = "#D6A126",
}: {
  position: [number, number, number];
  scale: number;
  speed?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.x = t * 0.25;
    ref.current.rotation.y = t * 0.35;
    ref.current.position.y = position[1] + Math.cos(t * 0.5) * 0.25;
  });

  return (
    <Float speed={1.2 * speed} rotationIntensity={0.5} floatIntensity={0.6}>
      <mesh ref={ref} position={position} scale={scale}>
        <torusGeometry args={[1, 0.3, 16, 32]} />
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.28}
          emissive={color}
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  );
}

/* ── Floating Octahedron ─────────────────────────────────────────────────── */
function FloatingOcta({
  position,
  scale,
  speed = 1,
  color = "#D6A126",
}: {
  position: [number, number, number];
  scale: number;
  speed?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.x = t * 0.4;
    ref.current.rotation.z = t * 0.2;
    ref.current.position.y = position[1] + Math.sin(t * 0.7) * 0.2;
  });

  return (
    <Float speed={1.6 * speed} rotationIntensity={0.7} floatIntensity={0.5}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.3}
          emissive={color}
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  );
}

/* ── Distorted Sphere (organic glow blob) ────────────────────────────────── */
function GlowBlob({
  position,
  scale,
  speed = 0.5,
  color = "#D6A126",
}: {
  position: [number, number, number];
  scale: number;
  speed?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.y = position[1] + Math.sin(t * 0.4) * 0.3;
    ref.current.position.x = position[0] + Math.cos(t * 0.3) * 0.2;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          speed={2}
          distort={0.3}
          transparent
          opacity={0.06}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

/* ── Particle Dust Ring ──────────────────────────────────────────────────── */
function ParticleRing({ count = 200, radius = 4, color = "#D6A126" }: { count?: number; radius?: number; color?: string }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = radius + (seededUnit(i + 1) - 0.5) * 1.2;
      const h = (seededUnit(i + count + 1) - 0.5) * 2;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = h;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return pos;
  }, [count, radius]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.04;
    ref.current.rotation.x = 0.3;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color={color}
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Mouse Follower Light ────────────────────────────────────────────────── */
function MouseLight() {
  const lightRef = useRef<THREE.PointLight>(null!);
  useFrame((state) => {
    if (!lightRef.current) return;
    const t = state.clock.elapsedTime;
    lightRef.current.position.x = Math.sin(t * 0.5) * 3;
    lightRef.current.position.y = Math.cos(t * 0.3) * 1.5;
    lightRef.current.position.z = 4;
  });

  return (
    <pointLight
      ref={lightRef}
      color="#D6A126"
      intensity={2}
      distance={12}
      decay={2}
    />
  );
}

/* ── Scene Composition ───────────────────────────────────────────────────── */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.3} color="#ffffff" />
      <MouseLight />

      {/* Central icosahedron */}
      <FloatingIco position={[2.2, 0.3, -1]} scale={1.6} speed={0.6} color="#D6A126" />

      {/* Left torus */}
      <FloatingTorus position={[-2.5, 0.8, -2]} scale={1.1} speed={0.4} color="#D6A126" />

      {/* Right octahedron */}
      <FloatingOcta position={[3.5, -0.5, -2.5]} scale={0.9} speed={0.5} color="#E5B43B" />

      {/* Back small ico */}
      <FloatingIco position={[-1.5, -1, -3]} scale={0.7} speed={0.8} color="#B8891F" />

      {/* Glow blob center */}
      <GlowBlob position={[1, 0, -2]} scale={2.5} speed={0.3} color="#D6A126" />

      {/* Front glow blob */}
      <GlowBlob position={[-2, 0.5, 0]} scale={1.8} speed={0.4} color="#E5B43B" />

      {/* Particle ring */}
      <ParticleRing count={180} radius={3.5} />

      {/* Fog for depth */}
      <fog attach="fog" args={["#070A0D", 4, 12]} />
    </>
  );
}

/* ── Exported Canvas Wrapper ─────────────────────────────────────────────── */
export default function ThreeScene() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
