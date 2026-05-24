"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export const HeroParticles: React.FC = () => {
  const pointsRef = useRef<THREE.Points | null>(null);
  const { viewport } = useThree();

  const count = 3000;
  
  // Generate particles arranged in a hollow sphere
  const [positions, originalPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      const r = 3.5 + Math.random() * 0.5; // Radius
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;
    }
    return [pos, orig];
  }, []);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    // Slow rotation
    points.rotation.y = state.clock.getElapsedTime() * 0.05;
    points.rotation.x = state.clock.getElapsedTime() * 0.02;

    const positionsAttr = points.geometry.attributes.position;
    const posArray = positionsAttr.array as Float32Array;

    // Translate mouse screen coordinates to 3D space
    const mx = (state.pointer.x * viewport.width) / 2;
    const my = (state.pointer.y * viewport.height) / 2;
    const mousePos = new THREE.Vector3(mx, my, 0);

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      
      // Rotate the original position to match the current rotation matrix
      const origX = originalPositions[idx];
      const origY = originalPositions[idx + 1];
      const origZ = originalPositions[idx + 2];

      const pVec = new THREE.Vector3(origX, origY, origZ);
      pVec.applyAxisAngle(new THREE.Vector3(0, 1, 0), points.rotation.y);
      pVec.applyAxisAngle(new THREE.Vector3(1, 0, 0), points.rotation.x);

      // Distance between particle and mouse
      const dist = mousePos.distanceTo(pVec);
      const repelDist = 2.0;

      if (dist < repelDist) {
        // Displace particle away from mouse
        const dir = new THREE.Vector3().subVectors(pVec, mousePos).normalize();
        const force = (repelDist - dist) / repelDist;
        const target = pVec.add(dir.multiplyScalar(force * 0.8));

        // Blend current positions towards target
        posArray[idx] = THREE.MathUtils.lerp(posArray[idx], target.x, 0.1);
        posArray[idx + 1] = THREE.MathUtils.lerp(posArray[idx + 1], target.y, 0.1);
        posArray[idx + 2] = THREE.MathUtils.lerp(posArray[idx + 2], target.z, 0.1);
      } else {
        // Slowly float back to the original rotating coordinate
        posArray[idx] = THREE.MathUtils.lerp(posArray[idx], pVec.x, 0.05);
        posArray[idx + 1] = THREE.MathUtils.lerp(posArray[idx + 1], pVec.y, 0.05);
        posArray[idx + 2] = THREE.MathUtils.lerp(posArray[idx + 2], pVec.z, 0.05);
      }
    }

    positionsAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00ff88"
        size={0.015}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};
