"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { usePortfolio } from "@/context/PortfolioContext";
import { Scene } from "./Scene";

export const CanvasContainer: React.FC = () => {
  const { is3D } = usePortfolio();

  if (!is3D) {
    // 2D Fallback: Beautiful dark futuristic background with drifting glow particles
    return (
      <div className="fixed inset-0 -z-10 w-full h-full bg-[#0a0a0a] overflow-hidden">
        {/* Glow dots */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#00ff88]/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#7c3aed]/5 blur-[150px] animate-pulse" style={{ animationDelay: "2s" }} />
        {/* Technical grid backdrop */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-[#0a0a0a] outline-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#0a0a0a"]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <directionalLight position={[-5, 5, 5]} intensity={0.3} />

        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};
