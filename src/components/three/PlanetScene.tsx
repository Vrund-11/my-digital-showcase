import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Stars, Ring } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh, Group } from "three";

function Planet() {
  const m = useRef<Mesh>(null);
  const g = useRef<Group>(null);
  useFrame((_, d) => {
    if (m.current) m.current.rotation.y += d * 0.25;
    if (g.current) g.current.rotation.z += d * 0.1;
  });
  return (
    <>
      <Sphere ref={m as any} args={[1.5, 64, 64]}>
        <meshStandardMaterial color="#7c3aed" emissive="#4c1d95" emissiveIntensity={0.5} roughness={0.4} metalness={0.5} wireframe />
      </Sphere>
      <group ref={g as any}>
        <Ring args={[2.2, 2.25, 64]} rotation={[Math.PI / 2.2, 0, 0]}>
          <meshBasicMaterial color="#4ade80" />
        </Ring>
        <Ring args={[2.6, 2.63, 64]} rotation={[Math.PI / 2.5, 0.3, 0]}>
          <meshBasicMaterial color="#60a5fa" />
        </Ring>
      </group>
    </>
  );
}

export default function PlanetScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 3, 5]} intensity={1} />
      <Stars radius={20} depth={30} count={500} factor={1.5} fade />
      <Planet />
    </Canvas>
  );
}
