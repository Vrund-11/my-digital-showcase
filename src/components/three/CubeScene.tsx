import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, RoundedBox, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

const faces: { label: string; color: string; pos: [number, number, number]; rot: [number, number, number] }[] = [
  { label: "AI",   color: "#4ade80", pos: [0, 0, 1.01],  rot: [0, 0, 0] },
  { label: "LLM",  color: "#a78bfa", pos: [0, 0, -1.01], rot: [0, Math.PI, 0] },
  { label: "TS",   color: "#60a5fa", pos: [1.01, 0, 0],  rot: [0, Math.PI / 2, 0] },
  { label: "PY",   color: "#facc15", pos: [-1.01, 0, 0], rot: [0, -Math.PI / 2, 0] },
  { label: "API",  color: "#f472b6", pos: [0, 1.01, 0],  rot: [-Math.PI / 2, 0, 0] },
  { label: "SQL",  color: "#22d3ee", pos: [0, -1.01, 0], rot: [Math.PI / 2, 0, 0] },
];

function Cube() {
  const g = useRef<Group>(null);
  useFrame((_, d) => { if (g.current) { g.current.rotation.y += d * 0.35; g.current.rotation.x += d * 0.12; } });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={g}>
        <RoundedBox args={[2, 2, 2]} radius={0.15} smoothness={4}>
          <meshStandardMaterial color="#0f1729" metalness={0.7} roughness={0.25} emissive="#1e293b" emissiveIntensity={0.4} />
        </RoundedBox>
        {faces.map((f) => (
          <Text key={f.label} position={f.pos} rotation={f.rot} fontSize={0.55} color={f.color} anchorX="center" anchorY="middle">
            {f.label}
          </Text>
        ))}
      </group>
    </Float>
  );
}

export default function CubeScene() {
  return (
    <Canvas camera={{ position: [3, 2, 4], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />
      <pointLight position={[-3, -2, -3]} color="#a78bfa" intensity={1.5} />
      <Cube />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
