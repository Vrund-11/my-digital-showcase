import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Avatar({ intensity }: { intensity: number }) {
  const m = useRef<any>(null);
  useFrame((_, d) => { if (m.current) m.current.rotation.y += d * 0.5; });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1}>
      <Sphere ref={m as any} args={[1.3, 64, 64]}>
        <MeshDistortMaterial color="#4ade80" emissive="#7c3aed" emissiveIntensity={0.5 + intensity * 0.5} distort={0.35 + intensity * 0.25} speed={2 + intensity * 3} roughness={0.2} metalness={0.7} />
      </Sphere>
    </Float>
  );
}

export default function FoxScene({ intensity = 0 }: { intensity?: number }) {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 3, 3]} intensity={1} />
      <pointLight position={[-3, -2, -3]} color="#a78bfa" intensity={1.5} />
      <Avatar intensity={intensity} />
    </Canvas>
  );
}
