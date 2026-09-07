import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

function Sculpture({ running }: { running: boolean }) {
  const mesh = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!running || !mesh.current) return;
    mesh.current.rotation.y += Math.min(delta, 0.05) * 0.18;
    mesh.current.rotation.z += Math.min(delta, 0.05) * 0.06;
  });
  return (
    <mesh ref={mesh} rotation={[0.4, 0.3, 0]}>
      <torusKnotGeometry args={[1, 0.26, 128, 16]} />
      <meshStandardMaterial color="#a9c6b3" roughness={0.35} metalness={0.55} />
    </mesh>
  );
}

export default function StackOrbit({ running }: { running: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 5], fov: 42 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      fallback={<div className="h-full rounded-full border border-highlight/40" />}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 2, 4]} intensity={3} color="#f5f3eb" />
      <pointLight position={[-3, -1, 2]} intensity={10} color="#e8d98b" />
      <Sculpture running={running} />
    </Canvas>
  );
}
