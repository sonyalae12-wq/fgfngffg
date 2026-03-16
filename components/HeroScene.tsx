"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, OrbitControls, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Orb({ position, color }: { position: [number, number, number]; color: string }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.2;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.35;
  });

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
      <mesh position={position} ref={mesh}>
        <icosahedronGeometry args={[0.9, 8]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.15}
          metalness={0.5}
          distort={0.35}
          speed={2}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

function GlassCard({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={0.9}>
      <RoundedBox args={[1.6, 1, 0.12]} position={position} radius={0.08} smoothness={6}>
        <meshPhysicalMaterial
          color="#92a9ff"
          transmission={0.9}
          roughness={0.06}
          thickness={1.8}
          metalness={0.1}
          transparent
          opacity={0.6}
        />
      </RoundedBox>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#06070f"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 3]} intensity={1.1} color="#88aaff" />
      <directionalLight position={[-3, -2, 4]} intensity={0.7} color="#52f7d0" />
      <Orb position={[-1.4, 0.25, -0.4]} color="#6ea2ff" />
      <Orb position={[1.5, -0.4, 0.2]} color="#48ffd7" />
      <GlassCard position={[0.65, 1.2, -0.8]} />
      <GlassCard position={[-1.1, -1.1, -0.6]} />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.65} enablePan={false} />
    </Canvas>
  );
}
