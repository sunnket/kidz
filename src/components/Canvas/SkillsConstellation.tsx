"use client";

import React, { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { usePortfolio } from "@/context/PortfolioContext";
import * as THREE from "three";

type Node = {
  name: string;
  category: "ai" | "frontend" | "backend" | "devops";
  pos: THREE.Vector3;
  color: string;
};

export const SkillsConstellation: React.FC = () => {
  const { selectedSkill, setSelectedSkill } = usePortfolio();
  const groupRef = useRef<THREE.Group | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Group centers in 3D space
  const clusters = {
    ai: new THREE.Vector3(-2.5, 1.5, -1),       // Green cluster
    frontend: new THREE.Vector3(2.5, 1.5, 1),    // Cyan cluster
    backend: new THREE.Vector3(-2.0, -1.8, 1),   // Purple cluster
    devops: new THREE.Vector3(2.0, -1.8, -1),    // Orange cluster
  };

  const skillsList = [
    { name: "Python", category: "ai" as const, color: "#00ff88" },
    { name: "LangChain", category: "ai" as const, color: "#00ff88" },
    { name: "OpenAI API", category: "ai" as const, color: "#00ff88" },
    { name: "Gemini API", category: "ai" as const, color: "#00ff88" },

    { name: "TypeScript", category: "frontend" as const, color: "#06b6d4" },
    { name: "JavaScript", category: "frontend" as const, color: "#06b6d4" },
    { name: "React", category: "frontend" as const, color: "#06b6d4" },
    { name: "Next.js", category: "frontend" as const, color: "#06b6d4" },
    { name: "TailwindCSS", category: "frontend" as const, color: "#06b6d4" },
    { name: "Three.js", category: "frontend" as const, color: "#06b6d4" },
    { name: "Figma", category: "frontend" as const, color: "#06b6d4" },

    { name: "Node.js", category: "backend" as const, color: "#a855f7" },
    { name: "FastAPI", category: "backend" as const, color: "#a855f7" },
    { name: "Supabase", category: "backend" as const, color: "#a855f7" },
    { name: "PostgreSQL", category: "backend" as const, color: "#a855f7" },
    { name: "MongoDB", category: "backend" as const, color: "#a855f7" },

    { name: "Docker", category: "devops" as const, color: "#f97316" },
    { name: "AWS EC2", category: "devops" as const, color: "#f97316" },
    { name: "Vercel", category: "devops" as const, color: "#f97316" },
    { name: "Git", category: "devops" as const, color: "#f97316" },
  ];

  const nodes: Node[] = useMemo(() => {
    return skillsList.map((skill, index) => {
      const center = clusters[skill.category];
      // Distribute points in a spherical offset around cluster center
      const angle = (index * 2.399) * (Math.PI / 180) * 100; // golden angle approximation
      const radius = 1.0 + Math.random() * 0.5;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 0.8;

      return {
        name: skill.name,
        category: skill.category,
        pos: new THREE.Vector3(center.x + x, center.y + y, center.z + z),
        color: skill.color,
      };
    });
  }, []);

  // Compute connections between nodes in the same category
  const connections = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const categories: ("ai" | "frontend" | "backend" | "devops")[] = ["ai", "frontend", "backend", "devops"];

    categories.forEach((cat) => {
      const catNodes = nodes.filter((n) => n.category === cat);
      // Connect each node to the next two nodes
      for (let i = 0; i < catNodes.length; i++) {
        for (let j = i + 1; j < Math.min(i + 3, catNodes.length); j++) {
          lines.push([catNodes[i].pos, catNodes[j].pos]);
        }
      }
    });

    return lines;
  }, [nodes]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    // Slow auto rotation
    group.rotation.y = state.clock.getElapsedTime() * 0.08;
    group.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.05;
  });

  return (
    <group ref={groupRef} position={[-2, 0, 0]}>
      {/* Draw Constellation Connection Lines */}
      {connections.map((line, idx) => (
        <line key={idx}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([line[0].x, line[0].y, line[0].z, line[1].x, line[1].y, line[1].z]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#ffffff" transparent={true} opacity={0.08} />
        </line>
      ))}

      {/* Draw Nodes */}
      {nodes.map((node) => {
        const isTargeted = selectedSkill === node.name || hoveredNode === node.name;
        const radius = isTargeted ? 0.22 : 0.12;

        return (
          <group
            key={node.name}
            position={node.pos}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredNode(node.name);
              setSelectedSkill(node.name);
            }}
            onPointerOut={() => {
              setHoveredNode(null);
              setSelectedSkill(null);
            }}
          >
            {/* Glowing inner core */}
            <mesh>
              <sphereGeometry args={[radius, 16, 16]} />
              <meshBasicMaterial color={node.color} />
            </mesh>

            {/* Glowing outer halo if targeted */}
            {isTargeted && (
              <mesh>
                <sphereGeometry args={[radius * 1.8, 16, 16]} />
                <meshBasicMaterial
                  color={node.color}
                  transparent={true}
                  opacity={0.25}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            )}

            {/* Label overlay using Drei Html helper */}
            <Html distanceFactor={8} position={[0, 0.4, 0]}>
              <div
                className={`px-1.5 py-0.5 rounded border text-[8px] font-mono whitespace-nowrap select-none pointer-events-none transition-all duration-300 ${
                  isTargeted
                    ? "bg-black border-[#00ff88] text-[#00ff88] scale-110 shadow-[0_0_10px_rgba(0,255,136,0.2)]"
                    : "bg-black/60 border-zinc-800 text-zinc-400"
                }`}
              >
                {node.name.toLowerCase()}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
