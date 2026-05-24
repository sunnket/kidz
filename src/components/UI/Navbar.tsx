"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { Volume2, VolumeX, Terminal, Cpu } from "lucide-react";

export const Navbar: React.FC = () => {
  const {
    activeSection,
    setActiveSection,
    soundOn,
    setSoundOn,
    setCommandPaletteOpen,
    is3D,
    setIs3D,
  } = usePortfolio();

  const navItems = [
    { label: "hero", symbol: "h" },
    { label: "about", symbol: "a" },
    { label: "skills", symbol: "s" },
    { label: "projects", symbol: "p" },
    { label: "experience", symbol: "e" },
    { label: "contact", symbol: "c" },
  ];

  const handleNavClick = (index: number) => {
    setActiveSection(index);
    const el = document.getElementById(`section-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showNavbar = activeSection > 0;

  return (
    <AnimatePresence>
      {showNavbar && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 pointer-events-none z-40 select-none font-mono"
        >
          {/* Top Left - Branding */}
          <div className="absolute top-6 left-6 pointer-events-auto">
            <span className="text-white font-bold text-lg hover:text-[#00ff88] transition-colors cursor-pointer" onClick={() => handleNavClick(0)}>
              sks<span className="text-[#00ff88]">.</span>
            </span>
          </div>

          {/* Top Right - Status Controls */}
          <div className="absolute top-6 right-6 pointer-events-auto flex items-center gap-4 text-xs">
            {/* 3D / 2D Indicator */}
            <button
              onClick={() => setIs3D(!is3D)}
              title={is3D ? "switch to 2d fallback mode" : "switch to immersive 3d mode"}
              className="text-zinc-500 hover:text-[#00ff88] transition-colors flex items-center gap-1.5 p-1 cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{is3D ? "3D" : "2D"}</span>
            </button>

            {/* Sound Control */}
            <button
              onClick={() => setSoundOn(!soundOn)}
              title={soundOn ? "mute sound" : "unmute sound"}
              className="text-zinc-500 hover:text-[#00ff88] transition-colors p-1 cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-[#00ff88]" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* CMD+K trigger button */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="text-zinc-500 hover:text-[#00ff88] transition-colors flex items-center gap-1 p-1 border border-zinc-800 rounded bg-black/40 cursor-pointer"
            >
              <Terminal className="w-3 h-3" />
              <span className="text-[10px] px-1 bg-zinc-800 text-zinc-300 rounded font-sans font-bold">K</span>
            </button>
          </div>

          {/* Right Center - Navigation Dots */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
            {navItems.map((item, index) => {
              const isActive = activeSection === index;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(index)}
                  className="group relative flex items-center justify-end p-2 cursor-pointer outline-none"
                >
                  <span className="absolute right-8 text-[10px] text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 uppercase tracking-widest mr-2">
                    {item.label}
                  </span>
                  <div
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#00ff88] scale-150 shadow-[0_0_8px_#00ff88]"
                        : "bg-zinc-600 hover:bg-[#00ff88]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
