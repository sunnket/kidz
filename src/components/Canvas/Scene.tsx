"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { usePortfolio } from "@/context/PortfolioContext";
import { HeroParticles } from "./HeroParticles";
import { AboutShape } from "./AboutShape";
import { SkillsConstellation } from "./SkillsConstellation";
import { ProjectsHelix } from "./ProjectsHelix";
import { ExperiencePath } from "./ExperiencePath";
import * as THREE from "three";

export const Scene: React.FC = () => {
  const { scrollProgress, activeSection } = usePortfolio();

  // Smooth position lerping values
  const currentCameraPos = useRef(new THREE.Vector3(0, 0, 10));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    // 1. Calculate Target Camera Position based on Scroll Progress (0 to 1)
    const t = scrollProgress;
    
    // We map y from 0 to -60 (Hero to Contact)
    // We add slight sinusoidal x/z waves to create a smooth flying curvature
    const targetX = Math.sin(t * Math.PI * 3.5) * 2.0;
    const targetY = -t * 60;
    const targetZ = 9.0 + Math.cos(t * Math.PI * 2) * 2.0;

    const targetPos = new THREE.Vector3(targetX, targetY, targetZ);
    
    // Smoothly lerp camera position
    currentCameraPos.current.lerp(targetPos, 0.05);
    state.camera.position.copy(currentCameraPos.current);

    // 2. Calculate Target LookAt based on active section
    // Section heights: 0: 0, 1: -12, 2: -24, 3: -36, 4: -48, 5: -60
    const sectionTargets = [
      new THREE.Vector3(0, 0, 0),        // Section 0 (Hero): Center
      new THREE.Vector3(3, -12, 0),      // Section 1 (About): Right offset shape
      new THREE.Vector3(-2, -24, 0),     // Section 2 (Skills): Left offset constellation
      new THREE.Vector3(0, -36, 0),      // Section 3 (Projects): Center helix
      new THREE.Vector3(0, -48, 0),      // Section 4 (Experience): Center path
      new THREE.Vector3(0, -30, -10),    // Section 5 (Contact): Look up at the distant constellation
    ];

    const targetLook = sectionTargets[activeSection] || sectionTargets[0];
    
    // Smoothly lerp lookAt target
    currentLookAt.current.lerp(targetLook, 0.05);
    state.camera.lookAt(currentLookAt.current);
  });

  return (
    <group>
      {/* Ambient background particle field spanning the entire void */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              useMemo(() => {
                const count = 1000;
                const pos = new Float32Array(count * 3);
                for (let i = 0; i < count; i++) {
                  pos[i * 3] = (Math.random() - 0.5) * 50;
                  pos[i * 3 + 1] = (Math.random() - 0.5) * 100; // stretched vertically
                  pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
                }
                return pos;
              }, []),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.03}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.15}
        />
      </points>

      {/* Hero Section 3D (y = 0) */}
      <group position={[0, 0, 0]}>
        <HeroParticles />
      </group>

      {/* About Section 3D (y = -12) */}
      <group position={[0, -12, 0]}>
        <AboutShape />
      </group>

      {/* Skills Section 3D (y = -24) */}
      <group position={[0, -24, 0]}>
        <SkillsConstellation />
      </group>

      {/* Projects Section 3D (y = -36) */}
      <group position={[0, -36, 0]}>
        <ProjectsHelix />
      </group>

      {/* Experience Section 3D (y = -48) */}
      <group position={[0, -48, 0]}>
        <ExperiencePath />
      </group>
    </group>
  );
};
