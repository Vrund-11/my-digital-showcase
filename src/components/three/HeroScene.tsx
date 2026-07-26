import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Torus, MeshDistortMaterial, Stars, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Island() {
  const ref = useRef<Mesh>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.15;
  });
  return (
    <group ref={ref as any}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <Icosahedron args={[1.4, 1]}>
          <MeshDistortMaterial color="#4ade80" emissive="#0b7a3f" emissiveIntensity={0.4} distort={0.35} speed={2} roughness={0.2} metalness={0.6} />
        </Icosahedron>
      </Float>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Torus args={[2.2, 0.04, 16, 100]} rotation={[Math.PI / 2.5, 0, 0]}>
          <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={0.6} />
        </Torus>
      </Float>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1}>
        <Torus args={[2.8, 0.02, 16, 100]} rotation={[Math.PI / 2, Math.PI / 3, 0]}>
          <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={0.5} />
        </Torus>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#a78bfa" />
      <directionalLight position={[-5, -3, -5]} intensity={0.8} color="#4ade80" />
      <Stars radius={30} depth={40} count={800} factor={2} fade speed={0.5} />
      <Island />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
