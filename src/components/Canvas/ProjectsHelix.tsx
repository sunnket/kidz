"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const ProjectsHelix: React.FC = () => {
  const pointsRef1 = useRef<THREE.Points | null>(null);
  const pointsRef2 = useRef<THREE.Points | null>(null);
  
  const count = 300; // Nodes per strand

  // Generate double helix strand positions
  const [strand1, strand2] = useMemo(() => {
    const s1 = new Float32Array(count * 3);
    const s2 = new Float32Array(count * 3);

    const turns = 4;
    const height = 15;
    const radius = 2.0;

    for (let i = 0; i < count; i++) {
      const t = (i / count) * turns * Math.PI * 2;
      const y = (i / count) * height - height / 2;

      // Strand 1
      s1[i * 3] = Math.sin(t) * radius;
      s1[i * 3 + 1] = y;
      s1[i * 3 + 2] = Math.cos(t) * radius;

      // Strand 2 (Offset by PI)
      s2[i * 3] = Math.sin(t + Math.PI) * radius;
      s2[i * 3 + 1] = y;
      s2[i * 3 + 2] = Math.cos(t + Math.PI) * radius;
    }

    return [s1, s2];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate the strands slowly
    if (pointsRef1.current) {
      pointsRef1.current.rotation.y = time * 0.15;
    }
    if (pointsRef2.current) {
      pointsRef2.current.rotation.y = time * 0.15;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Strand 1 */}
      <points ref={pointsRef1}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[strand1, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00ff88"
          size={0.08}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Strand 2 */}
      <points ref={pointsRef2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[strand2, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#7c3aed"
          size={0.08}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Connection Links between strands */}
      {/* We can render a set of small bars connecting strand 1 to strand 2 for DNA helix appearance */}
      {Array.from({ length: 40 }).map((_, idx) => {
        const i = Math.floor((idx / 40) * count);
        const t = (i / count) * 4 * Math.PI * 2;
        const y = (i / count) * 15 - 15 / 2;
        const radius = 2.0;

        const p1 = new THREE.Vector3(Math.sin(t) * radius, y, Math.cos(t) * radius);
        const p2 = new THREE.Vector3(Math.sin(t + Math.PI) * radius, y, Math.cos(t + Math.PI) * radius);

        const positions = new Float32Array([p1.x, p1.y, p1.z, p2.x, p2.y, p2.z]);

        return (
          <line key={idx}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[positions, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#ffffff" transparent={true} opacity={0.12} />
          </line>
        );
      })}
    </group>
  );
};
