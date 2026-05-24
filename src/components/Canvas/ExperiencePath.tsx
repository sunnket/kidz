"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

export const ExperiencePath: React.FC = () => {
  // Define spline points for winding path
  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(-1.5, 4.0, 0),
      new THREE.Vector3(1.5, 2.0, -1),
      new THREE.Vector3(-2.0, 0.0, 1),
      new THREE.Vector3(1.0, -2.0, 0),
      new THREE.Vector3(-1.0, -4.0, -1),
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const linePoints = useMemo(() => {
    const pts = curve.getPoints(80);
    const floatArray = new Float32Array(pts.length * 3);
    pts.forEach((pt, index) => {
      floatArray[index * 3] = pt.x;
      floatArray[index * 3 + 1] = pt.y;
      floatArray[index * 3 + 2] = pt.z;
    });
    return floatArray;
  }, [curve]);

  // Positions on the path corresponding to milestones
  const milestoneNodes = useMemo(() => {
    // get positions along the spline path at t=0.2, t=0.5, t=0.8
    const tValues = [0.2, 0.5, 0.8];
    return tValues.map((t, idx) => {
      const pos = curve.getPointAt(t);
      return {
        id: idx,
        pos: pos,
        color: idx === 2 ? "#7c3aed" : "#00ff88",
      };
    });
  }, [curve]);

  return (
    <group position={[0, 0, 0]}>
      {/* Glow Spline Line */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePoints, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00ff88" linewidth={2} transparent={true} opacity={0.4} />
      </line>

      {/* Path Particles floating along it */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePoints, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00ff88"
          size={0.06}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.8}
        />
      </points>

      {/* Milestone Checkpoint Nodes */}
      {milestoneNodes.map((node) => (
        <group key={node.id} position={node.pos}>
          {/* Main sphere */}
          <mesh>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshBasicMaterial color={node.color} />
          </mesh>
          
          {/* Pulsing halo */}
          <mesh>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshBasicMaterial
              color={node.color}
              transparent={true}
              opacity={0.2}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          <pointLight color={node.color} intensity={1.0} distance={5} />
        </group>
      ))}
    </group>
  );
};
