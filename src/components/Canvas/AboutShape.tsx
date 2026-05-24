"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const AboutShape: React.FC = () => {
  const outerMeshRef = useRef<THREE.Mesh | null>(null);
  const innerMeshRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Breathing effect
    const scaleFactor = 1.0 + Math.sin(time * 2.0) * 0.05;
    const hoverScale = hovered ? 1.4 : 1.0;

    if (outerMeshRef.current) {
      outerMeshRef.current.rotation.y = time * 0.3;
      outerMeshRef.current.rotation.x = time * 0.15;
      
      // Interpolate scale for smooth fracture/expand
      const targetScale = scaleFactor * hoverScale;
      outerMeshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.y = -time * 0.1;
      // Pulse core opposite to breathing
      const coreScale = 0.6 + Math.cos(time * 2.0) * 0.03;
      innerMeshRef.current.scale.lerp(new THREE.Vector3(coreScale, coreScale, coreScale), 0.1);
    }
  });

  return (
    <group 
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      position={[3, 0, 0]} // Positioned to match HTML layout spacing
    >
      {/* Outer Fracturing Icosahedron */}
      <mesh ref={outerMeshRef}>
        <icosahedronGeometry args={[2, 1]} />
        <meshBasicMaterial 
          color={hovered ? "#00ff88" : "#e0e0e0"} 
          wireframe={true} 
          transparent={true}
          opacity={hovered ? 0.3 : 0.6}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={innerMeshRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#7c3aed"
          roughness={0.1}
          metalness={0.1}
          transmission={0.6} // Glassmorphism
          thickness={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transparent={true}
          opacity={0.9}
        />
      </mesh>

      {/* Inner Core Point Light for neon glow */}
      <pointLight color="#7c3aed" intensity={1.5} distance={10} />
    </group>
  );
};
