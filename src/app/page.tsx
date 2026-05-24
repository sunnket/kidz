"use client";

import React, { useState } from "react";
import Providers from "./providers";
import { CanvasContainer } from "@/components/Canvas/CanvasContainer";
import { OverlayContent } from "@/components/UI/OverlayContent";
import { Navbar } from "@/components/UI/Navbar";
import { CustomCursor } from "@/components/UI/CustomCursor";
import { CommandPalette } from "@/components/UI/CommandPalette";
import { MatrixRain } from "@/components/UI/MatrixRain";
import { IdleBot } from "@/components/UI/IdleBot";
import { LoadingScreen } from "@/components/UI/LoadingScreen";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Providers>
      <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden selection:bg-[#00ff88]/30 selection:text-[#00ff88]">
        {/* Loading Screen Overlay */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <LoadingScreen onLoadComplete={() => setIsLoading(false)} />
          )}
        </AnimatePresence>

        {/* Custom trail cursor (not loaded on mobile/touch interfaces) */}
        <CustomCursor />

        {/* Global UI Components */}
        <Navbar />
        <CommandPalette />
        <MatrixRain />
        <IdleBot />

        {/* 3D Immersive Void Canvas */}
        <CanvasContainer />

        {/* HTML Content Scroll Layers */}
        <OverlayContent />
      </main>
    </Providers>
  );
}
