"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

/* Iridescent torus knot — meshNormalMaterial always renders */
function TorusKnot() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s) => {
    ref.current.rotation.y = s.clock.elapsedTime * 0.12;
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.08) * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
      <mesh ref={ref} scale={2.4}>
        <torusKnotGeometry args={[1, 0.32, 300, 64]} />
        <meshNormalMaterial flatShading={false} />
      </mesh>
    </Float>
  );
}

/* Colored orbs */
function Orb({ pos, color, s = 0.4 }: { pos: [number, number, number]; color: string; s?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.position.y = pos[1] + Math.sin(state.clock.elapsedTime * 0.9 + pos[0] * 2) * 0.5;
    ref.current.position.x = pos[0] + Math.cos(state.clock.elapsedTime * 0.6 + pos[2]) * 0.2;
  });
  return (
    <mesh ref={ref} position={pos} scale={s}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
    </mesh>
  );
}

/* Thin orbit rings */
function Ring({ r, tilt, speed }: { r: number; tilt: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s) => { ref.current.rotation.z = s.clock.elapsedTime * speed; });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[r, 0.012, 16, 200]} />
      <meshStandardMaterial color="#ccc" />
    </mesh>
  );
}

/* Floating dots */
function Dots() {
  const ref = useRef<THREE.Points>(null!);
  const count = 120;
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 5;
      a[i * 3] = Math.cos(angle) * radius;
      a[i * 3 + 1] = (Math.random() - 0.5) * 7;
      a[i * 3 + 2] = Math.sin(angle) * radius - 2;
    }
    return a;
  }, []);
  useFrame((s) => { ref.current.rotation.y = s.clock.elapsedTime * 0.015; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#aaa" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

/* Mouse-tracking light */
function CursorLight() {
  const ref = useRef<THREE.PointLight>(null!);
  const { viewport } = useThree();
  useFrame((s) => {
    ref.current.position.set(
      (s.pointer.x * viewport.width) / 2,
      (s.pointer.y * viewport.height) / 2,
      5
    );
  });
  return <pointLight ref={ref} intensity={3} color="#fff" distance={15} />;
}

export default function Scene3D() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 38 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      dpr={[1, 2]}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#fafafa", 1);
      }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={2.5} />
      <directionalLight position={[-5, -5, 5]} intensity={1} color="#eeddff" />
      <CursorLight />

      <TorusKnot />

      <Orb pos={[-3.5, 1.2, -1.5]} color="#c4b5fd" s={0.45} />
      <Orb pos={[3.8, -0.5, -2]} color="#93c5fd" s={0.38} />
      <Orb pos={[-2.8, -2, -1]} color="#fca5a5" s={0.3} />
      <Orb pos={[2.8, 2.3, -2.5]} color="#86efac" s={0.32} />
      <Orb pos={[0.5, -3, -1.5]} color="#fde68a" s={0.25} />

      <Ring r={3.5} tilt={1.2} speed={0.06} />
      <Ring r={2.8} tilt={0.7} speed={-0.09} />
      <Ring r={4.2} tilt={1.6} speed={0.04} />

      <Dots />
    </Canvas>
  );
}
