"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function SculpturalForm() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    const x = (state.pointer.x * Math.PI) / 12;
    const y = (state.pointer.y * Math.PI) / 14;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      x + 0.25,
      3,
      delta,
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -y,
      3,
      delta,
    );

    if (ring.current) {
      ring.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={group} scale={0.5}>
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.3}>
        <mesh rotation={[0.5, 0.2, 0.4]} scale={1.15}>
          <torusKnotGeometry args={[0.85, 0.19, 220, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#c9a36e"
            metalness={0.82}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      <mesh ref={ring} rotation={[Math.PI / 2.5, 0.4, 0]}>
        <torusGeometry args={[1.65, 0.012, 12, 180]} />
        <meshStandardMaterial
          color="#e8d7bf"
          metalness={0.9}
          roughness={0.22}
        />
      </mesh>

      <mesh rotation={[0.9, 0.3, 0.7]} scale={1.65}>
        <torusGeometry args={[1, 0.009, 8, 160]} />
        <meshStandardMaterial color="#b89b62" metalness={0.8} roughness={0.3} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshPhysicalMaterial
          color="#f3dfc0"
          metalness={0.75}
          roughness={0.12}
          emissive="#6e4720"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 5, 5]} intensity={2.2} />
        <pointLight position={[-4, -2, 3]} color="#d8a96b" intensity={35} />
        <pointLight position={[3, 2, -3]} color="#f3e3cb" intensity={20} />

        <SculpturalForm />

        <Environment resolution={256}>
  <mesh position={[0, 4, 0]}>
    <sphereGeometry args={[100, 32, 32]} />
    <meshBasicMaterial color="#fff4e4" side={THREE.BackSide} />
  </mesh>
</Environment>
      </Canvas>
    </div>
  );
}
