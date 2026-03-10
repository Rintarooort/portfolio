"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Edges } from "@react-three/drei";
import * as THREE from "three";

function generateParticlePositions(count: number): Float32Array {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 6 + Math.random() * 14;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = radius * Math.cos(phi) - 6;
  }
  return pos;
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const particlesCount = 1600;

  const [positions] = useState(() => generateParticlePositions(particlesCount));

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.008;
      ref.current.rotation.y = state.clock.elapsedTime * 0.012;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#818cf8"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.9}
      />
    </Points>
  );
}

function FloatingTorus({
  position,
  color,
  speed,
  size,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed;
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.position.y = position[1] + Math.sin(t * 0.4) * 0.4;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[size, size * 0.3, 12, 24]} />
      <meshBasicMaterial transparent opacity={0} />
      <Edges lineWidth={1.2} color={color} />
    </mesh>
  );
}

function FloatingIcosahedron({
  position,
  color,
  speed,
  size,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed;
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.position.y = position[1] + Math.sin(t * 0.4) * 0.4;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[size, 0]} />
      <meshBasicMaterial transparent opacity={0} />
      <Edges lineWidth={1.2} color={color} />
    </mesh>
  );
}

function FloatingOctahedron({
  position,
  color,
  speed,
  size,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed;
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.position.y = position[1] + Math.sin(t * 0.4) * 0.4;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[size, 0]} />
      <meshBasicMaterial transparent opacity={0} />
      <Edges lineWidth={1.2} color={color} />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/30" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(#6366f1 1px, transparent 1px),
            linear-gradient(90deg, #6366f1 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ParticleField />

        {/* Torus - 4個 */}
        <FloatingTorus position={[-5, 2, -6]} color="#a5b4fc" speed={0.3} size={1.8} />
        <FloatingTorus position={[4, 3, -8]} color="#a5f3fc" speed={0.28} size={1.4} />
        <FloatingTorus position={[5, -2, -7]} color="#ddd6fe" speed={0.25} size={1.6} />
        <FloatingTorus position={[-3, -3, -9]} color="#fbcfe8" speed={0.32} size={1.2} />

        {/* Icosahedron - 4個 */}
        <FloatingIcosahedron position={[5, -1, -8]} color="#c4b5fd" speed={0.25} size={1.4} />
        <FloatingIcosahedron position={[-6, 0, -9]} color="#d8b4fe" speed={0.32} size={1.6} />
        <FloatingIcosahedron position={[2, 4, -10]} color="#a5b4fc" speed={0.22} size={1.2} />
        <FloatingIcosahedron position={[-4, -2, -7]} color="#c7d2fe" speed={0.28} size={1.0} />

        {/* Octahedron - 4個 */}
        <FloatingOctahedron position={[-3, -2, -6]} color="#fbcfe8" speed={0.35} size={1.2} />
        <FloatingOctahedron position={[3, 1, -7]} color="#a5f3fc" speed={0.3} size={1.0} />
        <FloatingOctahedron position={[-5, 3, -8]} color="#ddd6fe" speed={0.27} size={1.4} />
        <FloatingOctahedron position={[6, -3, -9]} color="#c4b5fd" speed={0.33} size={1.1} />
      </Canvas>

      {/* Gradient orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-10 w-[500px] h-[500px] bg-gradient-to-br from-pink-100/25 to-indigo-100/25 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-gradient-to-br from-cyan-100/20 to-blue-100/20 rounded-full blur-3xl" />
    </div>
  );
}
